# SkillGrid - Professional Services Website

A dynamic, modern website for SkillGrid offering professional services including web design, content writing, translation, counselling, and creative design solutions.

## 🚀 Features

### Core Services
- **Web Design**: Modern, responsive websites with SEO optimization
- **Notes & Documentation**: Academic and professional note-taking services
- **Content Writing**: SEO-optimized content for blogs, websites, and marketing
- **Translation**: Multi-language translation services with cultural accuracy
- **Counselling**: Professional mental health and personal development support
- **Logo & Poster Design**: Creative branding and marketing materials

### News Section
- **Four Categories**: International, National, Technology, and Sports news
- **Dynamic Content**: Admin-managed news articles with API access
- **Category Filtering**: Easy navigation through different news types
- **Responsive Design**: Optimized for all devices

### User Authentication
- **JWT-based Authentication**: Secure login and registration system
- **Role-based Access**: Admin and user roles with different permissions
- **Session Management**: Persistent login sessions
- **Password Security**: Bcrypt hashing for secure password storage

### Admin Panel
- **Dashboard**: Overview of users, news, and contact statistics
- **User Management**: Add, edit, and delete users with role management
- **News Management**: Create, edit, and delete news articles
- **Contact Management**: View and manage customer inquiries
- **Statistics**: Detailed analytics and reporting

### Contact System
- **Service-specific Inquiries**: Contact forms linked to specific services
- **Message Management**: Admin can view, respond, and manage messages
- **Status Tracking**: Track message status (unread, read, replied, archived)

## 🛠️ Technology Stack

### Backend
- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework
- **SQLite**: Lightweight database for data storage
- **JWT**: JSON Web Tokens for authentication
- **Bcrypt**: Password hashing and security
- **Multer**: File upload handling
- **Helmet**: Security middleware
- **CORS**: Cross-origin resource sharing

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: Dynamic functionality
- **Bootstrap 5**: Responsive UI framework
- **Font Awesome**: Icon library

### Database
- **SQLite**: File-based database with tables for:
  - Users (authentication and roles)
  - News (articles with categories)
  - Contact Messages (customer inquiries)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd SkillGrid
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Setup
Create a `.env` file in the root directory:
```env
PORT=3000
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### Step 4: Initialize Database
```bash
npm run init-db
```

### Step 5: Start the Application
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## 🔐 Default Admin Credentials

After initialization, you can log in with:
- **Username**: admin
- **Password**: admin123
- **Email**: admin@skillgrid.com

**Important**: Change these credentials after first login for security.

## 📁 Project Structure

```
SkillGrid/
├── public/                 # Static files
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   ├── main.js        # Main JavaScript
│   │   ├── admin.js       # Admin panel functionality
│   │   └── services.js    # Services page functionality
│   ├── index.html         # Homepage
│   ├── contact.html       # Contact page
│   ├── news.html          # News page
│   ├── services.html      # Services template
│   └── admin.html         # Admin panel
├── routes/                # API routes
│   ├── auth.js           # Authentication routes
│   ├── news.js           # News management routes
│   ├── contact.js        # Contact form routes
│   └── admin.js          # Admin-only routes
├── database/
│   └── database.js       # Database setup and connection
├── server.js             # Main server file
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### News
- `GET /api/news` - Get all news articles
- `GET /api/news/category/:category` - Get news by category
- `GET /api/news/:id` - Get specific news article
- `POST /api/news` - Create news article (admin)
- `PUT /api/news/:id` - Update news article (admin)
- `DELETE /api/news/:id` - Delete news article (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get contact messages (admin)
- `GET /api/contact/:id` - Get specific message (admin)
- `PATCH /api/contact/:id/status` - Update message status (admin)
- `DELETE /api/contact/:id` - Delete message (admin)

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - Get all users
- `PATCH /api/admin/users/:id/role` - Update user role
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/news/manage` - Get news for management
- `GET /api/admin/contacts/manage` - Get contacts for management
- `GET /api/admin/services/stats` - Service statistics
- `GET /api/admin/news/category-stats` - News category statistics

## 🎨 Customization

### Adding New Services
1. Update the services object in `public/js/services.js`
2. Add service links to navigation menus
3. Update contact form service options

### Styling
- Main styles are in `public/css/style.css`
- Uses CSS custom properties for easy theming
- Bootstrap 5 classes for responsive design

### Database Schema
The database automatically creates these tables:
- `users`: User accounts and authentication
- `news`: News articles with categories
- `contact_messages`: Customer contact form submissions

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for secure password storage
- **Input Validation**: Express-validator for data validation
- **Rate Limiting**: Protection against brute force attacks
- **CORS Configuration**: Controlled cross-origin requests
- **Helmet Security**: Various HTTP security headers
- **SQL Injection Protection**: Parameterized queries

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
1. Set `NODE_ENV=production` in environment variables
2. Use a process manager like PM2:
```bash
npm install -g pm2
pm2 start server.js --name skillgrid
```

### Environment Variables
- `PORT`: Server port (default: 3000)
- `JWT_SECRET`: Secret key for JWT tokens
- `NODE_ENV`: Environment (development/production)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: info@skillgrid.com
- Phone: +1 (555) 123-4567
- Website: https://skillgrid.com

## 🔄 Updates

### Version 1.0.0
- Initial release with all core features
- Complete admin panel
- News management system
- Contact form functionality
- User authentication
- Responsive design

---

**SkillGrid** - Professional Services & Solutions
*Quality, reliability, and excellence in everything we do.* 