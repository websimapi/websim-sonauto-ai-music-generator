import { LitElement, html, css } from 'lit';

class SonautoOutputDisplay extends LitElement {
    static properties = {
        generatedMusic: { type: Object },
        isPlaying: { type: Boolean },
        currentTime: { type: Number },
        duration: { type: Number }
    };

    static styles = css`
        :host {
            display: block;
            background-color: var(--surface-color, #ffffff);
            border-radius: var(--border-radius, 8px);
            padding: 20px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 20px;
        }

        .empty-state {
            text-align: center;
            padding: 40px 20px;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
        }

        .empty-state svg {
            width: 64px;
            height: 64px;
            margin-bottom: 16px;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            opacity: 0.7;
        }

        .empty-state h3 {
            margin: 0 0 8px 0;
            font-size: 18px;
            color: var(--text-primary, rgba(0, 0, 0, 0.87));
        }

        .music-details {
            margin-bottom: 16px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 16px;
            margin-bottom: 20px;
        }

        .info-item {
            background-color: #f5f5f5;
            padding: 12px;
            border-radius: 4px;
        }

        .info-item .label {
            font-size: 12px;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            margin-bottom: 4px;
        }

        .info-item .value {
            font-size: 16px;
            color: var(--text-primary, rgba(0, 0, 0, 0.87));
            font-weight: 500;
        }

        .player-container {
            background-color: #f5f5f5;
            border-radius: 8px;
            padding: 16px;
        }

        .player-controls {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 16px;
        }

        .play-button {
            background-color: var(--primary-color, #6200ea);
            color: white;
            border: none;
            border-radius: 50%;
            width: 48px;
            height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            margin: 0 16px;
            transition: transform 0.2s, background-color 0.3s;
        }

        .play-button:hover {
            background-color: #5000d3;
            transform: scale(1.05);
        }

        .control-button {
            background: none;
            border: none;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            cursor: pointer;
            font-size: 24px;
            transition: color 0.3s;
        }

        .control-button:hover {
            color: var(--primary-color, #6200ea);
        }

        .progress-container {
            position: relative;
            height: 6px;
            background-color: #e0e0e0;
            border-radius: 3px;
            margin-bottom: 8px;
            cursor: pointer;
        }

        .progress-bar {
            position: absolute;
            height: 100%;
            background-color: var(--primary-color, #6200ea);
            border-radius: 3px;
            transition: width 0.1s linear;
        }

        .time-display {
            display: flex;
            justify-content: space-between;
            font-size: 12px;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
        }

        .action-buttons {
            display: flex;
            justify-content: center;
            margin-top: 20px;
            gap: 16px;
        }

        .action-button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            background-color: #f0f0f0;
            color: var(--text-primary, rgba(0, 0, 0, 0.87));
            border: none;
            border-radius: 4px;
            padding: 8px 16px;
            font-size: 14px;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        .action-button:hover {
            background-color: #e0e0e0;
        }

        .download-button {
            background-color: var(--secondary-color, #03dac6);
            color: black;
        }

        .download-button:hover {
            background-color: #00b8a5;
        }
    `;

    constructor() {
        super();
        this.generatedMusic = null;
        this.isPlaying = false;
        this.currentTime = 0;
        this.duration = 0;
        this._audioElement = null;
        this._updateInterval = null;
    }

    connectedCallback() {
        super.connectedCallback();

        // Listen for music-generated events
        window.addEventListener('music-generated', this._handleMusicGenerated.bind(this));
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener('music-generated', this._handleMusicGenerated.bind(this));
        this._clearUpdateInterval();
        if (this._audioElement) {
            this._audioElement.pause();
            this._audioElement = null;
        }
    }

    render() {
        if (!this.generatedMusic) {
            return html`
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"></path>
                    </svg>
                    <h3>No Music Generated Yet</h3>
                    <p>Adjust the parameters and click Generate to create your first track</p>
                </div>
            `;
        }

        const progressPercentage = this.duration ? (this.currentTime / this.duration) * 100 : 0;

        return html`
            <div class="music-details">
                <h3>Generated Music</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <div class="label">Genre</div>
                        <div class="value">${this.generatedMusic.params.genre}</div>
                    </div>
                    <div class="info-item">
                        <div class="label">Mood</div>
                        <div class="value">${this.generatedMusic.params.mood}</div>
                    </div>
                    <div class="info-item">
                        <div class="label">Tempo</div>
                        <div class="value">${this.generatedMusic.params.tempo} BPM</div>
                    </div>
                    <div class="info-item">
                        <div class="label">Key</div>
                        <div class="value">${this.generatedMusic.params.key} ${this.generatedMusic.params.scale}</div>
                    </div>
                    <div class="info-item">
                        <div class="label">Duration</div>
                        <div class="value">${this.generatedMusic.params.duration}s</div>
                    </div>
                    <div class="info-item">
                        <div class="label">Created</div>
                        <div class="value">${new Date(this.generatedMusic.timestamp).toLocaleTimeString()}</div>
                    </div>
                </div>
            </div>

            <div class="player-container">
                <div class="player-controls">
                    <button class="control-button" @click="${this._skipBackward}">
                        ⏮
                    </button>
                    <button class="play-button" @click="${this._togglePlay}">
                        ${this.isPlaying ? '⏸' : '▶'}
                    </button>
                    <button class="control-button" @click="${this._skipForward}">
                        ⏭
                    </button>
                </div>

                <div class="progress-container" @click="${this._seekAudio}">
                    <div class="progress-bar" style="width: ${progressPercentage}%"></div>
                </div>

                <div class="time-display">
                    <span>${this._formatTime(this.currentTime)}</span>
                    <span>${this._formatTime(this.duration)}</span>
                </div>
            </div>

            <div class="action-buttons">
                <button class="action-button download-button" @click="${this._downloadAudio}">
                    ⬇ Download
                </button>
                <button class="action-button" @click="${this._shareAudio}">
                    🔗 Share
                </button>
                <button class="action-button" @click="${this._saveToLibrary}">
                    💾 Save to Library
                </button>
            </div>
        `;
    }

    _handleMusicGenerated(event) {
        this.generatedMusic = event.detail;
        this._setupAudio(this.generatedMusic.audioUrl);
    }

    _setupAudio(url) {
        // Clean up any existing audio element
        if (this._audioElement) {
            this._audioElement.pause();
            this._clearUpdateInterval();
        }

        // Create new audio element
        this._audioElement = new Audio(url);

        // Set up event listeners
        this._audioElement.addEventListener('loadedmetadata', () => {
            this.duration = this._audioElement.duration;
            this.currentTime = 0;
        });

        this._audioElement.addEventListener('ended', () => {
            this.isPlaying = false;
            this.currentTime = 0;
            this._clearUpdateInterval();
            this.requestUpdate();
        });

        // For the demo, if we're using a mock URL, set a fixed duration
        if (url.startsWith('data:') || url.startsWith('path/to/')) {
            this.duration = this.generatedMusic.params.duration || 30;
        }
    }

    _togglePlay() {
        if (!this._audioElement) return;

        if (this.isPlaying) {
            this._audioElement.pause();
            this._clearUpdateInterval();
        } else {
            this._audioElement.play();
            this._startUpdateInterval();
        }

        this.isPlaying = !this.isPlaying;
    }

    _startUpdateInterval() {
        this._updateInterval = setInterval(() => {
            if (this._audioElement) {
                this.currentTime = this._audioElement.currentTime;
            }
        }, 100);
    }

    _clearUpdateInterval() {
        if (this._updateInterval) {
            clearInterval(this._updateInterval);
            this._updateInterval = null;
        }
    }

    _seekAudio(e) {
        if (!this._audioElement || !this.duration) return;

        const container = e.currentTarget;
        const rect = container.getBoundingClientRect();
        const clickPositionRatio = (e.clientX - rect.left) / rect.width;
        const newTime = clickPositionRatio * this.duration;

        this._audioElement.currentTime = newTime;
        this.currentTime = newTime;
    }

    _skipBackward() {
        if (!this._audioElement) return;
        this._audioElement.currentTime = Math.max(0, this._audioElement.currentTime - 10);
        this.currentTime = this._audioElement.currentTime;
    }

    _skipForward() {
        if (!this._audioElement) return;
        this._audioElement.currentTime = Math.min(this.duration, this._audioElement.currentTime + 10);
        this.currentTime = this._audioElement.currentTime;
    }

    _formatTime(timeInSeconds) {
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    _downloadAudio() {
        if (!this.generatedMusic || !this.generatedMusic.audioUrl) return;

        // In a real implementation, this would create a download link
        // For the demo, we'll just log the action
        console.log('Downloading audio:', this.generatedMusic.audioUrl);
        alert('Download started! (Demo mode - no actual file will be downloaded)');
    }

    _shareAudio() {
        if (!this.generatedMusic) return;

        // In a real implementation, this would open a share dialog
        // For the demo, we'll just log the action
        console.log('Sharing audio with parameters:', this.generatedMusic.params);
        alert('Share dialog would open here! (Demo mode)');
    }

    _saveToLibrary() {
        if (!this.generatedMusic) return;

        // In a real implementation, this would save to a library database
        // For the demo, we'll just log the action
        console.log('Saving to library:', this.generatedMusic);
        alert('Track saved to library! (Demo mode - not actually saved)');
    }
}

customElements.define('sonauto-output-display', SonautoOutputDisplay);