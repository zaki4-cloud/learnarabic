import express from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import { INITIAL_CURRICULUM } from './src/data/initialCurriculum';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, 'curriculum-data.json');
const PUBLIC_CURRICULUM_FILE = path.join(__dirname, 'public', 'curriculum.json');
const DIST_CURRICULUM_FILE = path.join(__dirname, 'dist', 'curriculum.json');

const PUBLIC_DIST_ZIP = path.join(__dirname, 'public', 'arabic_website_dist.zip');
const DIST_DIST_ZIP = path.join(__dirname, 'dist', 'arabic_website_dist.zip');
const ROOT_DIST_ZIP = path.join(__dirname, 'arabic_website_dist.zip');

const PUBLIC_SOURCE_ZIP = path.join(__dirname, 'public', 'arabic_website_source.zip');
const DIST_SOURCE_ZIP = path.join(__dirname, 'dist', 'arabic_website_source.zip');
const ROOT_SOURCE_ZIP = path.join(__dirname, 'arabic_website_source.zip');

function saveCurriculumToFiles(units: any): number {
  try {
    const timestamp = Date.now();
    const jsonStr = JSON.stringify(units, null, 2);

    // 1. Write curriculum-data.json
    fs.writeFileSync(DATA_FILE, jsonStr, 'utf-8');

    // 2. Write public/curriculum.json
    if (!fs.existsSync(path.join(__dirname, 'public'))) {
      fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
    }
    fs.writeFileSync(PUBLIC_CURRICULUM_FILE, jsonStr, 'utf-8');

    // 3. Write dist/curriculum.json if dist exists
    if (!fs.existsSync(path.join(__dirname, 'dist'))) {
      fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
    }
    fs.writeFileSync(DIST_CURRICULUM_FILE, jsonStr, 'utf-8');

    // 4. Update src/data/initialCurriculum.ts with timestamp so all builds, mobile clients and git exports recognize new updates!
    const tsCode = `import { LearningUnit } from '../types/curriculum';\n\nexport const CURRICULUM_VERSION_TIMESTAMP = ${timestamp};\n\nexport const INITIAL_CURRICULUM: LearningUnit[] = ${jsonStr};\n`;
    fs.writeFileSync(path.join(__dirname, 'src', 'data', 'initialCurriculum.ts'), tsCode, 'utf-8');

    console.log('[Server] Curriculum data saved successfully with timestamp:', timestamp);
    return timestamp;
  } catch (err) {
    console.error('[Server] Error saving curriculum to files:', err);
    throw err;
  }
}

async function rebuildDistZip(): Promise<void> {
  return new Promise((resolve) => {
    console.log('[Server] Rebuilding Vite client bundle with latest curriculum...');
    // Step 1: Run Vite build so compiled JS chunks in dist/assets contain the new curriculum!
    exec('npm run build', (buildErr, buildStdout, buildStderr) => {
      if (buildErr) {
        console.error('[Server] Build failed during zip rebuild:', buildErr, buildStderr);
      } else {
        console.log('[Server] Vite build succeeded:', buildStdout.trim().split('\n').pop());
      }

      // Step 2: Package both dist ZIP and source ZIP with Python
      const pyScript = `
import zipfile, os, shutil

# 1. Create Dist ZIP (clean production files for GitHub Pages: index.html, assets, curriculum.json)
with zipfile.ZipFile('${PUBLIC_DIST_ZIP}', 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk('dist'):
        for f in files:
            if f.endswith('.zip'): continue
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, 'dist')
            z.write(full_path, rel_path)
shutil.copy('${PUBLIC_DIST_ZIP}', '${DIST_DIST_ZIP}')
shutil.copy('${PUBLIC_DIST_ZIP}', '${ROOT_DIST_ZIP}')

# 2. Create Source ZIP (full source code, excluding build artifacts and node_modules)
source_excludes = {'node_modules', '.git', 'dist', '.aistudio', '__pycache__'}
with zipfile.ZipFile('${PUBLIC_SOURCE_ZIP}', 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk('.'):
        dirs[:] = [d for d in dirs if d not in source_excludes]
        for f in files:
            if f.endswith('.zip'): continue
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, '.')
            z.write(full_path, rel_path)
shutil.copy('${PUBLIC_SOURCE_ZIP}', '${DIST_SOURCE_ZIP}')
shutil.copy('${PUBLIC_SOURCE_ZIP}', '${ROOT_SOURCE_ZIP}')

print('Both Dist and Source zips created successfully with new build!')
`;
      exec(`python3 -c "${pyScript.replace(/"/g, '\\"')}"`, (err, stdout) => {
        if (err) console.error('[Server] Zip rebuild error:', err);
        else console.log('[Server]', stdout.trim());
        resolve();
      });
    });
  });
}

async function startServer() {
  const app = express();
  // Dev server MUST strictly run on port 3000 in AI Studio environment
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // Static ZIP and Curriculum endpoints with strict NO-CACHE headers so browsers never serve stale files
  app.get('/arabic_website_dist.zip', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    if (fs.existsSync(ROOT_DIST_ZIP)) return res.sendFile(ROOT_DIST_ZIP);
    if (fs.existsSync(PUBLIC_DIST_ZIP)) return res.sendFile(PUBLIC_DIST_ZIP);
    return res.status(404).send('Not found');
  });

  app.get('/arabic_website_source.zip', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    if (fs.existsSync(ROOT_SOURCE_ZIP)) return res.sendFile(ROOT_SOURCE_ZIP);
    if (fs.existsSync(PUBLIC_SOURCE_ZIP)) return res.sendFile(PUBLIC_SOURCE_ZIP);
    return res.status(404).send('Not found');
  });

  app.get('/curriculum.json', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    if (fs.existsSync(PUBLIC_CURRICULUM_FILE)) return res.sendFile(PUBLIC_CURRICULUM_FILE);
    if (fs.existsSync(DATA_FILE)) return res.sendFile(DATA_FILE);
    return res.status(404).send('Not found');
  });

  // API Route: Get Saved Curriculum
  app.get('/api/curriculum', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    try {
      if (fs.existsSync(DATA_FILE)) {
        const content = fs.readFileSync(DATA_FILE, 'utf-8');
        return res.json(JSON.parse(content));
      }
      if (fs.existsSync(PUBLIC_CURRICULUM_FILE)) {
        const content = fs.readFileSync(PUBLIC_CURRICULUM_FILE, 'utf-8');
        return res.json(JSON.parse(content));
      }
      // Seed files with INITIAL_CURRICULUM
      saveCurriculumToFiles(INITIAL_CURRICULUM);
      return res.json(INITIAL_CURRICULUM);
    } catch (err: any) {
      console.error('[Server] Failed to read curriculum:', err);
      return res.status(500).json({ error: 'Failed to read curriculum' });
    }
  });

  // API Route: Save Curriculum
  app.post('/api/curriculum', async (req, res) => {
    try {
      const units = req.body;
      if (!Array.isArray(units)) {
        return res.status(400).json({ error: 'Expected an array of learning units' });
      }

      const timestamp = saveCurriculumToFiles(units);

      // Rebuild the downloadable zip and await it so the response only returns when ready!
      await rebuildDistZip();

      return res.json({
        success: true,
        version: timestamp,
        message: 'השינויים נשמרו בהצלחה והוחלו על כל גרסאות האתר והשיתוף!',
      });
    } catch (err: any) {
      console.error('[Server] Failed to save curriculum:', err);
      return res.status(500).json({ error: 'Failed to save curriculum' });
    }
  });

  // In production, serve dist folder directly
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction && fs.existsSync(path.join(__dirname, 'dist'))) {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    // In dev, mount Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Arabic App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
