#!/bin/bash

# Remote Deployment Script for Williams Repair Website
# Usage: ./deploy-remote.sh [ssh-user] [ssh-host] [deploy-dir] [ssh-key-path]

set -e

echo "🚀 Starting remote deployment..."

# Check if SSH user is provided
if [ -z "$1" ]; then
    echo "❌ Please provide SSH username"
    echo "Usage: ./deploy-remote.sh [username] [host] [deploy-dir] [ssh-key-path]"
    exit 1
fi

SSH_USER="$1"

# Check if SSH host is provided, otherwise prompt for it
if [ -z "$2" ]; then
    read -p "🌐 Enter the SSH host (e.g., test2.jyoung2k.com): " SSH_HOST
else
    SSH_HOST="$2"
fi

# Check if deployment directory is provided, otherwise prompt for it
if [ -z "$3" ]; then
    read -p "📁 Enter the deployment directory (e.g., /var/www/html/williamsrepair): " DEPLOY_DIR
else
    DEPLOY_DIR="$3"
fi

SSH_KEY="$4"

# Build the project
echo "📦 Building the project..."
npm run build

# Check if build was successful
if [ ! -d "out" ]; then
    echo "❌ Build failed - 'out' directory not found"
    exit 1
fi

echo "✅ Build completed successfully"

# Create a temporary archive
echo "📦 Creating deployment archive..."
tar --exclude='.DS_Store' --exclude='__MACOSX' -czf williamsrepair-deploy.tar.gz -C out . 2>/dev/null || tar -czf williamsrepair-deploy.tar.gz -C out .

# Deploy to remote server
echo "🌐 Deploying to $SSH_HOST..."

if [ -n "$SSH_KEY" ]; then
    # Deploy with SSH key
    scp -i "$SSH_KEY" williamsrepair-deploy.tar.gz "$SSH_USER@$SSH_HOST:/tmp/"
    ssh -i "$SSH_KEY" "$SSH_USER@$SSH_HOST" << EOF
        sudo mkdir -p "$DEPLOY_DIR"
        sudo tar -xzf /tmp/williamsrepair-deploy.tar.gz -C "$DEPLOY_DIR"
        sudo chown -R www-data:www-data "$DEPLOY_DIR/"
        sudo chmod -R 755 "$DEPLOY_DIR/"
        sudo rm /tmp/williamsrepair-deploy.tar.gz
        echo "✅ Remote deployment completed!"
EOF
else
    # Deploy with password authentication
    scp williamsrepair-deploy.tar.gz "$SSH_USER@$SSH_HOST:/tmp/"
    ssh "$SSH_USER@$SSH_HOST" << EOF
        sudo mkdir -p "$DEPLOY_DIR"
        sudo tar -xzf /tmp/williamsrepair-deploy.tar.gz -C "$DEPLOY_DIR"
        sudo chown -R www-data:www-data "$DEPLOY_DIR/"
        sudo chmod -R 755 "$DEPLOY_DIR/"
        sudo rm /tmp/williamsrepair-deploy.tar.gz
        echo "✅ Remote deployment completed!"
EOF
fi

# Clean up local archive
rm williamsrepair-deploy.tar.gz

echo "✅ Remote deployment completed successfully!"
echo "🌐 Your website should now be accessible at https://$SSH_HOST"
echo "📝 Don't forget to configure Apache with the provided apache-config.conf file" 