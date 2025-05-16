#!/bin/bash
# Setup script for Sonauto AI API Bridge Server

echo "========================================"
echo "Sonauto AI API Bridge Server Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js first."
    echo "Visit https://nodejs.org/ to download and install."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d. -f1 | tr -d 'v')
if [ "$NODE_VERSION" -lt 14 ]; then
    echo "Warning: Your Node.js version is $NODE_VERSION. We recommend version 14 or higher."
fi

echo "Installing required Node.js packages..."

# Create package.json if it doesn't exist
if [ ! -f "package.json" ]; then
    echo "{
  \"name\": \"sonauto-api-bridge\",
  \"version\": \"1.0.0\",
  \"description\": \"Local bridge server for Sonauto AI API\",
  \"main\": \"server.js\",
  \"scripts\": {
    \"start\": \"node server.js\"
  },
  \"dependencies\": {
    \"ws\": \"^8.5.0\",
    \"node-fetch\": \"^2.6.7\"
  }
}" > package.json
fi

# Install dependencies
npm install

echo ""
echo "Setup complete!"
echo ""
echo "To start the server, run:"
echo "  npm start"
echo ""
echo "Or directly with:"
echo "  node server.js"
echo ""
echo "Once running, select 'Local Server Bridge' as your API method in the Sonauto AI web interface."
echo ""

# Ask if user wants to start the server now
read -p "Would you like to start the server now? (y/n): " START_SERVER
if [[ $START_SERVER == "y" || $START_SERVER == "Y" ]]; then
    echo "Starting server..."
    node server.js
else
    echo "You can start the server later with 'npm start'."
fi