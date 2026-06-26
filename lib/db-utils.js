import db from './db';

export function getLatestVideos(limit = 20) {
  return db.prepare('SELECT * FROM videos ORDER BY processed DESC, createdAt DESC LIMIT ?').all(limit);
}

export function addVideo({ title, creator, url, key, contentType }) {
  const stmt = db.prepare('INSERT INTO videos (title, creator, url, key, contentType) VALUES (?, ?, ?, ?, ?)');
  const info = stmt.run(title, creator, url, key, contentType);
  return db.prepare('SELECT * FROM videos WHERE id = ?').get(info.lastInsertRowid);
}

export function markVideoProcessed(id, processedUrl, thumbnail) {
  const stmt = db.prepare('UPDATE videos SET processed = 1, processedUrl = ?, thumbnail = ? WHERE id = ?');
  stmt.run(processedUrl, thumbnail, id);
}

export function addTip({ creatorId, amount, currency }) {
  const stmt = db.prepare('INSERT INTO tips (creatorId, amount, currency) VALUES (?, ?, ?)');
  stmt.run(creatorId, amount, currency);
}

export function addReport({ videoId, reason, details }) {
  const stmt = db.prepare('INSERT INTO reports (videoId, reason, details) VALUES (?, ?, ?)');
  stmt.run(videoId, reason, details);
}

export function logEvent({ event, payload }) {
  const stmt = db.prepare('INSERT INTO analytics (event, payload) VALUES (?, ?)');
  stmt.run(event, JSON.stringify(payload));
}

export function addSubscriber({ creatorId, subscriberId, stripeCustomerId = null, priceId = null, status = 'active' }) {
  const stmt = db.prepare('INSERT INTO subscriptions (creatorId, subscriberId, stripeCustomerId, priceId, status) VALUES (?, ?, ?, ?, ?)');
  const info = stmt.run(creatorId, subscriberId, stripeCustomerId, priceId, status);
  return db.prepare('SELECT * FROM subscriptions WHERE id = ?').get(info.lastInsertRowid);
}

export function getSubscribersForCreator(creatorId) {
  return db.prepare('SELECT * FROM subscriptions WHERE creatorId = ? ORDER BY createdAt DESC').all(creatorId);
}
