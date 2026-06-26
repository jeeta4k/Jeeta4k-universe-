import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './db';

const SECRET = process.env.JWT_SECRET || 'jeeta4k_secret';
const TOKEN_EXPIRY = '7d';

export function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

export function verifyPassword(password, hash) {
  return bcrypt.compareSync(password, hash);
}

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: TOKEN_EXPIRY });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

export function getUserByEmail(email) {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
}

export function createUser(email, password) {
  const passwordHash = hashPassword(password);
  const stmt = db.prepare('INSERT INTO users (email, passwordHash) VALUES (?, ?)');
  const info = stmt.run(email, passwordHash);
  return db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
}
