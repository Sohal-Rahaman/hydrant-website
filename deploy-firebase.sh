#!/bin/bash

# Firebase Deployment Script for Hydrant 2.O Website

echo "🚀 Starting Firebase Deployment Process"

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null
then
    echo "❌ Firebase CLI is not installed"
    echo "Please install it by running: npm install -g firebase-tools"
    exit 1
fi

echo "✅ Firebase CLI is installed"

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

echo "✅ In project root directory"

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed successfully"

# Check if firebase.json exists
if [ ! -f "firebase.json" ]; then
    echo "❌ firebase.json configuration file not found"
    exit 1
fi

echo "✅ Firebase configuration found"

# Deploy to Firebase
echo "🌐 Deploying to Firebase..."
firebase deploy --only hosting

if [ $? -ne 0 ]; then
    echo "❌ Deployment failed"
    exit 1
fi

echo "🎉 Deployment completed successfully!"
echo "Your website is now live on Firebase Hosting"
echo "Don't forget to set up your custom domain hydrant.co.in in the Firebase Console"