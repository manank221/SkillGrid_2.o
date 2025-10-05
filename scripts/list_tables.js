const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database/database.sqlite');

db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, rows) => {
  if (err) {
    console.error('Error listing tables:', err.message);
    process.exit(1);
  }
  if (rows.length === 0) {
    console.log('No tables found in the database.');
  } else {
    console.log('Tables in the database:');
    rows.forEach(row => console.log('-', row.name));
  }
  process.exit(0);
}); 