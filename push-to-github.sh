#!/bin/bash

# VerseFetch - Complete GitHub Setup Script
# This script will initialize git, commit files, and push to GitHub

set -e  # Exit on error

echo "🚀 Setting up VerseFetch for GitHub..."
echo ""

# Check if Xcode license is accepted
if ! git --version > /dev/null 2>&1; then
    echo "❌ Error: Xcode license not accepted."
    echo "Please run: sudo xcodebuild -license"
    echo "Then accept the license agreement and run this script again."
    exit 1
fi

# Initialize git repository
echo "📦 Initializing git repository..."
git init

# Add remote
echo "🔗 Adding remote repository..."
git remote add origin https://github.com/Hleake117/VerseFetch.git 2>/dev/null || git remote set-url origin https://github.com/Hleake117/VerseFetch.git

# Add all files
echo "📝 Adding files..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: VerseFetch API and React frontend" || echo "⚠️  Commit may have failed or already exists"

# Set branch to main
echo "🌿 Setting branch to main..."
git branch -M main 2>/dev/null || echo "Branch already main or doesn't exist yet"

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
echo ""
git push -u origin main

echo ""
echo "✅ Successfully pushed to GitHub!"
echo "🌐 View your repo at: https://github.com/Hleake117/VerseFetch"

