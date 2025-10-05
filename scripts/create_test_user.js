const bcrypt = require('bcryptjs');
const db = require('../database/database');

const username = 'test';
const email = 'test@skillgrid.com';
const password = 'test123';
const role = 'user';

(async () => {
    db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
        if (err) {
            console.error('Database error:', err);
            process.exit(1);
        }
        if (user) {
            console.log('Test user already exists.');
            process.exit(0);
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        db.run('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, role], function(err) {
                if (err) {
                    console.error('Error creating test user:', err);
                    process.exit(1);
                }
                console.log('Test user created successfully!');
                console.log('Username: test');
                console.log('Password: test123');
                process.exit(0);
            });
    });
})(); 