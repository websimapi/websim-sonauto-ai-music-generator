import { LitElement, html, css } from 'lit';

class SonautoApiSettings extends LitElement {
    static properties = {
        apiKey: { type: String },
        model: { type: String },
        showApiKey: { type: Boolean }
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

        .form-group {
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
            padding: 10px;
            border: 1px solid #e0e0e0;
            border-radius: 4px;
            font-size: 16px;
            background-color: #f9f9f9;
        }

        .api-key-container {
            position: relative;
            display: flex;
        }

        .toggle-visibility {
            position: absolute;
            top: 10px;
            right: 10px;
            background: none;
            border: none;
            cursor: pointer;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
        }

        button {
            background-color: var(--primary-color, #6200ea);
            color: white;
            border: none;
            border-radius: 4px;
            padding: 10px 16px;
            font-size: 16px;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        button:hover {
            background-color: #5000d3;
        }

        .info {
            margin-top: 16px;
            padding: 12px;
            background-color: #e3f2fd;
            border-radius: 4px;
            color: #0277bd;
            font-size: 14px;
        }
    `;

    constructor() {
        super();
        this.apiKey = localStorage.getItem('sonauto-api-key') || '';
        this.model = localStorage.getItem('sonauto-model') || 'gpt-4';
        this.showApiKey = false;
    }

    render() {
        return html`
            <h2>API Settings</h2>
            
            <div class="form-group">
                <label for="api-key">OpenAI API Key</label>
                <div class="api-key-container">
                    <input 
                        type="${this.showApiKey ? 'text' : 'password'}"
                        id="api-key"
                        .value="${this.apiKey}"
                        @input="${this._handleApiKeyInput}"
                        placeholder="Enter your OpenAI API key"
                    >
                    <button 
                        class="toggle-visibility"
                        @click="${this._toggleApiKeyVisibility}"
                    >
                        ${this.showApiKey ? '🙈' : '👁️'}
                    </button>
                </div>
            </div>
            
            <div class="form-group">
                <label for="model">AI Model</label>
                <select 
                    id="model"
                    .value="${this.model}"
                    @change="${this._handleModelChange}"
                >
                    <option value="gpt-4">GPT-4</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                    <option value="claude-3-opus">Claude 3 Opus</option>
                    <option value="claude-3-sonnet">Claude 3 Sonnet</option>
                </select>
            </div>
            
            <button @click="${this._saveSettings}">Save Settings</button>
            
            <div class="info">
                Your API key is stored locally in your browser and never sent to our servers.
                It is only used to make direct API calls to the selected AI provider.
            </div>
        `;
    }

    _handleApiKeyInput(e) {
        this.apiKey = e.target.value;
    }

    _handleModelChange(e) {
        this.model = e.target.value;
    }

    _toggleApiKeyVisibility() {
        this.showApiKey = !this.showApiKey;
    }

    _saveSettings() {
        localStorage.setItem('sonauto-api-key', this.apiKey);
        localStorage.setItem('sonauto-model', this.model);
        
        // Notify the app that settings have been updated
        this.dispatchEvent(new CustomEvent('settings-updated', {
            detail: { apiKey: this.apiKey, model: this.model },
            bubbles: true,
            composed: true
        }));
        
        // Show a toast or notification (could be implemented in a parent component)
        console.log('Settings saved successfully!');
    }
}

customElements.define('sonauto-api-settings', SonautoApiSettings);