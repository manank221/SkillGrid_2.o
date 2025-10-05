const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database/database.sqlite');

db.get("SELECT sql FROM sqlite_master WHERE type='table' AND name='users'", (err, row) => {
  if (err) {
    console.error('Error reading schema:', err.message);
    process.exit(1);
  }
  if (!row) {
    console.log('No users table found.');
  } else {
    console.log('users table schema:');
    console.log(row.sql);
  }
  process.exit(0);
}); 