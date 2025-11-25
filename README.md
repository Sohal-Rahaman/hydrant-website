# Hydrant 2.O Website

A modern, responsive website for Hydrant 2.O - Premium Water Delivery Service in Kolkata.

## Project Overview

This website is built with:
- React (Vite)
- Tailwind CSS
- React Router
- Framer Motion (for animations)

## Features

- Responsive design for all devices
- SEO optimized with structured data
- App store download integration
- Comprehensive legal pages (Terms, Privacy, FAQ)
- Career opportunities page
- Community engagement section
- Fast loading times with optimized assets

## Project Structure

```
hydrant-website/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── assets/         # Images and static assets
│   └── App.jsx         # Main application component
├── public/             # Public assets
├── dist/               # Production build (generated)
├── firebase.json       # Firebase hosting configuration
└── vite.config.js      # Vite configuration
```

## Development

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## Deployment

### Firebase Deployment (Recommended)
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Initialize: `./init-firebase.sh`
3. Deploy: `./deploy-firebase.sh`

### Custom Domain Setup
After deploying to Firebase:
1. Go to Firebase Console → Hosting
2. Add custom domain: `hydrant.co.in`
3. Follow DNS verification steps
4. Wait for SSL certificate provisioning

## Scripts

- `./init-firebase.sh` - Initialize Firebase project
- `./deploy-firebase.sh` - Build and deploy to Firebase
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## SEO Features

- Comprehensive meta tags
- Structured data (Schema.org)
- Sitemap.xml
- robots.txt
- Optimized images with proper alt text
- Semantic HTML structure

## Support

For issues or questions, please contact the development team.