const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database/database.sqlite');

db.serialize(() => {
  db.get("PRAGMA table_info(users)", (err, row) => {
    if (err) {
      console.error('Error checking table info:', err.message);
      process.exit(1);
    }
    db.all("PRAGMA table_info(users)", (err, columns) => {
      if (err) {
        console.error('Error reading columns:', err.message);
        process.exit(1);
      }
      const hasAvatar = columns.some(col => col.name === 'avatar');
      if (hasAvatar) {
        console.log("'avatar' column already exists.");
        process.exit(0);
      }
      db.run("ALTER TABLE users ADD COLUMN avatar TEXT", err => {
        if (err) {
          console.error('Error adding avatar column:', err.message);
          process.exit(1);
        }
        console.log("'avatar' column added successfully.");
        process.exit(0);
      });
    });
  });
}); 