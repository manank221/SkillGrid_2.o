const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database/database.sqlite');

db.all("PRAGMA table_info(users)", (err, rows) => {
  if (err) {
    console.error('Error reading columns:', err.message);
    process.exit(1);
  }
  if (rows.length === 0) {
    console.log('No columns found in the users table.');
  } else {
    console.log('Columns in users table:');
    rows.forEach(row => console.log('-', row.name));
  }
  process.exit(0);
}); 