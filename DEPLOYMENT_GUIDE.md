# SkillGrid Website Deployment Guide

## 🚀 Pre-Deployment Preparation

### 1. Environment Setup
```bash
# Install dependencies
npm install

# Run CSS optimization
node scripts/optimize-css.js

# Run JavaScript optimization  
node scripts/optimize-js.js

# Test the application locally
npm start
```

### 2. Security Configuration

#### Change Default Admin Credentials
```bash
# Run the admin creation script
node scripts/createAdmin.js
```

#### Environment Variables
Create a `.env` file with production values:
```env
NODE_ENV=production
PORT=3000
JWT_SECRET=your-super-secure-jwt-secret-here
DATABASE_URL=./database/skillgrid.db
```

### 3. Database Setup
```bash
# Initialize the database
npm run init-db

# Verify database tables
node scripts/list_tables.js
```

## 🌐 Deployment Options

### Option 1: Traditional VPS/Server Deployment

#### Requirements
- Node.js 16+ installed
- PM2 for process management
- Nginx for reverse proxy (recommended)
- SSL certificate

#### Steps
1. **Upload files to server**
```bash
# Using SCP
scp -r . user@your-server:/path/to/skillgrid/

# Or using rsync
rsync -avz --exclude node_modules . user@your-server:/path/to/skillgrid/
```

2. **Install dependencies on server**
```bash
cd /path/to/skillgrid
npm install --production
```

3. **Install PM2 globally**
```bash
npm install -g pm2
```

4. **Create PM2 ecosystem file**
```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'skillgrid',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development'
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
```

5. **Start with PM2**
```bash
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
```

#### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;
    
    # SSL Configuration
    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;
    
    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    
    # Static file caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        add_header Vary Accept-Encoding;
    }
    
    # Proxy to Node.js app
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 2: Cloud Platform Deployment

#### Heroku Deployment
1. **Create Procfile**
```
web: node server.js
```

2. **Deploy to Heroku**
```bash
# Install Heroku CLI and login
heroku login

# Create app
heroku create skillgrid-app

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-jwt-secret

# Deploy
git add .
git commit -m "Deploy optimized SkillGrid website"
git push heroku main
```

#### DigitalOcean App Platform
1. **Create app.yaml**
```yaml
name: skillgrid
services:
- name: web
  source_dir: /
  github:
    repo: your-username/skillgrid
    branch: main
  run_command: node server.js
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  envs:
  - key: NODE_ENV
    value: production
  - key: JWT_SECRET
    value: your-jwt-secret
```

#### Vercel Deployment
1. **Create vercel.json**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/server.js"
    }
  ]
}
```

2. **Deploy**
```bash
npm install -g vercel
vercel --prod
```

## 🔧 Post-Deployment Configuration

### 1. SSL Certificate Setup
```bash
# Using Let's Encrypt with Certbot
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 2. Database Backup Setup
```bash
# Create backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
cp /path/to/skillgrid/database/skillgrid.db /backups/skillgrid_$DATE.db

# Add to crontab for daily backups
0 2 * * * /path/to/backup-script.sh
```

### 3. Monitoring Setup
```bash
# Install monitoring tools
npm install -g pm2-logrotate
pm2 install pm2-server-monit
```

### 4. Domain Configuration
- Point your domain's A record to your server's IP address
- Set up www subdomain (CNAME to main domain)
- Configure DNS settings with your domain registrar

## 📊 Performance Optimization

### 1. Enable Compression
Already configured in server.js with helmet and compression middleware.

### 2. CDN Setup (Optional)
Consider using CloudFlare or AWS CloudFront for static asset delivery.

### 3. Database Optimization
```bash
# SQLite optimization
sqlite3 database/skillgrid.db "VACUUM;"
sqlite3 database/skillgrid.db "ANALYZE;"
```

## 🔍 Monitoring & Maintenance

### 1. Log Management
```bash
# View PM2 logs
pm2 logs skillgrid

# Monitor system resources
pm2 monit
```

### 2. Health Checks
Create a simple health check endpoint in your server.js:
```javascript
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
```

### 3. Automated Backups
Set up automated database and file backups:
```bash
# Weekly full backup
0 3 * * 0 tar -czf /backups/skillgrid_full_$(date +\%Y\%m\%d).tar.gz /path/to/skillgrid/
```

## 🚨 Troubleshooting

### Common Issues

1. **Port already in use**
```bash
# Find process using port 3000
lsof -i :3000
# Kill the process
kill -9 <PID>
```

2. **Permission errors**
```bash
# Fix file permissions
chmod -R 755 /path/to/skillgrid/
chown -R www-data:www-data /path/to/skillgrid/
```

3. **Database connection issues**
```bash
# Check database file permissions
ls -la database/skillgrid.db
# Ensure Node.js can read/write
chmod 664 database/skillgrid.db
```

4. **Memory issues**
```bash
# Monitor memory usage
free -h
# Restart PM2 if needed
pm2 restart skillgrid
```

## 📋 Deployment Checklist

### Pre-Deployment
- [ ] Run all optimizations (CSS, JS)
- [ ] Update environment variables
- [ ] Change default admin credentials
- [ ] Test locally with production settings
- [ ] Backup current database

### Deployment
- [ ] Upload files to server
- [ ] Install dependencies
- [ ] Configure web server (Nginx/Apache)
- [ ] Set up SSL certificate
- [ ] Configure domain DNS
- [ ] Start application with PM2

### Post-Deployment
- [ ] Test all functionality
- [ ] Verify SSL certificate
- [ ] Check performance metrics
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Update documentation

### Security
- [ ] Change all default passwords
- [ ] Configure firewall rules
- [ ] Set up fail2ban (if applicable)
- [ ] Enable security headers
- [ ] Regular security updates

---

## 📞 Support & Maintenance

### Regular Maintenance Tasks
- Weekly: Check logs and performance
- Monthly: Update dependencies and security patches
- Quarterly: Full backup and disaster recovery test

### Performance Monitoring
- Monitor page load times
- Check server resource usage
- Review error logs regularly
- Track user analytics

---

**Note**: Always test deployments in a staging environment before deploying to production. Keep backups of your database and files before making any changes.