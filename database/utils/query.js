

// database/utils/query.js
import { connect } from '../config/index.js';

export async function safeQuery(sql, params = []) {
  const db = await connect();
  try {
    const stmt = await db.prepare(sql);
    const result = await stmt.all(params);
    await stmt.finalize();
    return result;
  } catch (err) {
    console.error('Query error:', err);
    throw err;
  }
}

export async function safeRun(sql, params = []) {
  const db = await connect();
  try {
    const stmt = await db.prepare(sql);
    const result = await stmt.run(params);
    await stmt.finalize();
    return result;
  } catch (err) {
    console.error('Run error:', err);
    throw err;
  }
}