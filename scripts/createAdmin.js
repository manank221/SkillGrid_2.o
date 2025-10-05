const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

const db = new sqlite3.Database('database/database.sqlite');

const username = 'SkilllGrid';
const email = 'admin@skillgrid.com';
const password = 'Zas25657'; // Provided password
const role = 'admin';

bcrypt.hash(password, 10, (err, hash) => {
  if (err) {
    console.error('Error hashing password:', err.message);
    process.exit(1);
  }
  db.run(
    `INSERT INTO users (username, email, password, role, created_at) VALUES (?, ?, ?, ?, datetime('now'))`,
    [username, email, hash, role],
    function (err) {
      if (err) {
        console.error('Error creating admin user:', err.message);
        process.exit(1);
      }
      console.log('Admin user created successfully with id:', this.lastID);
      process.exit(0);
    }
  );
}); 