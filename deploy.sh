#!/bin/bash

# Williams Repair Website Deployment Script
# Usage: ./deploy.sh [target-directory]

set -e

echo "🚀 Starting Williams Repair website deployment..."

# Build the project
echo "📦 Building the project..."
npm run build

# Check if build was successful
if [ ! -d "out" ]; then
    echo "❌ Build failed - 'out' directory not found"
    exit 1
fi

echo "✅ Build completed successfully"

# Check if target directory is provided
if [ -z "$1" ]; then
    echo "❌ Please provide a target directory"
    echo "Usage: ./deploy.sh /path/to/apache/document/root"
    exit 1
fi

TARGET_DIR="$1"

# Create target directory if it doesn't exist
if [ ! -d "$TARGET_DIR" ]; then
    echo "📁 Creating target directory: $TARGET_DIR"
    sudo mkdir -p "$TARGET_DIR"
fi

# Copy files to target directory
echo "📋 Copying files to $TARGET_DIR..."
sudo cp -r out/* "$TARGET_DIR/"

# Set permissions
echo "🔐 Setting permissions..."
sudo chown -R www-data:www-data "$TARGET_DIR/"
sudo chmod -R 755 "$TARGET_DIR/"

echo "✅ Deployment completed successfully!"
echo "🌐 Your website should now be accessible at your domain"
echo "📝 Don't forget to configure Apache with the provided apache-config.conf file" 