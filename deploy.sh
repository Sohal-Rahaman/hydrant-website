#!/bin/bash

# Hydrant 2.O Website Build and Deploy Script

echo "Building Hydrant 2.O website..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Run tests
echo "Running tests..."
npm run test

# Build for production
echo "Building for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "Build successful!"
    
    # Deploy to hosting provider (example for Vercel)
    echo "Deploying to Vercel..."
    # Uncomment the following line if using Vercel
    # vercel --prod
    
    # Alternative deployment options:
    # For Netlify: netlify deploy --prod
    # For Firebase: firebase deploy
    
    echo "Deployment complete!"
else
    echo "Build failed. Please check the logs and fix any issues."
    exit 1
fi