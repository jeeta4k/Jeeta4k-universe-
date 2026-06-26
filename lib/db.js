import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'jeeta4k.db');
const SCHEMA_PATH = path.join(process.cwd(), 'db', 'schema.sql');

if (!fs.existsSync(path.dirname(DB_PATH))) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
}

const db = new Database(DB_PATH);

const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
if (schema.trim()) {
  db.exec(schema);
}

export default db;
