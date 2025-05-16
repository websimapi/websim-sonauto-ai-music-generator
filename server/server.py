#!/usr/bin/env python3
# Sonauto API Bridge Server (Python Version)
# This simple WebSocket server acts as a bridge between the web application and the Sonauto API
# Run this locally to avoid CORS issues when making API requests

import asyncio
import json
import websockets
import aiohttp
import logging
import sys

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)

# Server configuration
PORT = 3000
HOST = 'localhost'

async def handle_request(websocket, path):
    """Handle WebSocket connections and messages"""
    logger.info(f"Client connected: {websocket.remote_address}")
    
    try:
        async for message in websocket:
            try:
                # Parse the message as JSON
                data = json.loads(message)
                logger.info(f"Received request for {data.get('endpoint')}")
                
                # Make sure all required fields are present
                if not all(key in data for key in ['apiKey', 'endpoint', 'params']):
                    raise ValueError('Missing required fields: apiKey, endpoint, or params')
                
                # Make the API request to Sonauto
                try:
                    async with aiohttp.ClientSession() as session:
                        async with session.post(
                            data['endpoint'],
                            headers={
                                'Content-Type': 'application/json',
                                'Authorization': f"Bearer {data['apiKey']}"
                            },
                            json=data['params']
                        ) as response:
                            response_data = await response.json()
                            
                            # If there was an error in the API response
                            if not response.ok:
                                error_message = response_data.get('error', f"API error: {response.status}")
                                raise ValueError(error_message)
                            
                            # Send response back to client
                            await websocket.send(json.dumps(response_data))
                            logger.info('Successfully sent response to client')
                            
                except Exception as e:
                    # Handle API request errors
                    error_response = {'error': f"API request failed: {str(e)}"}
                    await websocket.send(json.dumps(error_response))
                    logger.error(f"API request failed: {str(e)}")
                    
            except Exception as e:
                # Handle message parsing errors
                error_response = {'error': f"Error processing request: {str(e)}"}
                await websocket.send(json.dumps(error_response))
                logger.error(f"Error processing request: {str(e)}")
    
    except websockets.exceptions.ConnectionClosed:
        logger.info(f"Connection closed: {websocket.remote_address}")

async def main():
    """Start the WebSocket server"""
    server = await websockets.serve(handle_request, HOST, PORT)
    
    logger.info(f"Sonauto API Bridge Server is running on ws://{HOST}:{PORT}")
    logger.info("Waiting for connections...")
    
    # Show instructions
    print("\nINSTRUCTIONS:")
    print("1. Make sure you have Python 3.7+ installed")
    print("2. Install dependencies with: pip install websockets aiohttp")
    print("3. Run the server with: python server.py")
    print("4. In the web app, select \"Local Server Bridge\" as the API method")
    print("5. Generate music!")
    
    await server.wait_closed()

if __name__ == "__main__":
    asyncio.run(main())