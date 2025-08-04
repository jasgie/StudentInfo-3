#!/bin/bash

# Deployment script for Java Learning Lab

echo "🚀 Starting deployment process..."

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "❌ Error: Not in a git repository. Please run 'git init' first."
    exit 1
fi

# Add all changes
echo "📦 Adding all changes to git..."
git add .

# Commit changes
echo "💾 Committing changes..."
read -p "Enter commit message (or press Enter for default): " commit_message
if [ -z "$commit_message" ]; then
    commit_message="Update Java Learning Lab"
fi
git commit -m "$commit_message"

# Push to GitHub
echo "⬆️ Pushing to GitHub..."
git push origin main

echo "✅ Deployment complete! Your changes have been pushed to GitHub."
echo "🌐 GitHub Actions will automatically build and deploy your application."
echo "📋 Don't forget to:"
echo "   1. Enable GitHub Pages in your repository settings"
echo "   2. Set the source to 'GitHub Actions'"