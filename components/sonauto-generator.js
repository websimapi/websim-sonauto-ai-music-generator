import { LitElement, html, css } from 'lit';

class SonautoGenerator extends LitElement {
  static properties = {
    apiKey: { type: String },
    apiEndpoint: { type: String },
    apiMethod: { type: String },
    isLoading: { type: Boolean },
    genre: { type: String },
    mood: { type: String },
    tempo: { type: Number },
    duration: { type: Number },
    description: { type: String },
    instruments: { type: Array },
    reference: { type: String },
    advanced: { type: Boolean },
    structure: { type: String },
    key: { type: String },
    scale: { type: String },
    demoMode: { type: Boolean }
  };

  constructor() {
    super();
    this.apiKey = '';
    this.apiEndpoint = '';
    this.apiMethod = 'direct';
    this.isLoading = false;
    this.genre = 'pop';
    this.mood = 'happy';
    this.tempo = 120;
    this.duration = 30;
    this.description = '';
    this.instruments = [];
    this.reference = '';
    this.advanced = false;
    this.structure = 'intro-verse-chorus-verse-chorus-outro';
    this.key = 'C';
    this.scale = 'major';
    this.demoMode = false;
  }

  static styles = css`
    :host {
      display: block;
    }

    .generator-form {
      background-color: var(--surface-color);
      border-radius: var(--border-radius);
      padding: 2rem;
      box-shadow: var(--shadow);
    }

    .form-title {
      margin-top: 0;
      color: var(--primary-color);
      margin-bottom: 1.5rem;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .form-full {
      grid-column: 1 / -1;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .advanced-toggle {
      margin: 1.5rem 0;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .advanced-toggle input {
      margin-right: 10px;
      width: auto;
    }

    .button-row {
      display: flex;
      justify-content: flex-end;
      margin-top: 1.5rem;
    }

    .tag-selector {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }

    .tag {
      padding: 0.5rem 1rem;
      background-color: #f0f0f0;
      border-radius: var(--border-radius);
      cursor: pointer;
      transition: var(--transition);
    }

    .tag.selected {
      background-color: var(--primary-color);
      color: white;
    }

    .loading {
      display: inline-block;
      width: 20px;
      height: 20px;
      margin-left: 10px;
      border: 3px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s ease-in-out infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  render() {
    return html`
      <div class="generator-form">
        <h2 class="form-title">Generate Your Custom Track</h2>
        
        <div class="form-grid">
          <div class="form-group">
            <label for="genre">Genre</label>
            <select id="genre" .value=${this.genre} @change=${this._handleGenreChange}>
              <option value="pop">Pop</option>
              <option value="rock">Rock</option>
              <option value="hip-hop">Hip Hop</option>
              <option value="electronic">Electronic</option>
              <option value="jazz">Jazz</option>
              <option value="classical">Classical</option>
              <option value="ambient">Ambient</option>
              <option value="cinematic">Cinematic</option>
              <option value="lo-fi">Lo-Fi</option>
              <option value="folk">Folk</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="mood">Mood</label>
            <select id="mood" .value=${this.mood} @change=${this._handleMoodChange}>
              <option value="happy">Happy</option>
              <option value="sad">Sad</option>
              <option value="energetic">Energetic</option>
              <option value="calm">Calm</option>
              <option value="dark">Dark</option>
              <option value="inspirational">Inspirational</option>
              <option value="romantic">Romantic</option>
              <option value="mysterious">Mysterious</option>
              <option value="epic">Epic</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="tempo">Tempo (BPM)</label>
            <input type="range" id="tempo" min="60" max="200" .value=${this.tempo}
              @input=${this._handleTempoChange}>
            <span>${this.tempo} BPM</span>
          </div>
          
          <div class="form-group">
            <label for="duration">Duration (seconds)</label>
            <input type="range" id="duration" min="10" max="180" .value=${this.duration}
              @input=${this._handleDurationChange}>
            <span>${this.duration} seconds</span>
          </div>
          
          <div class="form-group form-full">
            <label for="description">Description (optional)</label>
            <textarea id="description" rows="3" .value=${this.description}
              @input=${this._handleDescriptionChange}
              placeholder="Describe the track you want to create..."></textarea>
          </div>
          
          <div class="form-group form-full">
            <label>Instruments</label>
            <div class="tag-selector">
              ${this._renderInstrumentTags()}
            </div>
          </div>
          
          <div class="form-group form-full">
            <label for="reference">Reference Track URL (optional)</label>
            <input type="text" id="reference" .value=${this.reference}
              @input=${this._handleReferenceChange}
              placeholder="https://example.com/track.mp3">
          </div>
        </div>
        
        <label class="advanced-toggle">
          <input type="checkbox" ?checked=${this.advanced} @change=${this._toggleAdvanced}>
          Show Advanced Options
        </label>
        
        ${this.advanced ? html`
          <div class="form-grid">
            <div class="form-group">
              <label for="key">Key</label>
              <select id="key" .value=${this.key} @change=${this._handleKeyChange}>
                <option value="C">C</option>
                <option value="C#">C#</option>
                <option value="D">D</option>
                <option value="D#">D#</option>
                <option value="E">E</option>
                <option value="F">F</option>
                <option value="F#">F#</option>
                <option value="G">G</option>
                <option value="G#">G#</option>
                <option value="A">A</option>
                <option value="A#">A#</option>
                <option value="B">B</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="scale">Scale</label>
              <select id="scale" .value=${this.scale} @change=${this._handleScaleChange}>
                <option value="major">Major</option>
                <option value="minor">Minor</option>
                <option value="harmonicMinor">Harmonic Minor</option>
                <option value="melodicMinor">Melodic Minor</option>
                <option value="dorian">Dorian</option>
                <option value="phrygian">Phrygian</option>
                <option value="lydian">Lydian</option>
                <option value="mixolydian">Mixolydian</option>
                <option value="locrian">Locrian</option>
              </select>
            </div>
            
            <div class="form-group form-full">
              <label for="structure">Song Structure</label>
              <input type="text" id="structure" .value=${this.structure}
                @input=${this._handleStructureChange}>
            </div>
          </div>
        ` : ''}
        
        <div class="button-row">
          <button 
            @click=${this._handleGenerate}
            ?disabled=${this.isLoading || (!this.apiKey && !this.demoMode)}
          >
            ${this.isLoading ? html`
              Generating
              <span class="loading"></span>
            ` : 'Generate Track'}
          </button>
        </div>
        
        ${!this.apiKey && !this.demoMode ? html`
          <p class="error-message">
            Please set your API key in the Settings tab before generating.
          </p>
        ` : ''}
        
        ${this.demoMode ? html`
          <p class="note" style="margin-top: 0.75rem; text-align: center;">
            Demo Mode: Generates simulated responses
          </p>
        ` : ''}
      </div>
    `;
  }

  _renderInstrumentTags() {
    const instruments = [
      'piano', 'guitar', 'bass', 'drums', 'synth', 'strings', 
      'brass', 'woodwinds', 'choir', 'percussion'
    ];
    
    return instruments.map(instrument => html`
      <div 
        class="tag ${this.instruments.includes(instrument) ? 'selected' : ''}"
        @click=${() => this._toggleInstrument(instrument)}
      >
        ${instrument}
      </div>
    `);
  }

  _handleGenreChange(e) {
    this.genre = e.target.value;
  }

  _handleMoodChange(e) {
    this.mood = e.target.value;
  }

  _handleTempoChange(e) {
    this.tempo = parseInt(e.target.value);
  }

  _handleDurationChange(e) {
    this.duration = parseInt(e.target.value);
  }

  _handleDescriptionChange(e) {
    this.description = e.target.value;
  }

  _handleReferenceChange(e) {
    this.reference = e.target.value;
  }

  _handleKeyChange(e) {
    this.key = e.target.value;
  }

  _handleScaleChange(e) {
    this.scale = e.target.value;
  }

  _handleStructureChange(e) {
    this.structure = e.target.value;
  }

  _toggleInstrument(instrument) {
    if (this.instruments.includes(instrument)) {
      this.instruments = this.instruments.filter(i => i !== instrument);
    } else {
      this.instruments = [...this.instruments, instrument];
    }
    this.requestUpdate();
  }

  _toggleAdvanced(e) {
    this.advanced = e.target.checked;
  }

  _handleGenerate() {
    // Build generation parameters
    const params = {
      genre: this.genre,
      mood: this.mood,
      tempo: this.tempo,
      duration: this.duration,
      instruments: this.instruments
    };
    
    if (this.description) {
      params.description = this.description;
    }
    
    if (this.reference) {
      params.reference = this.reference;
    }
    
    if (this.advanced) {
      params.key = this.key;
      params.scale = this.scale;
      params.structure = this.structure;
    }
    
    // Dispatch the event to parent component for handling
    this.dispatchEvent(new CustomEvent('generate', {
      detail: params
    }));
  }

  // Method to receive input data from AI assistant
  updateFromAssistant(inputData) {
    if (inputData.genre) this.genre = inputData.genre;
    if (inputData.mood) this.mood = inputData.mood;
    if (inputData.tempo) this.tempo = inputData.tempo;
    if (inputData.duration) this.duration = inputData.duration;
    if (inputData.description) this.description = inputData.description;
    if (inputData.instruments) this.instruments = inputData.instruments;
    if (inputData.key) this.key = inputData.key;
    if (inputData.scale) this.scale = inputData.scale;
    if (inputData.structure) this.structure = inputData.structure;
    if (inputData.advanced !== undefined) this.advanced = inputData.advanced;
    
    this.requestUpdate();
  }
}

customElements.define('sonauto-generator', SonautoGenerator);