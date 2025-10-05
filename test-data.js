// Test script to add sample data to SkillGrid

const BASE_URL = 'http://localhost:3000';

// Sample contact messages
const sampleContacts = [
    {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        service_type: 'web_design',
        message: 'I need a website for my business. Can you help?',
        status: 'unread'
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+0987654321',
        service_type: 'content_writing',
        message: 'Looking for content writing services for my blog.',
        status: 'read'
    },
    {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        phone: '+1122334455',
        service_type: 'translation',
        message: 'Need translation services for my documents.',
        status: 'unread'
    }
];

// Add sample contact messages
async function addSampleContacts() {
    console.log('Adding sample contact messages...');
    
    for (const contact of sampleContacts) {
        try {
            const response = await fetch(`${BASE_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(contact)
            });
            
            if (response.ok) {
                console.log(`Added contact: ${contact.name}`);
            } else {
                console.error(`Failed to add contact: ${contact.name}`);
            }
        } catch (error) {
            console.error(`Error adding contact ${contact.name}:`, error.message);
        }
    }
}

// Test contact endpoint
async function testContactAPI() {
    try {
        const response = await fetch(`${BASE_URL}/api/contact`);
        const data = await response.json();
        console.log(`Contact API: ${data.contacts.length} messages found`);
    } catch (error) {
        console.log(`Contact API Error: ${error.message}`);
    }
}

// Main function to run all tests
async function runTests() {
    console.log('Starting SkillGrid API tests...\n');
    
    console.log('1. Testing contact API...');
    await testContactAPI();
    
    console.log('\n2. Adding sample data...');
    await addSampleContacts();
    
    console.log('\n3. View the sample contact messages');
    console.log(`Visit: ${BASE_URL}/admin.html`);
    
    console.log('\nTests completed!');
}

// Run tests if this file is executed directly
if (typeof window === 'undefined') {
    runTests();
} 