const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');

ffmpeg.setFfmpegPath(ffmpegStatic);

const DB_PATH = path.join(process.cwd(), 'data', 'jeeta4k.db');
const SCHEMA_PATH = path.join(process.cwd(), 'db', 'schema.sql');
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

function ensureDatabase() {
  if (!fs.existsSync(path.dirname(DB_PATH))) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  }

  const db = new Database(DB_PATH);
  const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
  if (schema.trim()) {
    db.exec(schema);
  }
  return db;
}

async function ensureUploadDir() {
  await fs.promises.mkdir(UPLOAD_DIR, { recursive: true });
}

async function downloadToFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to download source');
  const stream = fs.createWriteStream(dest);
  await new Promise((resolve, reject) => {
    res.body.pipe(stream);
    res.body.on('error', reject);
    stream.on('finish', resolve);
  });
}

async function processItem(db, item) {
  if (!item.url) return;
  if (item.processed) return;

  console.log('Processing', item.id, item.url);
  const tmpSrc = path.join(UPLOAD_DIR, `src-${item.id}`);
  const outMp4 = path.join(UPLOAD_DIR, `proc-${item.id}.mp4`);
  const thumb = path.join(UPLOAD_DIR, `thumb-${item.id}.jpg`);

  try {
    await downloadToFile(item.url, tmpSrc);

    await new Promise((resolve, reject) => {
      ffmpeg(tmpSrc)
        .outputOptions(['-movflags frag_keyframe+empty_moov'])
        .size('?x720')
        .output(outMp4)
        .on('end', resolve)
        .on('error', reject)
        .run();
    });

    await new Promise((resolve, reject) => {
      ffmpeg(tmpSrc)
        .screenshots({
          timestamps: ['50%'],
          filename: path.basename(thumb),
          folder: UPLOAD_DIR,
          size: '1280x720',
        })
        .on('end', resolve)
        .on('error', reject);
    });

    const update = db.prepare(
      'UPDATE videos SET processed = 1, processedUrl = ?, thumbnail = ? WHERE id = ?'
    );
    update.run(`/uploads/${path.basename(outMp4)}`, `/uploads/${path.basename(thumb)}`, item.id);

    try {
      await fs.promises.unlink(tmpSrc);
    } catch (e) {
      // ignore cleanup failures
    }
  } catch (err) {
    console.error('processing failed for', item.id, err);
  }
}

async function runOnce() {
  await ensureUploadDir();
  const db = ensureDatabase();
  const pending = db
    .prepare('SELECT * FROM videos WHERE processed = 0 AND url IS NOT NULL ORDER BY createdAt ASC')
    .all();

  for (const item of pending) {
    await processItem(db, item);
  }

  db.close();
}

if (require.main === module) {
  runOnce().then(() => console.log('Worker finished')).catch((e) => console.error(e));
}
