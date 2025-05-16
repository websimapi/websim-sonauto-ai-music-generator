import { LitElement, html, css } from 'lit';

class SonautoOutputDisplay extends LitElement {
  static properties = {
    track: { type: Object },
    isPlaying: { type: Boolean },
    visualizationData: { type: Array },
    currentTime: { type: Number },
    duration: { type: Number },
    volume: { type: Number }
  };

  constructor() {
    super();
    this.track = null;
    this.isPlaying = false;
    this.visualizationData = [];
    this.currentTime = 0;
    this.duration = 0;
    this.volume = 0.8;
  }

  firstUpdated() {
    this._initializeAudio();
  }

  _initializeAudio() {
    // Initialize Web Audio API
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    this.gainNode = this.audioContext.createGain();
    this.gainNode.gain.value = this.volume;
    this.gainNode.connect(this.audioContext.destination);
    
    // For visualization
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.connect(this.gainNode);
    this.bufferLength = this.analyser.frequencyBinCount;
    this.dataArray = new Uint8Array(this.bufferLength);
  }

  updated(changedProperties) {
    if (changedProperties.has('track') && this.track) {
      this._handleNewTrack();
    }
    
    if (changedProperties.has('volume')) {
      if (this.gainNode) {
        this.gainNode.gain.value = this.volume;
      }
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._cleanupAudio();
  }

  _cleanupAudio() {
    // Clean up audio element if it exists
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.src = '';
      this.audioElement = null;
    }
    
    if (this.audioSource) {
      this.audioSource.disconnect();
      this.audioSource = null;
    }
    
    if (this.analyser) {
      this.analyser.disconnect();
    }
    
    if (this.gainNode) {
      this.gainNode.disconnect();
    }
    
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  static styles = css`
    :host {
      display: block;
      margin-top: 2rem;
    }

    .output-container {
      background-color: var(--surface-color);
      border-radius: var(--border-radius);
      padding: 2rem;
      box-shadow: var(--shadow);
      animation: slideUp 0.5s ease forwards;
    }

    .output-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }

    .output-title {
      color: var(--primary-color);
      margin: 0;
    }

    .output-download {
      display: flex;
      gap: 1rem;
    }

    .player-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .visualization {
      width: 100%;
      height: 120px;
      background-color: #f7f7f9;
      border-radius: var(--border-radius);
      overflow: hidden;
      position: relative;
    }

    .waveform {
      width: 100%;
      height: 100%;
    }

    .progress-overlay {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      background-color: rgba(98, 0, 234, 0.1);
      pointer-events: none;
    }

    .controls {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .play-button {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      background-color: var(--primary-color);
    }

    .play-button svg {
      width: 24px;
      height: 24px;
      fill: white;
    }

    .time-display {
      font-family: monospace;
      font-size: 0.9rem;
      color: #555;
    }

    .volume-control {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-left: auto;
    }

    .volume-control input {
      width: 100px;
    }

    .track-details {
      margin-top: 2rem;
    }

    .details-title {
      font-size: 1.2rem;
      margin-bottom: 1rem;
      color: var(--primary-color);
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1rem;
    }

    .detail-item {
      background-color: #f7f7f9;
      padding: 1rem;
      border-radius: var(--border-radius);
    }

    .detail-label {
      font-size: 0.9rem;
      color: #555;
      margin-bottom: 0.25rem;
    }

    .detail-value {
      font-weight: 500;
    }

    .curl-command {
      background-color: #f0f0f0;
      padding: 1rem;
      border-radius: var(--border-radius);
      overflow-x: auto;
      font-family: monospace;
      font-size: 0.9rem;
      white-space: pre-wrap;
      word-break: break-all;
    }

    .copy-button {
      background-color: #555;
      color: white;
      font-size: 0.8rem;
      padding: 0.5rem 1rem;
      margin-top: 0.5rem;
    }

    @media (max-width: 768px) {
      .output-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }
      
      .output-download {
        width: 100%;
        justify-content: space-between;
      }
      
      .controls {
        flex-wrap: wrap;
      }
      
      .volume-control {
        margin-left: 0;
        width: 100%;
        margin-top: 0.5rem;
      }
    }
  };

  render() {
    if (!this.track) return html``;
    
    return html`
      <div class="output-container">
        ${this.track.type === 'curl' ? this._renderCurlOutput() : this._renderTrackOutput()}
      </div>
    `;
  }

  _renderTrackOutput() {
    return html`
      <div class="output-header">
        <h3 class="output-title">Generated Track</h3>
        <div class="output-download">
          <button @click=${this._downloadMp3}>Download MP3</button>
          <button @click=${this._downloadMidi}>Download MIDI</button>
        </div>
      </div>
      
      <div class="player-container">
        <div class="visualization" @click=${this._seekAudio}>
          <canvas class="waveform" width="1000" height="240"></canvas>
          <div class="progress-overlay" style="width: ${(this.currentTime / this.duration) * 100}%"></div>
        </div>
        
        <div class="controls">
          <button class="play-button" @click=${this._togglePlay}>
            ${this.isPlaying ? html`
              <svg viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ` : html`
              <svg viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            `}
          </button>
          
          <div class="time-display">
            ${this._formatTime(this.currentTime)} / ${this._formatTime(this.duration)}
          </div>
          
          <div class="volume-control">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" fill="#555"/>
            </svg>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              .value=${this.volume}
              @input=${this._handleVolumeChange}
            >
          </div>
        </div>
      </div>
      
      <div class="track-details">
        <h4 class="details-title">Track Details</h4>
        <div class="details-grid">
          <div class="detail-item">
            <div class="detail-label">Genre</div>
            <div class="detail-value">${this.track.genre || 'N/A'}</div>
          </div>
          
          <div class="detail-item">
            <div class="detail-label">Mood</div>
            <div class="detail-value">${this.track.mood || 'N/A'}</div>
          </div>
          
          <div class="detail-item">
            <div class="detail-label">Tempo</div>
            <div class="detail-value">${this.track.tempo || 'N/A'} BPM</div>
          </div>
          
          <div class="detail-item">
            <div class="detail-label">Key</div>
            <div class="detail-value">${this.track.key || 'N/A'}</div>
          </div>
          
          <div class="detail-item">
            <div class="detail-label">Duration</div>
            <div class="detail-value">${this._formatTime(this.track.duration || 0)}</div>
          </div>
          
          <div class="detail-item">
            <div class="detail-label">ID</div>
            <div class="detail-value">${this.track.id || 'N/A'}</div>
          </div>
        </div>
      </div>
    `;
  }

  _renderCurlOutput() {
    return html`
      <div class="output-header">
        <h3 class="output-title">cURL Command Generator</h3>
      </div>
      
      <p>Copy and run this command in your terminal to generate a track:</p>
      
      <div class="curl-command">${this.track.command}</div>
      
      <button class="copy-button" @click=${this._copyCurlCommand}>Copy to Clipboard</button>
      
      <div class="track-details">
        <h4 class="details-title">Request Parameters</h4>
        <div class="details-grid">
          ${Object.entries(this.track.params).map(([key, value]) => html`
            <div class="detail-item">
              <div class="detail-label">${key}</div>
              <div class="detail-value">${typeof value === 'object' ? JSON.stringify(value) : value}</div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  _handleNewTrack() {
    if (this.track.type === 'curl') return;
    
    this._cleanupAudio();
    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = this.track.duration || 0;
    
    // Load audio from track URL if available
    if (this.track.audio_url) {
      this._loadAudio(this.track.audio_url);
    } else {
      // For demo/testing, create a simple oscillator
      this._createTestAudio();
    }
    
    // Setup visualization
    this._setupVisualization();
  }

  _loadAudio(url) {
    // Create an audio element to load and play the track
    const audioEl = new Audio(url);
    
    // When metadata is loaded, we can get the duration
    audioEl.addEventListener('loadedmetadata', () => {
      this.duration = audioEl.duration;
      this.requestUpdate();
    });
    
    // When the audio is loaded, decode it for Web Audio API
    audioEl.addEventListener('canplaythrough', () => {
      // Create a media element source from the audio element
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }
      
      // For demo tracks directly use the audio element
      if (url.includes('demo-track.wav')) {
        this.audioElement = audioEl;
        this.audioElement.loop = true;
        
        // Create a media element source for visualization
        const mediaSource = this.audioContext.createMediaElementSource(this.audioElement);
        mediaSource.connect(this.analyser);
        
        // Set up a timer to update playback position
        this.audioElement.addEventListener('timeupdate', () => {
          this.currentTime = this.audioElement.currentTime;
          this.requestUpdate();
        });
        
        this.audioElement.addEventListener('ended', () => {
          this.isPlaying = false;
          this.currentTime = 0;
          this.requestUpdate();
        });
      } else {
        // For real API responses, use the fetch and buffer approach
        fetch(url)
          .then(response => response.arrayBuffer())
          .then(arrayBuffer => this.audioContext.decodeAudioData(arrayBuffer))
          .then(audioBuffer => {
            this.audioBuffer = audioBuffer;
            this.duration = audioBuffer.duration;
            this.requestUpdate();
          })
          .catch(error => {
            console.error('Error loading audio:', error);
            // Fallback to test audio
            this._createTestAudio();
          });
      }
    });
    
    // Handle load errors
    audioEl.addEventListener('error', () => {
      console.error('Error loading audio from URL:', url);
      this._createTestAudio();
    });
    
    // Start loading
    audioEl.load();
  }

  _createTestAudio() {
    // This is just for demo purposes when no real audio is available
    console.log('Creating test audio');
    const sampleRate = this.audioContext.sampleRate;
    this.audioBuffer = this.audioContext.createBuffer(2, sampleRate * this.duration, sampleRate);
    
    // Create some random data for visualization
    for (let channel = 0; channel < 2; channel++) {
      const channelData = this.audioBuffer.getChannelData(channel);
      for (let i = 0; i < channelData.length; i++) {
        // Simple audio pattern
        channelData[i] = Math.sin(i * 0.01) * 0.5;
      }
    }
  }

  _setupVisualization() {
    requestAnimationFrame(() => {
      const canvas = this.shadowRoot.querySelector('.waveform');
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      
      // Reset canvas
      ctx.clearRect(0, 0, width, height);
      
      // If we have audio buffer, draw waveform
      if (this.audioBuffer) {
        const channelData = this.audioBuffer.getChannelData(0);
        const step = Math.ceil(channelData.length / width);
        
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(98, 0, 234, 0.7)';
        
        // Draw waveform
        for (let i = 0; i < width; i++) {
          const dataIndex = Math.floor(i * step);
          const x = i;
          const y = (0.5 + channelData[dataIndex] * 0.5) * height;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      } else {
        // Draw placeholder
        ctx.font = '16px Arial';
        ctx.fillStyle = '#555';
        ctx.textAlign = 'center';
        ctx.fillText('Audio visualization will appear here', width / 2, height / 2);
      }
    });
  }

  _togglePlay() {
    if (this.isPlaying) {
      this._pauseAudio();
    } else {
      this._playAudio();
    }
  }

  _playAudio() {
    // If we have a direct audio element (demo mode)
    if (this.audioElement) {
      this.audioElement.currentTime = this.currentTime;
      this.audioElement.play();
      this.isPlaying = true;
      this._startTimeUpdate();
      return;
    }
    
    // Otherwise use the buffer approach
    if (!this.audioBuffer) return;
    
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    
    // Create and configure source
    this.audioSource = this.audioContext.createBufferSource();
    this.audioSource.buffer = this.audioBuffer;
    this.audioSource.connect(this.analyser);
    
    // Set start time based on current position
    this.startTime = this.audioContext.currentTime - this.currentTime;
    this.audioSource.start(0, this.currentTime);
    
    this.isPlaying = true;
    
    // Start updating time display
    this._startTimeUpdate();
  }

  _pauseAudio() {
    // If we have a direct audio element (demo mode)
    if (this.audioElement) {
      this.audioElement.pause();
      this.isPlaying = false;
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
      }
      return;
    }
    
    // Otherwise use the buffer approach
    if (this.audioSource) {
      this.audioSource.stop();
      this.audioSource.disconnect();
      this.audioSource = null;
    }
    
    this.isPlaying = false;
    
    // Store current position
    if (this.startTime) {
      this.currentTime = Math.min(this.duration, this.audioContext.currentTime - this.startTime);
    }
    
    // Stop updating time display
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  _seekAudio(e) {
    if (!this.audioBuffer && !this.audioElement) return;
    
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const seekPosition = (x / width) * this.duration;
    
    this.currentTime = Math.max(0, Math.min(this.duration, seekPosition));
    
    // If using audio element (demo mode)
    if (this.audioElement) {
      this.audioElement.currentTime = this.currentTime;
      if (this.isPlaying) {
        // No need to restart, just let it play from new position
      }
      return;
    }
    
    // Otherwise use buffer approach
    if (this.isPlaying) {
      this._pauseAudio();
      this._playAudio();
    } else {
      this.requestUpdate();
    }
  }

  _handleVolumeChange(e) {
    this.volume = parseFloat(e.target.value);
  }

  _formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  _downloadMp3() {
    // In a real implementation, this would use the actual URL from the API
    alert('In a real implementation, this would download the MP3 file');
  }

  _downloadMidi() {
    // In a real implementation, this would use the actual MIDI URL from the API
    alert('In a real implementation, this would download the MIDI file');
  }

  _copyCurlCommand() {
    if (!this.track || !this.track.command) return;
    
    navigator.clipboard.writeText(this.track.command)
      .then(() => {
        alert('Command copied to clipboard!');
      })
      .catch(err => {
        console.error('Failed to copy:', err);
        // Fallback for browsers without clipboard API
        const textArea = document.createElement('textarea');
        textArea.value = this.track.command;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Command copied to clipboard!');
      });
  }

  _startTimeUpdate() {
    const updateTime = () => {
      if (!this.isPlaying) return;
      
      // If using audio element (demo mode)
      if (this.audioElement) {
        this.currentTime = this.audioElement.currentTime;
      } else if (this.startTime) {
        // Using buffer approach
        this.currentTime = Math.min(this.duration, this.audioContext.currentTime - this.startTime);
      }
      
      // Check if playback has ended
      if (this.currentTime >= this.duration) {
        this._pauseAudio();
        this.currentTime = 0;
      }
      
      this.requestUpdate();
      this.animationId = requestAnimationFrame(updateTime);
    };
    
    updateTime();
  }
}

customElements.define('sonauto-output-display', SonautoOutputDisplay);