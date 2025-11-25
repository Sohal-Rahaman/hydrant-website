#!/bin/bash

# Firebase Initialization Script for Hydrant 2.O Website

echo "🚀 Starting Firebase Initialization Process"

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

# Check if firebase.json exists
if [ ! -f "firebase.json" ]; then
    echo "❌ firebase.json configuration file not found"
    exit 1
fi

echo "✅ Firebase configuration found"

# Login to Firebase (this will open a browser window)
echo "🔐 Logging in to Firebase..."
firebase login

if [ $? -ne 0 ]; then
    echo "❌ Firebase login failed"
    exit 1
fi

echo "✅ Firebase login successful"

# Initialize Firebase project
echo "⚙️  Initializing Firebase project..."
echo "Please follow the prompts in your browser to select or create a Firebase project"
firebase init hosting

if [ $? -ne 0 ]; then
    echo "❌ Firebase initialization failed"
    exit 1
fi

echo "🎉 Firebase initialization completed successfully!"
echo "You can now deploy your website using: ./deploy-firebase.sh"