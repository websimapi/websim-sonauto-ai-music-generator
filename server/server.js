// Sonauto API Bridge Server
// This simple WebSocket server acts as a bridge between the web application and the Sonauto API
// Run this locally to avoid CORS issues when making API requests

const WebSocket = require('ws');
const fetch = require('node-fetch');
const port = process.env.PORT || 3000;

// Create WebSocket server
const server = new WebSocket.Server({ port });

console.log(`Sonauto API Bridge Server is running on ws://localhost:${port}`);
console.log('Waiting for connections...');

// Handle WebSocket connections
server.on('connection', (ws) => {
  console.log('Client connected');

  // Handle messages from clients
  ws.on('message', async (message) => {
    try {
      // Parse the message as JSON
      const data = JSON.parse(message);
      console.log(`Received request for ${data.endpoint}`);

      // Make sure all required fields are present
      if (!data.apiKey || !data.endpoint || !data.params) {
        throw new Error('Missing required fields: apiKey, endpoint, or params');
      }

      // Make the API request to Sonauto
      try {
        const response = await fetch(data.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${data.apiKey}`
          },
          body: JSON.stringify(data.params)
        });

        // Get response data
        const responseData = await response.json();

        // If there was an error in the API response
        if (!response.ok) {
          throw new Error(responseData.error || `API error: ${response.status}`);
        }

        // Send response back to client
        ws.send(JSON.stringify(responseData));
        console.log('Successfully sent response to client');
      } catch (error) {
        // Handle API request errors
        ws.send(JSON.stringify({ error: `API request failed: ${error.message}` }));
        console.error('API request failed:', error.message);
      }
    } catch (error) {
      // Handle message parsing errors
      ws.send(JSON.stringify({ error: `Error processing request: ${error.message}` }));
      console.error('Error processing request:', error.message);
    }
  });

  // Handle disconnections
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// Handle server errors
server.on('error', (error) => {
  console.error('Server error:', error.message);
});

// Show instructions
console.log('\nINSTRUCTIONS:');
console.log('1. Make sure you have Node.js installed');
console.log('2. Install dependencies with: npm install ws node-fetch');
console.log('3. Run the server with: node server.js');
console.log('4. In the web app, select "Local Server Bridge" as the API method');
console.log('5. Generate music!');