import { LitElement, html, css } from 'lit';

class SonautoGenerator extends LitElement {
    static properties = {
        generatingMusic: { type: Boolean },
        musicParams: { type: Object },
        expanded: { type: Object }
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

        h2 {
            margin-top: 0;
            margin-bottom: 16px;
            font-size: 20px;
            color: var(--text-primary, rgba(0, 0, 0, 0.87));
        }

        .section {
            margin-bottom: 16px;
            border: 1px solid #e0e0e0;
            border-radius: 4px;
            overflow: hidden;
        }

        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 16px;
            background-color: #f5f5f5;
            cursor: pointer;
        }

        .section-header h3 {
            margin: 0;
            font-size: 16px;
            color: var(--text-primary, rgba(0, 0, 0, 0.87));
        }

        .section-content {
            padding: 16px;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 16px;
        }

        .parameter-group {
            margin-bottom: 16px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: 500;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
        }

        input, select {
            width: 100%;
            padding: 8px;
            border: 1px solid #e0e0e0;
            border-radius: 4px;
            font-size: 14px;
        }

        input[type="range"] {
            width: 100%;
            margin-top: 8px;
        }

        .value-display {
            text-align: center;
            font-size: 14px;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            margin-top: 4px;
        }

        .checkbox-group {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        .checkbox-item {
            display: flex;
            align-items: center;
        }

        .checkbox-item input {
            width: auto;
            margin-right: 8px;
        }

        .button-container {
            display: flex;
            justify-content: center;
            margin-top: 20px;
        }

        button {
            background-color: var(--primary-color, #6200ea);
            color: white;
            border: none;
            border-radius: 4px;
            padding: 12px 24px;
            font-size: 16px;
            cursor: pointer;
            transition: background-color 0.3s, transform 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        button:hover {
            background-color: #5000d3;
            transform: translateY(-2px);
        }

        button:disabled {
            background-color: #cccccc;
            cursor: not-allowed;
            transform: none;
        }

        .spinner {
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top: 3px solid white;
            width: 20px;
            height: 20px;
            margin-right: 10px;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        @media (max-width: 600px) {
            .section-content {
                grid-template-columns: 1fr;
            }
        }
    `;

    constructor() {
        super();
        this.generatingMusic = false;
        this.musicParams = {
            genre: 'electronic',
            mood: 'energetic',
            tempo: 120,
            key: 'C',
            scale: 'major',
            duration: 30,
            instruments: ['synth', 'drums', 'bass']
        };
        this.expanded = {
            general: true,
            musical: true,
            instruments: false,
            advanced: false
        };
    }

    render() {
        return html`
            <h2>Music Generator</h2>
            
            <!-- General Settings Section -->
            <div class="section">
                <div class="section-header" @click="${() => this._toggleSection('general')}">
                    <h3>General Settings</h3>
                    <span>${this.expanded.general ? '\u25B2' : '\u25BC'}</span>
                </div>
                ${this.expanded.general ? html`
                    <div class="section-content">
                        <div class="parameter-group">
                            <label for="genre">Genre</label>
                            <select 
                                id="genre" 
                                .value="${this.musicParams.genre}"
                                @change="${(e) => this._updateParam('genre', e.target.value)}"
                            >
                                <option value="electronic">Electronic</option>
                                <option value="cinematic">Cinematic/Orchestral</option>
                                <option value="ambient">Ambient</option>
                                <option value="lofi">Lo-Fi</option>
                                <option value="rock">Rock</option>
                                <option value="jazz">Jazz</option>
                                <option value="classical">Classical</option>
                                <option value="pop">Pop</option>
                            </select>
                        </div>
                        
                        <div class="parameter-group">
                            <label for="mood">Mood</label>
                            <select 
                                id="mood" 
                                .value="${this.musicParams.mood}"
                                @change="${(e) => this._updateParam('mood', e.target.value)}"
                            >
                                <option value="energetic">Energetic</option>
                                <option value="happy">Happy</option>
                                <option value="sad">Sad</option>
                                <option value="calm">Calm</option>
                                <option value="epic">Epic</option>
                                <option value="mysterious">Mysterious</option>
                                <option value="romantic">Romantic</option>
                                <option value="tense">Tense</option>
                            </select>
                        </div>
                        
                        <div class="parameter-group">
                            <label for="duration">Duration (seconds)</label>
                            <input 
                                type="range" 
                                id="duration" 
                                min="10" 
                                max="60" 
                                step="5"
                                .value="${this.musicParams.duration}"
                                @input="${(e) => this._updateParam('duration', Number(e.target.value))}"
                            >
                            <div class="value-display">${this.musicParams.duration} seconds</div>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <!-- Musical Parameters Section -->
            <div class="section">
                <div class="section-header" @click="${() => this._toggleSection('musical')}">
                    <h3>Musical Parameters</h3>
                    <span>${this.expanded.musical ? '\u25B2' : '\u25BC'}</span>
                </div>
                ${this.expanded.musical ? html`
                    <div class="section-content">
                        <div class="parameter-group">
                            <label for="tempo">Tempo (BPM)</label>
                            <input 
                                type="range" 
                                id="tempo" 
                                min="60" 
                                max="180" 
                                step="1"
                                .value="${this.musicParams.tempo}"
                                @input="${(e) => this._updateParam('tempo', Number(e.target.value))}"
                            >
                            <div class="value-display">${this.musicParams.tempo} BPM</div>
                        </div>
                        
                        <div class="parameter-group">
                            <label for="key">Key</label>
                            <select 
                                id="key" 
                                .value="${this.musicParams.key}"
                                @change="${(e) => this._updateParam('key', e.target.value)}"
                            >
                                <option value="C">C</option>
                                <option value="C#">C# / Db</option>
                                <option value="D">D</option>
                                <option value="D#">D# / Eb</option>
                                <option value="E">E</option>
                                <option value="F">F</option>
                                <option value="F#">F# / Gb</option>
                                <option value="G">G</option>
                                <option value="G#">G# / Ab</option>
                                <option value="A">A</option>
                                <option value="A#">A# / Bb</option>
                                <option value="B">B</option>
                            </select>
                        </div>
                        
                        <div class="parameter-group">
                            <label for="scale">Scale</label>
                            <select 
                                id="scale" 
                                .value="${this.musicParams.scale}"
                                @change="${(e) => this._updateParam('scale', e.target.value)}"
                            >
                                <option value="major">Major</option>
                                <option value="minor">Minor</option>
                                <option value="dorian">Dorian</option>
                                <option value="phrygian">Phrygian</option>
                                <option value="lydian">Lydian</option>
                                <option value="mixolydian">Mixolydian</option>
                                <option value="locrian">Locrian</option>
                                <option value="pentatonic">Pentatonic</option>
                                <option value="blues">Blues</option>
                            </select>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <!-- Instruments Section -->
            <div class="section">
                <div class="section-header" @click="${() => this._toggleSection('instruments')}">
                    <h3>Instruments</h3>
                    <span>${this.expanded.instruments ? '\u25B2' : '\u25BC'}</span>
                </div>
                ${this.expanded.instruments ? html`
                    <div class="section-content">
                        <div class="parameter-group" style="grid-column: 1 / -1;">
                            <label>Select Instruments</label>
                            <div class="checkbox-group">
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="synth" 
                                        .checked="${this.musicParams.instruments.includes('synth')}"
                                        @change="${(e) => this._toggleInstrument('synth', e.target.checked)}"
                                    >
                                    <label for="synth">Synth</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="drums" 
                                        .checked="${this.musicParams.instruments.includes('drums')}"
                                        @change="${(e) => this._toggleInstrument('drums', e.target.checked)}"
                                    >
                                    <label for="drums">Drums</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="bass" 
                                        .checked="${this.musicParams.instruments.includes('bass')}"
                                        @change="${(e) => this._toggleInstrument('bass', e.target.checked)}"
                                    >
                                    <label for="bass">Bass</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="piano" 
                                        .checked="${this.musicParams.instruments.includes('piano')}"
                                        @change="${(e) => this._toggleInstrument('piano', e.target.checked)}"
                                    >
                                    <label for="piano">Piano</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="strings" 
                                        .checked="${this.musicParams.instruments.includes('strings')}"
                                        @change="${(e) => this._toggleInstrument('strings', e.target.checked)}"
                                    >
                                    <label for="strings">Strings</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="brass" 
                                        .checked="${this.musicParams.instruments.includes('brass')}"
                                        @change="${(e) => this._toggleInstrument('brass', e.target.checked)}"
                                    >
                                    <label for="brass">Brass</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="guitar" 
                                        .checked="${this.musicParams.instruments.includes('guitar')}"
                                        @change="${(e) => this._toggleInstrument('guitar', e.target.checked)}"
                                    >
                                    <label for="guitar">Guitar</label>
                                </div>
                                <div class="checkbox-item">
                                    <input 
                                        type="checkbox" 
                                        id="percussion" 
                                        .checked="${this.musicParams.instruments.includes('percussion')}"
                                        @change="${(e) => this._toggleInstrument('percussion', e.target.checked)}"
                                    >
                                    <label for="percussion">Percussion</label>
                                </div>
                            </div>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <!-- Advanced Settings Section -->
            <div class="section">
                <div class="section-header" @click="${() => this._toggleSection('advanced')}">
                    <h3>Advanced Settings</h3>
                    <span>${this.expanded.advanced ? '\u25B2' : '\u25BC'}</span>
                </div>
                ${this.expanded.advanced ? html`
                    <div class="section-content">
                        <div class="parameter-group">
                            <label for="variation">Variation</label>
                            <input 
                                type="range" 
                                id="variation" 
                                min="0" 
                                max="1" 
                                step="0.01"
                                value="0.7"
                            >
                            <div class="value-display">0.7</div>
                        </div>
                        
                        <div class="parameter-group">
                            <label for="complexity">Complexity</label>
                            <input 
                                type="range" 
                                id="complexity" 
                                min="0" 
                                max="1" 
                                step="0.01"
                                value="0.5"
                            >
                            <div class="value-display">0.5</div>
                        </div>
                        
                        <div class="parameter-group">
                            <label for="resolution">Quality</label>
                            <select id="resolution">
                                <option value="standard">Standard (44.1kHz)</option>
                                <option value="high">High (48kHz)</option>
                                <option value="ultra">Ultra (96kHz)</option>
                            </select>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <div class="button-container">
                <button 
                    @click="${this._generateMusic}"
                    ?disabled="${this.generatingMusic}"
                >
                    ${this.generatingMusic ? 
                        html`<div class="spinner"></div> Generating...` : 
                        'Generate Music'
                    }
                </button>
            </div>
        `;
    }

    _toggleSection(section) {
        this.expanded = {
            ...this.expanded,
            [section]: !this.expanded[section]
        };
    }

    _updateParam(param, value) {
        this.musicParams = {
            ...this.musicParams,
            [param]: value
        };
    }

    _toggleInstrument(instrument, checked) {
        if (checked) {
            // Add the instrument if it's not already included
            if (!this.musicParams.instruments.includes(instrument)) {
                this.musicParams = {
                    ...this.musicParams,
                    instruments: [...this.musicParams.instruments, instrument]
                };
            }
        } else {
            // Remove the instrument
            this.musicParams = {
                ...this.musicParams,
                instruments: this.musicParams.instruments.filter(i => i !== instrument)
            };
        }
    }

    _generateMusic() {
        this.generatingMusic = true;
        
        // Simulate music generation
        setTimeout(() => {
            this.generatingMusic = false;
            
            // Dispatch an event with the result
            this.dispatchEvent(new CustomEvent('music-generated', {
                detail: {
                    params: this.musicParams,
                    audioUrl: 'path/to/generated-music.mp3', // This would be the actual URL in a real implementation
                    timestamp: new Date().toISOString()
                },
                bubbles: true,
                composed: true
            }));
            
        }, 3000); // Simulate 3 seconds of generation time
    }
}

customElements.define('sonauto-generator', SonautoGenerator);