import { LitElement, html, css } from 'lit';

class SonautoApiSettings extends LitElement {
  static properties = {
    apiKey: { type: String },
    apiEndpoint: { type: String },
    apiMethod: { type: String },
    showApiKey: { type: Boolean },
    isSuccess: { type: Boolean },
    errorMessage: { type: String }
  };

  constructor() {
    super();
    this.apiKey = '';
    this.apiEndpoint = 'https://api.sonauto.ai/v1/generate';
    this.apiMethod = 'direct';
    this.showApiKey = false;
    this.isSuccess = false;
    this.errorMessage = '';
  }

  static styles = css`
    :host {
      display: block;
    }

    .settings-card {
      background-color: var(--surface-color);
      border-radius: var(--border-radius);
      padding: 2rem;
      box-shadow: var(--shadow);
      max-width: 800px;
      margin: 0 auto;
    }

    .form-title {
      margin-top: 0;
      color: var(--primary-color);
      margin-bottom: 1.5rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .api-key-field {
      display: flex;
      align-items: center;
    }

    .api-key-field input {
      flex: 1;
    }

    .toggle-visibility {
      background: none;
      border: none;
      color: var(--primary-color);
      cursor: pointer;
      padding: 0.5rem;
      margin-left: 0.5rem;
    }

    .api-method-options {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 1rem;
    }

    .api-method-option {
      display: flex;
      align-items: flex-start;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    .api-method-option:hover {
      border-color: var(--primary-color);
    }

    .api-method-option.selected {
      border-color: var(--primary-color);
      background-color: rgba(98, 0, 234, 0.05);
    }

    .method-radio {
      margin-right: 1rem;
      margin-top: 0.25rem;
    }

    .method-content {
      flex: 1;
    }

    .method-title {
      font-weight: 600;
      margin-top: 0;
      margin-bottom: 0.5rem;
    }

    .method-description {
      margin: 0;
      color: #555;
      font-size: 0.9rem;
    }

    .button-row {
      display: flex;
      justify-content: flex-end;
      margin-top: 1.5rem;
    }

    .success-message {
      color: var(--success-color);
      margin-top: 1rem;
      padding: 0.5rem;
      border-radius: var(--border-radius);
      background-color: rgba(0, 200, 83, 0.1);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .error-message {
      color: var(--error-color);
      margin-top: 1rem;
      padding: 0.5rem;
      border-radius: var(--border-radius);
      background-color: rgba(207, 102, 121, 0.1);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .note {
      font-size: 0.9rem;
      color: #666;
      margin-top: 0.5rem;
    }

    @media (max-width: 768px) {
      .api-method-options {
        gap: 0.5rem;
      }

      .api-method-option {
        padding: 0.75rem;
      }
    }
  };

  render() {
    return html`
      <div class="settings-card">
        <h2 class="form-title">API Settings</h2>
        
        <div class="form-group">
          <label for="api-key">Sonauto API Key</label>
          <div class="api-key-field">
            <input 
              type=${this.showApiKey ? 'text' : 'password'} 
              id="api-key" 
              .value=${this.apiKey}
              @input=${this._handleApiKeyChange}
              placeholder="Enter your Sonauto API key"
            >
            <button 
              class="toggle-visibility" 
              @click=${this._toggleApiKeyVisibility}
              title="${this.showApiKey ? 'Hide API key' : 'Show API key'}"
            >
              ${this.showApiKey ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          <p class="note">Don't have an API key? Sign up at <a href="https://sonauto.ai" target="_blank">sonauto.ai</a></p>
        </div>
        
        <div class="form-group">
          <label for="api-endpoint">API Endpoint</label>
          <input 
            type="text" 
            id="api-endpoint" 
            .value=${this.apiEndpoint}
            @input=${this._handleEndpointChange}
          >
        </div>
        
        <div class="form-group">
          <label>API Integration Method</label>
          <div class="api-method-options">
            <div class="api-method-option ${this.apiMethod === 'direct' ? 'selected' : ''}">
              <input 
                type="radio" 
                id="method-direct" 
                name="api-method" 
                value="direct"
                ?checked=${this.apiMethod === 'direct'}
                @change=${this._handleMethodChange}
                class="method-radio"
              >
              <div class="method-content">
                <h4 class="method-title">Direct API Call (with CORS Proxies)</h4>
                <p class="method-description">
                  Send requests directly from the browser to Sonauto API. If CORS errors occur, the system will automatically try alternative proxy methods.
                </p>
              </div>
            </div>
            
            <div class="api-method-option ${this.apiMethod === 'websocket' ? 'selected' : ''}">
              <input 
                type="radio" 
                id="method-websocket" 
                name="api-method" 
                value="websocket"
                ?checked=${this.apiMethod === 'websocket'}
                @change=${this._handleMethodChange}
                class="method-radio"
              >
              <div class="method-content">
                <h4 class="method-title">Local Server Bridge (WebSocket)</h4>
                <p class="method-description">
                  Use a local Node.js or Python server as a bridge to make API calls. This avoids CORS issues but requires running a local server.
                </p>
              </div>
            </div>
            
            <div class="api-method-option ${this.apiMethod === 'curl' ? 'selected' : ''}">
              <input 
                type="radio" 
                id="method-curl" 
                name="api-method" 
                value="curl"
                ?checked=${this.apiMethod === 'curl'}
                @change=${this._handleMethodChange}
                class="method-radio"
              >
              <div class="method-content">
                <h4 class="method-title">Generate cURL Command</h4>
                <p class="method-description">
                  Generate a cURL command that you can manually run in your terminal to make API requests without browser limitations.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="button-row">
          <button @click=${this._saveSettings}>Save Settings</button>
        </div>
        
        ${this.isSuccess ? html`
          <div class="success-message">
            <span>✓</span> Settings saved successfully!
          </div>
        ` : ''}
        
        ${this.errorMessage ? html`
          <div class="error-message">
            <span>✕</span> ${this.errorMessage}
          </div>
        ` : ''}
      </div>
    `;
  }

  _handleApiKeyChange(e) {
    this.apiKey = e.target.value;
    this.isSuccess = false;
  }

  _handleEndpointChange(e) {
    this.apiEndpoint = e.target.value;
    this.isSuccess = false;
  }

  _handleMethodChange(e) {
    this.apiMethod = e.target.value;
    this.isSuccess = false;
  }

  _toggleApiKeyVisibility() {
    this.showApiKey = !this.showApiKey;
  }

  _validateSettings() {
    if (!this.apiKey) {
      this.errorMessage = 'API key is required';
      return false;
    }
    
    if (!this.apiEndpoint) {
      this.errorMessage = 'API endpoint is required';
      return false;
    }
    
    if (!this.apiEndpoint.startsWith('http')) {
      this.errorMessage = 'API endpoint must be a valid URL';
      return false;
    }
    
    this.errorMessage = '';
    return true;
  }

  _saveSettings() {
    if (this._validateSettings()) {
      this.dispatchEvent(new CustomEvent('settings-updated', {
        detail: {
          apiKey: this.apiKey,
          apiEndpoint: this.apiEndpoint,
          apiMethod: this.apiMethod
        }
      }));
      
      this.isSuccess = true;
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        this.isSuccess = false;
      }, 3000);
    }
  }
}

customElements.define('sonauto-api-settings', SonautoApiSettings);