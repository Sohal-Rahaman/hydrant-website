# Hydrant 2.O Website Deployment Guide

This guide will help you deploy your website to your domain hydrant.co.in.

## Prerequisites

1. Build files (already generated in the `dist` folder)
2. Firebase account (free available at https://firebase.google.com/)
3. Firebase CLI installed locally
4. Access to DNS management for hydrant.co.in

## Option 1: Firebase Deployment (Recommended)

### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Initialize Firebase (Using Helper Script)
```bash
cd /Users/Programe/Hydrant2.o/hydrant-website
./init-firebase.sh
```

Or manually:
```bash
firebase login
firebase init hosting
```

When prompted:
- Select your Firebase project (or create a new one)
- Choose `dist` as your public directory
- Configure as a single-page app (choose "Yes")
- Don't overwrite existing files when prompted

### 3. Deploy to Firebase (Using Helper Script)
```bash
./deploy-firebase.sh
```

Or manually:
```bash
npm run build
firebase deploy --only hosting
```

This will deploy your site to a firebaseapp.com subdomain.

### 4. Connect Custom Domain (hydrant.co.in)

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Enter `hydrant.co.in`
4. Follow the DNS verification steps:
   - Add the TXT record to verify domain ownership
   - Add the A records to point to Firebase hosting
5. Wait for SSL certificate provisioning (usually takes a few minutes)

## Firebase Analytics

The website includes Firebase Analytics integration which will automatically track:
- Page views
- User engagement
- Traffic sources

To view analytics data:
1. Go to Firebase Console
2. Select your project
3. Navigate to Analytics section
4. View reports on user engagement, traffic, and conversions

## Option 2: Traditional Server Deployment

### 1. Upload Files to Your Server

Upload all files from the `dist` folder to your web server's root directory:

```
dist/
├── index.html
├── sitemap.xml
├── robots.txt
├── assets/
│   ├── icon-BTipHIjf.png
│   ├── pngwing-BDtNGRYa.png
│   ├── swacchbharat-efaVrG7H.png
│   ├── product-Dn8_Mkqw.jpeg
│   ├── index-tZEWxRRT.css
│   └── index-BRx_eqnG.js
```

### 2. Server Configuration

Ensure your web server is configured to:

1. Serve static files properly
2. Handle React Router (SPA) correctly by redirecting all routes to index.html
3. Serve .xml and .txt files with correct MIME types

For Apache, add this to your .htaccess file:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

For Nginx, use this configuration:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### 3. DNS Configuration

Ensure your domain DNS points to your hosting server:
- A record pointing to your server IP
- CNAME records for www (if needed)

### 4. SSL Certificate

Set up SSL/TLS certificate for HTTPS:
- Use Let's Encrypt for free SSL certificate
- Ensure all traffic redirects to HTTPS

## SEO Verification

After deployment:
1. Submit your sitemap.xml to Google Search Console
2. Verify your robots.txt is accessible
3. Test structured data using Google's Rich Results Test

## Testing

After deployment, verify:
- [ ] Website loads at https://hydrant.co.in
- [ ] All pages are accessible (Terms, Privacy, Careers, etc.)
- [ ] App store download buttons work
- [ ] Favicon appears in browser tab
- [ ] SEO meta tags are present
- [ ] Structured data is valid
- [ ] Firebase Analytics is tracking page views

## Updating the Website

To update the website:
1. Make changes to the source code
2. Run `npm run build` to generate new files
3. For Firebase: Run `./deploy-firebase.sh` or `firebase deploy`
4. For traditional hosting: Upload the contents of the `dist` folder to your server
5. Clear your CDN cache if applicable

## Support

For any deployment issues:
- Firebase support: https://firebase.google.com/support
- Hosting provider support: Contact your hosting provider