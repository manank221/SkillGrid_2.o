const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('database/database.sqlite');

db.all("SELECT id, username, email, role FROM users", (err, users) => {
    if (err) {
        console.error('Error fetching users:', err.message);
        process.exit(1);
    }
    
    console.log('Users in database:');
    users.forEach(user => {
        console.log(`- ID: ${user.id}, Username: ${user.username}, Email: ${user.email}, Role: ${user.role}`);
    });
    
    if (users.length === 0) {
        console.log('No users found in database.');
    }
    
    process.exit(0);
}); 