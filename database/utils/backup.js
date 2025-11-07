

// database/utils/backup.js
import { connect, close } from '../config/index.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKUP_DIR = path.join(__dirname, '../../backups');

if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

export async function createBackup() {
  const db = await connect();
  const backupPath = path.join(BACKUP_DIR, `backup-${new Date().toISOString().split('T')[0]}.db`);

  await db.backup(backupPath);
  console.log(`Backup created: ${backupPath}`);
  await close();
  return backupPath;
}

// Auto-backup daily at 2 AM
setInterval(() => {
  const now = new Date();
  if (now.getHours() === 2 && now.getMinutes() === 0) {
    createBackup();
  }
}, 60 * 1000);