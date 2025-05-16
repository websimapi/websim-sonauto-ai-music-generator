# Sonauto AI Music Generator
  
A powerful web interface for the Sonauto AI music generation API, enabling users to create custom music tracks with ease using AI technology.
  
![Sonauto AI Music Generator](assets/sonauto-logo.png)
  
## Features
  
- **Intuitive UI/UX**: User-friendly interface for music generation
- **Multiple API Integration Methods**:
  - Direct browser-to-API calls with CORS proxy fallbacks
  - Local server bridge via WebSocket for avoiding CORS issues
  - cURL command generator for terminal-based API interaction
- **AI-Assisted Input**: Get intelligent parameter suggestions from the built-in AI assistant
- **Advanced Music Controls**: Fine-tune your music with genre, mood, tempo, instruments, and more
- **Interactive Audio Player**: Visualize and play generated music directly in the browser
- **Responsive Design**: Works seamlessly on desktop and mobile devices
  
## Getting Started
  
### Using the Web Interface
  
1. **Sign up for a Sonauto API key**
   - Visit https://sonauto.ai to sign up and get an API key
  
2. **Configure API Settings**
   - Navigate to the Settings tab
   - Enter your API key
   - Select your preferred API integration method
  
3. **Generate Music**
   - Use the AI assistant to describe the music you want (optional)
   - Adjust parameters manually for fine control
   - Click "Generate Track" to create your music
  
4. **Play and Download**
   - Use the interactive player to listen to your generated track
   - Download in MP3 or MIDI format for use in your projects
  
### Running the Local Server (for WebSocket method)
  
#### Node.js Version
  
```bash
# Install dependencies
npm install ws node-fetch
  
# Run the server
node server/server.js
```
  
#### Python Version
  
```bash
# Install dependencies
pip install websockets aiohttp
  
# Run the server
python server/server.py
```
  
## API Integration Methods
  
### 1. Direct API Call
  
Makes requests directly from the browser to the Sonauto API. If CORS errors occur, the system automatically tries alternative proxy methods.
  
### 2. Local Server Bridge
  
Uses a local Node.js or Python server as a bridge to make API calls. This avoids CORS issues but requires running a local server.
  
### 3. cURL Command Generator
  
Generates a cURL command that you can manually run in your terminal to make API requests without browser limitations.
  
## AI Assistant
  
The built-in AI assistant helps you generate optimal parameters based on natural language descriptions. Simply tell it what kind of music you want, and it will suggest appropriate settings.
  
## Technical Details
  
- Built with Web Components using Lit library
- Vanilla JavaScript with no heavy frameworks
- Web Audio API for audio playback and visualization
- WebSocket communication for local server bridge
  
## License
  
[MIT License](LICENSE)
  
## Acknowledgements
  
- Sonauto AI for providing the music generation API
- All the contributors to this project