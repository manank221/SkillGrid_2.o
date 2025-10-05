// Simple in-memory storage for contact messages (no persistent database)
// This is a temporary solution - for production, use a proper database

class InMemoryDB {
    constructor() {
        this.messages = [];
        this.nextId = 1;
    }

    run(query, params, callback) {
        try {
            if (query.includes('INSERT INTO contact_messages')) {
                const [name, email, subject, message, service_type] = params;
                const newMessage = {
                    id: this.nextId++,
                    name,
                    email,
                    subject,
                    message,
                    service_type,
                    status: 'unread',
                    created_at: new Date().toISOString()
                };
                this.messages.push(newMessage);
                
                // Simulate callback with lastID
                const result = { lastID: newMessage.id };
                callback.call(result, null);
            } else {
                callback(new Error('Query not supported in memory DB'));
            }
        } catch (error) {
            callback(error);
        }
    }

    all(query, params, callback) {
        try {
            // Return all messages for admin view
            callback(null, this.messages);
        } catch (error) {
            callback(error);
        }
    }

    get(query, params, callback) {
        try {
            const id = params[0];
            const message = this.messages.find(m => m.id == id);
            callback(null, message || null);
        } catch (error) {
            callback(error);
        }
    }
}

// Export singleton instance
module.exports = new InMemoryDB();