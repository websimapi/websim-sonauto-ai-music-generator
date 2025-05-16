import { LitElement, html, css } from 'lit';
import './sonauto-header.js';
import './sonauto-footer.js';
import './sonauto-generator.js';
import './sonauto-api-settings.js';
import './sonauto-output-display.js';
import './sonauto-ai-assistant.js';
import './sonauto-tabs.js';
import { getSampleTrack } from '../assets/demo-data.js';

class SonautoApp extends LitElement {
  static properties = {
    activeTab: { type: String },
    apiKey: { type: String },
    apiEndpoint: { type: String },
    generatedTrack: { type: Object },
    isLoading: { type: Boolean },
    apiMethod: { type: String },
    error: { type: String },
    demoMode: { type: Boolean },
    showDemoNotice: { type: Boolean }
  };

  constructor() {
    super();
    this.activeTab = 'generate';
    this.apiKey = localStorage.getItem('sonauto-api-key') || '';
    this.apiEndpoint = localStorage.getItem('sonauto-api-endpoint') || 'https://api.sonauto.ai/v1/generate';
    this.generatedTrack = null;
    this.isLoading = false;
    this.apiMethod = localStorage.getItem('sonauto-api-method') || 'direct';
    this.error = '';
    this.demoMode = !this.apiKey;
    this.showDemoNotice = !this.apiKey;

    // Auto-hide demo notice after 10 seconds
    if (this.showDemoNotice) {
      setTimeout(() => {
        this.showDemoNotice = false;
      }, 10000);
    }
  }

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    main {
      flex: 1;
      padding: 2rem 0;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      padding-left: 1rem;
      padding-right: 1rem;
    }

    .content-wrapper {
      display: flex;
      gap: 2rem;
      margin-top: 2rem;
    }

    .left-column {
      flex: 2;
    }

    .right-column {
      flex: 1;
    }

    .demo-notice {
      background-color: #fdf7e3;
      border-left: 4px solid #ffc107;
      padding: 1rem 1.5rem;
      margin-bottom: 1.5rem;
      border-radius: var(--border-radius);
      position: relative;
      animation: slideDown 0.5s ease;
    }

    .demo-notice h4 {
      margin-top: 0;
      color: #ff9800;
    }

    .demo-notice p {
      margin-bottom: 0;
    }

    .close-notice {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      background: none;
      border: none;
      font-size: 1.2rem;
      cursor: pointer;
      color: #999;
      padding: 0.25rem;
    }

    .close-notice:hover {
      color: #333;
      transform: none;
    }

    @keyframes slideDown {
      from { transform: translateY(-20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    @media (max-width: 1024px) {
      .content-wrapper {
        flex-direction: column;
      }
    }
  `;

  render() {
    return html`
      <sonauto-header></sonauto-header>

      <main>
        ${this.showDemoNotice ? this._renderDemoNotice() : ''}

        <sonauto-tabs 
          .activeTab=${this.activeTab}
          @tab-change=${this._handleTabChange}
        ></sonauto-tabs>

        ${this._renderActiveTab()}
      </main>

      <sonauto-footer></sonauto-footer>
    `;
  }

  _renderDemoNotice() {
    return html`
      <div class="demo-notice">
        <button class="close-notice" @click=${() => this.showDemoNotice = false}>×</button>
        <h4>Demo Mode Active</h4>
        <p>You're currently using Sonauto AI in demo mode. Generated tracks are simulated responses. To use with real AI-generated music, go to the Settings tab and enter your API key.</p>
      </div>
    `;
  }

  _renderActiveTab() {
    switch(this.activeTab) {
      case 'generate':
        return html`
          <div class="content-wrapper">
            <div class="left-column">
              <sonauto-generator
                .apiKey=${this.apiKey}
                .apiEndpoint=${this.apiEndpoint}
                .apiMethod=${this.apiMethod}
                .isLoading=${this.isLoading}
                .demoMode=${this.demoMode}
                @generate=${this._handleGenerate}
              ></sonauto-generator>
            </div>
            <div class="right-column">
              <sonauto-ai-assistant
                @assistant-input=${this._handleAssistantInput}
              ></sonauto-ai-assistant>
            </div>
          </div>
          ${this.generatedTrack ? html`
            <sonauto-output-display
              .track=${this.generatedTrack}
            ></sonauto-output-display>
          ` : ''}
          ${this.error ? html`<div class="error-message">${this.error}</div>` : ''}
        `;
      case 'settings':
        return html`
          <sonauto-api-settings
            .apiKey=${this.apiKey}
            .apiEndpoint=${this.apiEndpoint}
            .apiMethod=${this.apiMethod}
            @settings-updated=${this._handleSettingsUpdated}
          ></sonauto-api-settings>
        `;
      default:
        return html`<div>Unknown tab</div>`;
    }
  }

  async _handleGenerate(e) {
    try {
      this.isLoading = true;
      this.error = '';

      const params = e.detail;

      // Check if we're in demo mode
      if (this.demoMode) {
        await this._generateDemo(params);
        return;
      }

      // Implementation will depend on the selected API method
      switch(this.apiMethod) {
        case 'direct':
          await this._generateDirect(params);
          break;
        case 'websocket':
          await this._generateWebSocket(params);
          break;
        case 'curl':
          this._generateCurl(params);
          break;
      }
    } catch (error) {
      console.error('Error generating music:', error);
      this.error = `Error: ${error.message}`;
    } finally {
      this.isLoading = false;
    }
  }

  async _generateDemo(params) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Get sample track based on params
    this.generatedTrack = getSampleTrack(params);
  }

  async _generateDirect(params) {
    // First try direct API call
    try {
      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(params)
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      this.generatedTrack = await response.json();
    } catch (error) {
      // If direct call fails, try CORS proxy
      console.log('Direct API call failed, trying CORS proxy...');
      const corsProxies = [
        'https://corsproxy.io/?',
        'https://api.allorigins.win/raw?url=',
        'https://cors-anywhere.herokuapp.com/'
      ];

      for (const proxy of corsProxies) {
        try {
          const response = await fetch(`${proxy}${this.apiEndpoint}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify(params)
          });

          if (!response.ok) {
            continue;
          }

          this.generatedTrack = await response.json();
          return;
        } catch (proxyError) {
          console.error(`Proxy ${proxy} failed:`, proxyError);
          continue;
        }
      }

      throw new Error('All API request methods failed');
    }
  }

  async _generateWebSocket(params) {
    // WebSocket implementation for local Node.js/Python bridge
    return new Promise((resolve, reject) => {
      try {
        const ws = new WebSocket('ws://localhost:3000');

        ws.onopen = () => {
          ws.send(JSON.stringify({
            apiKey: this.apiKey,
            endpoint: this.apiEndpoint,
            params: params
          }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.error) {
              reject(new Error(data.error));
            } else {
              this.generatedTrack = data;
              resolve();
            }
            ws.close();
          } catch (e) {
            reject(e);
            ws.close();
          }
        };

        ws.onerror = (error) => {
          reject(new Error('WebSocket error: Local server may not be running'));
        };

        ws.onclose = () => {
          if (!this.generatedTrack) {
            reject(new Error('Connection closed without receiving data'));
          }
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  _generateCurl(params) {
    // Generate cURL command for users to run locally
    const curlCommand = `curl -X POST \
  ${this.apiEndpoint} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${this.apiKey}" \
  -d '${JSON.stringify(params, null, 2)}'`;

    this.generatedTrack = {
      type: 'curl',
      command: curlCommand,
      params: params
    };
  }

  _handleTabChange(e) {
    this.activeTab = e.detail.tab;
  }

  _handleSettingsUpdated(e) {
    const { apiKey, apiEndpoint, apiMethod } = e.detail;

    const hadNoKeyBefore = !this.apiKey;
    this.apiKey = apiKey;
    this.apiEndpoint = apiEndpoint;
    this.apiMethod = apiMethod;

    localStorage.setItem('sonauto-api-key', apiKey);
    localStorage.setItem('sonauto-api-endpoint', apiEndpoint);
    localStorage.setItem('sonauto-api-method', apiMethod);

    // Update demo mode based on API key
    this.demoMode = !apiKey;

    // Show demo notice if we just switched to demo mode
    if (!apiKey && !hadNoKeyBefore) {
      this.showDemoNotice = true;
      setTimeout(() => {
        this.showDemoNotice = false;
      }, 10000);
    }

    // If API key is now set, switch to generate tab
    if (apiKey && hadNoKeyBefore) {
      this.activeTab = 'generate';
    }
  }

  _handleAssistantInput(e) {
    // This method handles AI assistant suggestions
    const { inputData } = e.detail;
    // Dispatch event to the generator component
    const generatorEl = this.shadowRoot.querySelector('sonauto-generator');
    if (generatorEl) {
      generatorEl.updateFromAssistant(inputData);
    }
  }
}

customElements.define('sonauto-app', SonautoApp);