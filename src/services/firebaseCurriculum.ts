import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  getDocFromServer,
  Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { LearningUnit } from '../types/curriculum';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  return {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: [],
    },
    operationType,
    path,
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Initialize Firebase App singleton
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore targeting the provisioned database
export const db: Firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Validate connection on boot as required
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('[Firestore] Connected to Cloud Firestore successfully.');
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('[Firestore] The client is offline or network is unreachable. Using offline state.');
    }
  }
}
testConnection();

const CURRICULUM_DOC_PATH = 'curriculum/global';
const CURRICULUM_DOC_REF = doc(db, 'curriculum', 'global');

/**
 * Save curriculum and Google Forms updates to Cloud Firestore.
 * This immediately syncs to all students in real-time across any device and GitHub Pages!
 */
export async function saveCurriculumToCloud(
  units: LearningUnit[],
  explicitTimestamp?: number
): Promise<number> {
  const timestamp = explicitTimestamp ?? Date.now();
  const sorted = [...units].sort((a, b) => a.order - b.order);
  const unitsJson = JSON.stringify(sorted);

  try {
    await setDoc(CURRICULUM_DOC_REF, {
      unitsJson,
      versionTimestamp: timestamp,
      updatedAt: new Date().toISOString(),
      updatedBy: 'teacher',
    });
    return timestamp;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, CURRICULUM_DOC_PATH);
  }
}

/**
 * Real-time listener for curriculum and Google Forms updates.
 * Any update by a teacher immediately invokes onUpdate for all active users.
 */
export function subscribeToCloudCurriculum(
  onUpdate: (units: LearningUnit[], timestamp: number, fromCache: boolean) => void
): () => void {
  return onSnapshot(
    CURRICULUM_DOC_REF,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data?.unitsJson) {
          try {
            const parsed = JSON.parse(data.unitsJson) as LearningUnit[];
            if (Array.isArray(parsed) && parsed.length > 0) {
              const sorted = [...parsed].sort((a, b) => a.order - b.order);
              onUpdate(
                sorted,
                Number(data.versionTimestamp) || Date.now(),
                snapshot.metadata.fromCache
              );
            }
          } catch (err) {
            console.error('[Firestore] Error parsing remote curriculum units:', err);
          }
        }
      }
    },
    (error) => {
      const errInfo = buildFirestoreErrorInfo(error, OperationType.GET, CURRICULUM_DOC_PATH);
      console.error('Firestore Subscription Error: ', JSON.stringify(errInfo));
    }
  );
}

/**
 * Fetch curriculum directly from Firestore server (bypassing stale local cache),
 * falling back to cached Firestore doc only if the client is offline.
 */
export async function fetchCurriculumFromCloud(): Promise<{
  units: LearningUnit[];
  timestamp: number;
} | null> {
  try {
    let snap;
    try {
      snap = await getDocFromServer(CURRICULUM_DOC_REF);
    } catch (serverErr) {
      // If offline or server unreachable, try local Firestore cache before giving up
      console.warn('[Firestore] getDocFromServer unavailable, trying cache:', serverErr);
      snap = await getDoc(CURRICULUM_DOC_REF);
    }

    if (snap.exists()) {
      const data = snap.data();
      if (data?.unitsJson) {
        const parsed = JSON.parse(data.unitsJson) as LearningUnit[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const sorted = [...parsed].sort((a, b) => a.order - b.order);
          return {
            units: sorted,
            timestamp: Number(data.versionTimestamp) || Date.now(),
          };
        }
      }
    }
  } catch (error) {
    const errInfo = buildFirestoreErrorInfo(error, OperationType.GET, CURRICULUM_DOC_PATH);
    console.warn('[Firestore] fetchCurriculumFromCloud fallback:', JSON.stringify(errInfo));
  }
  return null;
}
