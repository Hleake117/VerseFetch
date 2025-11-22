#!/bin/bash

# VerseFetch GitHub Setup Script
# Run this after accepting Xcode license: sudo xcodebuild -license

echo "🚀 Setting up Git repository for VerseFetch..."

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: VerseFetch API and React frontend"

echo ""
echo "✅ Git repository initialized and files committed!"
echo ""
echo "📝 Next steps:"
echo "1. Create a repository on GitHub: https://github.com/new"
echo "2. Name it 'VerseFetch' (don't initialize with README)"
echo "3. Then run these commands (replace YOUR_USERNAME):"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/VerseFetch.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "Or use GitHub CLI:"
echo "   gh repo create VerseFetch --public --source=. --remote=origin --push"

