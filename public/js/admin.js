// Admin JavaScript for SkillGrid

class AdminPanel {
    constructor() {
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.loadDashboard();
    }

    async checkAuth() {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));
        
        if (!token || !user || user.role !== 'admin') {
            window.location.href = '/';
            return;
        }
        
        document.getElementById('adminUsername').textContent = user.username;
    }

    setupEventListeners() {
        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSection(e.target.dataset.section);
            });
        });

        // Mark as read button
        const markAsReadBtn = document.getElementById('markAsRead');
        if (markAsReadBtn) {
            markAsReadBtn.addEventListener('click', () => this.markMessageAsRead());
        }
    }

    showSection(section) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(el => {
            el.style.display = 'none';
        });
        
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(el => {
            el.classList.remove('active');
        });
        
        // Show selected section
        document.getElementById(`${section}Section`).style.display = 'block';
        
        // Add active class to nav link
        document.querySelector(`[data-section="${section}"]`).classList.add('active');
        
        this.currentSection = section;
        
        // Load section data
        switch(section) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'users':
                this.loadUsers();
                break;
            case 'contacts':
                this.loadContacts();
                break;
            case 'stats':
                this.loadStats();
                break;
        }
    }

    async loadDashboard() {
        try {
            const response = await fetch('/api/admin/dashboard', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                this.updateDashboardStats(data.stats);
                this.loadRecentContacts();
            }
        } catch (error) {
            console.error('Error loading dashboard:', error);
        }
    }

    updateDashboardStats(stats) {
        document.getElementById('totalUsers').textContent = stats.users || 0;
        document.getElementById('totalContacts').textContent = stats.contacts || 0;
        document.getElementById('unreadMessages').textContent = stats.unreadMessages || 0;
    }

    async loadRecentContacts() {
        try {
            const response = await fetch('/api/admin/contacts/manage?limit=5', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayRecentContacts(data.contacts);
            }
        } catch (error) {
            console.error('Error loading recent contacts:', error);
        }
    }

    displayRecentContacts(contacts) {
        const container = document.getElementById('recentContacts');
        if (!container) return;

        if (contacts.length === 0) {
            container.innerHTML = '<p class="text-muted">No contact messages found.</p>';
            return;
        }

        container.innerHTML = contacts.map(contact => `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                    <strong>${contact.name}</strong>
                    <br>
                    <small class="text-muted">${contact.subject} • ${new Date(contact.created_at).toLocaleDateString()}</small>
                </div>
                <div>
                    <span class="badge bg-${contact.status === 'unread' ? 'danger' : 'success'}">${contact.status}</span>
                </div>
            </div>
        `).join('');
    }

    async loadUsers() {
        try {
            const response = await fetch('/api/admin/users', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayUsers(data.users);
            }
        } catch (error) {
            console.error('Error loading users:', error);
        }
    }

    displayUsers(users) {
        const tbody = document.getElementById('usersTableBody');
        if (!tbody) return;

        if (users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" class="text-center">No users found.</td></tr>';
            return;
        }

        tbody.innerHTML = users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>
                    <span class="badge bg-${user.role === 'admin' ? 'danger' : 'primary'}">${user.role}</span>
                </td>
                <td>${user.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}</td>
                <td>${user.last_login ? new Date(user.last_login).toLocaleString() : '-'}</td>
                <td>${user.registration_method ? user.registration_method.charAt(0).toUpperCase() + user.registration_method.slice(1) : '-'}</td>
                <td>${user.phone_number || '-'}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="adminPanel.editUserRole(${user.id}, '${user.role}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="adminPanel.deleteUser(${user.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    async loadContacts() {
        try {
            const response = await fetch('/api/admin/contacts/manage', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayContactsTable(data.contacts);
            }
        } catch (error) {
            console.error('Error loading contacts:', error);
        }
    }

    displayContactsTable(contacts) {
        const tbody = document.getElementById('contactsTableBody');
        if (!tbody) return;

        if (contacts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No contact messages found.</td></tr>';
            return;
        }

        tbody.innerHTML = contacts.map(contact => `
            <tr>
                <td>${contact.id}</td>
                <td>${contact.name}</td>
                <td>${contact.email}</td>
                <td>${contact.subject || '-'}</td>
                <td>${contact.service_type || '-'}</td>
                <td>
                    <span class="badge bg-${contact.status === 'unread' ? 'danger' : 'success'}">${contact.status}</span>
                </td>
                <td>${contact.created_at ? new Date(contact.created_at).toLocaleDateString() : '-'}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="adminPanel.viewMessage(${contact.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="adminPanel.deleteContact(${contact.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    async loadStats() {
        try {
            const response = await fetch('/api/admin/services/stats', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayContactStats(data.stats);
            }
        } catch (error) {
            console.error('Error loading stats:', error);
        }
    }

    displayContactStats(stats) {
        const container = document.getElementById('contactStats');
        if (!container) return;

        if (stats.length === 0) {
            container.innerHTML = '<p class="text-muted">No service statistics available.</p>';
            return;
        }

        container.innerHTML = stats.map(stat => `
            <div class="col-md-6 col-lg-4 mb-3">
                <div class="card">
                    <div class="card-body">
                        <h6 class="card-title">${stat.service_type}</h6>
                        <p class="card-text">
                            Total: ${stat.count}<br>
                            Unread: ${stat.unread}
                        </p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    async viewMessage(id) {
        try {
            const response = await fetch(`/api/contact/${id}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                this.displayMessageDetails(data.message);
                this.currentMessageId = id;
                new bootstrap.Modal(document.getElementById('viewMessageModal')).show();
            }
        } catch (error) {
            console.error('Error loading message:', error);
        }
    }

    displayMessageDetails(message) {
        const container = document.getElementById('messageDetails');
        container.innerHTML = `
            <div class="mb-3">
                <strong>From:</strong> ${message.name} (${message.email})
            </div>
            <div class="mb-3">
                <strong>Subject:</strong> ${message.subject}
            </div>
            <div class="mb-3">
                <strong>Service:</strong> ${message.service_type || 'General Inquiry'}
            </div>
            <div class="mb-3">
                <strong>Status:</strong> <span class="badge bg-${message.status === 'unread' ? 'danger' : 'success'}">${message.status}</span>
            </div>
            <div class="mb-3">
                <strong>Date:</strong> ${new Date(message.created_at).toLocaleString()}
            </div>
            <div class="mb-3">
                <strong>Message:</strong>
                <div class="border p-3 mt-2 rounded">
                    ${message.message.replace(/\n/g, '<br>')}
                </div>
            </div>
        `;
    }

    async markMessageAsRead() {
        if (!this.currentMessageId) return;

        try {
            const response = await fetch(`/api/contact/${this.currentMessageId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ status: 'read' })
            });

            if (response.ok) {
                this.showNotification('Message marked as read!', 'success');
                bootstrap.Modal.getInstance(document.getElementById('viewMessageModal')).hide();
                this.loadContacts();
            }
        } catch (error) {
            this.showNotification('Failed to update message status', 'error');
        }
    }

    async deleteContact(id) {
        if (!confirm('Are you sure you want to delete this message?')) return;

        try {
            const response = await fetch(`/api/contact/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (response.ok) {
                this.showNotification('Message deleted successfully!', 'success');
                this.loadContacts();
            } else {
                this.showNotification('Failed to delete message', 'error');
            }
        } catch (error) {
            this.showNotification('Network error. Please try again.', 'error');
        }
    }

    async deleteUser(id) {
        if (!confirm('Are you sure you want to delete this user?')) return;

        try {
            const response = await fetch(`/api/admin/users/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (response.ok) {
                this.showNotification('User deleted successfully!', 'success');
                this.loadUsers();
            } else {
                this.showNotification('Failed to delete user', 'error');
            }
        } catch (error) {
            this.showNotification('Network error. Please try again.', 'error');
        }
    }

    async editUserRole(id, currentRole) {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        
        try {
            const response = await fetch(`/api/admin/users/${id}/role`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ role: newRole })
            });

            if (response.ok) {
                this.showNotification(`User role updated to ${newRole}!`, 'success');
                this.loadUsers();
            } else {
                this.showNotification('Failed to update user role', 'error');
            }
        } catch (error) {
            this.showNotification('Network error. Please try again.', 'error');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Initialize admin panel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.adminPanel = new AdminPanel();
}); 