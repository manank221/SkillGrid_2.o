const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../database/database');
const nodemailer = require('nodemailer');

const router = express.Router();

// Configure nodemailer transporter (using Gmail SMTP for example)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password'
    },
    socketTimeout: 10000,
    connectionTimeout: 10000,
    logger: true,
    debug: true
});

// Submit contact form
router.post('/', [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('subject').notEmpty().withMessage('Subject is required'),
    body('message').notEmpty().withMessage('Message is required'),
    body('service_type')
      .custom(value => {
        if (!value) return true; // allow empty or missing
        return [
          'web_design', 'notes', 'content_writing', 
          'translation', 'counselling', 'logo_poster_design'
        ].includes(value);
      })
      .withMessage('Invalid service type')
], async (req, res) => {
    console.log('Contact form POST received');
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log('Validation errors:', errors.array());
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, subject, message, service_type } = req.body;

    try {
        console.log('About to insert into DB...');
        // First, save to database with a timeout to catch hangs
        const dbInsertPromise = new Promise((resolve, reject) => {
            db.run(`INSERT INTO contact_messages (name, email, subject, message, service_type) 
                    VALUES (?, ?, ?, ?, ?)`, 
                [name, email, subject, message, service_type], function(err) {
                if (err) {
                    console.error('DB error:', err);
                    reject(err);
                } else {
                    console.log('DB insert successful, message ID:', this.lastID);
                    resolve(this.lastID);
                }
            });
        });
        // Timeout after 5 seconds
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('DB insert timed out')), 5000));
        await Promise.race([dbInsertPromise, timeoutPromise]);
        console.log('DB insert completed, proceeding to email...');

        // Then send email notification
        console.log('About to send email notification...');
        const mailOptions = {
            from: '"SkillGrid Contact" <skillgrit3@gmail.com>',
            to: 'skillgrit3@gmail.com',
            subject: `New Contact Message: ${subject}`,
            html: `<h2>New Contact Message</h2>
                <p><b>Name:</b> ${name}</p>
                <p><b>Email:</b> ${email}</p>
                <p><b>Service Type:</b> ${service_type || 'N/A'}</p>
                <p><b>Message:</b><br>${message.replace(/\n/g, '<br>')}</p>`
        };

        const emailPromise = new Promise((resolve, reject) => {
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error('Nodemailer error:', error);
                    reject(error);
                } else {
                    console.log('Email sent successfully:', info.messageId);
                    resolve(info);
                }
            });
        });
        // Timeout after 10 seconds for email
        const emailTimeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Email send timed out')), 10000));
        await Promise.race([emailPromise, emailTimeoutPromise]);
        console.log('Email send completed, sending response to client...');

        res.status(201).json({ success: true, message: 'Contact form submitted and email sent successfully.' });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ success: false, error: 'Error processing contact form' });
    }
});

// Get all contact messages (admin only)
router.get('/', (req, res) => {
    const { status, service_type, limit = 50, offset = 0 } = req.query;
    
    let query = 'SELECT * FROM contact_messages';
    let params = [];
    let conditions = [];
    
    if (status) {
        conditions.push('status = ?');
        params.push(status);
    }
    
    if (service_type) {
        conditions.push('service_type = ?');
        params.push(service_type);
    }
    
    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    db.all(query, params, (err, messages) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ messages });
    });
});

// Get single contact message (admin only)
router.get('/:id', (req, res) => {
    const { id } = req.params;
    
    db.get('SELECT * FROM contact_messages WHERE id = ?', [id], (err, message) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!message) {
            return res.status(404).json({ error: 'Message not found' });
        }
        res.json({ message });
    });
});

// Update message status (admin only)
router.patch('/:id/status', [
    body('status').isIn(['unread', 'read', 'replied', 'archived']).withMessage('Invalid status')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { status } = req.body;

    db.run('UPDATE contact_messages SET status = ? WHERE id = ?', 
        [status, id], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Error updating message status' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Message not found' });
        }

        res.json({ message: 'Message status updated successfully' });
    });
});

// Delete contact message (admin only)
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    
    db.run('DELETE FROM contact_messages WHERE id = ?', [id], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Error deleting message' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Message not found' });
        }

        res.json({ message: 'Message deleted successfully' });
    });
});

// Get contact statistics (admin only)
router.get('/stats/overview', (req, res) => {
    db.all(`SELECT 
                status, 
                service_type, 
                COUNT(*) as count 
            FROM contact_messages 
            GROUP BY status, service_type`, (err, stats) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ stats });
    });
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

module.exports = router; 