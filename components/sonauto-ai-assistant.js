import { LitElement, html, css } from 'lit';

class SonautoAiAssistant extends LitElement {
  static properties = {
    isTyping: { type: Boolean },
    userPrompt: { type: String },
    assistantResponse: { type: String },
    isLoading: { type: Boolean },
    suggestions: { type: Array },
    conversationHistory: { type: Array },
    isListening: { type: Boolean },
    hasSound: { type: Boolean }
  };

  constructor() {
    super();
    this.isTyping = false;
    this.userPrompt = '';
    this.assistantResponse = '';
    this.isLoading = false;
    this.conversationHistory = [];
    this.isListening = false;
    this.hasSound = 'speechRecognition' in window || 'webkitSpeechRecognition' in window;
    this.suggestions = [
      'Create a happy pop song',
      'Generate an epic orchestral track',
      'Make a lo-fi beat for studying',
      'I need a cinematic soundtrack',
      'Create an EDM dance track'
    ];

    // Initialize conversation with a greeting
    this._initializeConversation();
  }

  async _initializeConversation() {
    const initialMessage = {
      role: "assistant",
      content: "Hello! I'm your music generation assistant. Describe the type of music you want to create, and I'll help set the parameters."
    };
    this.conversationHistory = [initialMessage];
    this.assistantResponse = initialMessage.content;
  }

  static styles = css`
    :host {
      display: block;
    }

    .assistant-container {
      background-color: var(--surface-color);
      border-radius: var(--border-radius);
      padding: 1.5rem;
      box-shadow: var(--shadow);
      height: 100%;
    }

    .assistant-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .assistant-icon {
      width: 28px;
      height: 28px;
      background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
    }

    .assistant-title {
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--primary-color);
      margin: 0;
    }

    .chat-container {
      display: flex;
      flex-direction: column;
      height: calc(100% - 150px);
      min-height: 250px;
    }

    .messages {
      flex: 1;
      overflow-y: auto;
      margin-bottom: 1rem;
      padding: 0.5rem;
      background-color: #f7f7f9;
      border-radius: var(--border-radius);
    }

    .message {
      padding: 0.75rem;
      margin-bottom: 0.75rem;
      border-radius: var(--border-radius);
      max-width: 90%;
      animation: fadeIn 0.3s ease;
    }

    .message-assistant {
      background-color: #e9e4fd;
      color: #333;
      align-self: flex-start;
    }

    .message-user {
      background-color: var(--primary-color);
      color: white;
      align-self: flex-end;
      margin-left: auto;
    }

    .input-container {
      position: relative;
      display: flex;
      align-items: flex-end;
      gap: 8px;
    }

    .prompt-input {
      flex: 1;
      padding-right: 40px;
      resize: none;
      font-family: inherit;
    }

    .send-button {
      position: absolute;
      right: 8px;
      bottom: 8px;
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition);
    }

    .voice-button {
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition);
      flex-shrink: 0;
      padding: 0;
      margin-bottom: 6px;
    }

    .voice-button:disabled {
      background: #ccc;
    }

    .voice-button svg {
      width: 24px;
      height: 24px;
      fill: white;
    }

    .send-button:hover, .voice-button:hover {
      background: var(--primary-light);
      transform: translateY(-2px);
    }

    .send-button:disabled, .voice-button:disabled {
      background: #ccc;
      cursor: not-allowed;
      transform: none;
    }

    .suggestions {
      margin-top: 1rem;
    }

    .suggestion-title {
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 0.5rem;
      color: #555;
    }

    .suggestion-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .suggestion-chip {
      padding: 0.5rem 0.75rem;
      background-color: #f0f0f0;
      border-radius: var(--border-radius);
      font-size: 0.9rem;
      cursor: pointer;
      transition: var(--transition);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .suggestion-chip:hover {
      background-color: #e0e0e0;
    }

    .loading-dots {
      display: inline-block;
    }

    .loading-dots::after {
      content: '.';
      animation: dots 1.5s steps(5, end) infinite;
    }

    @keyframes dots {
      0%, 20% { content: '.'; }
      40% { content: '..'; }
      60% { content: '...'; }
      80%, 100% { content: ''; }
    }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); }
    }

    .listening {
      animation: pulse 1.5s infinite;
    }
  };

  render() {
    return html`
      <div class="assistant-container">
        <div class="assistant-header">
          <div class="assistant-icon">AI</div>
          <h3 class="assistant-title">Music Generation Assistant</h3>
        </div>

        <div class="chat-container">
          <div class="messages">
            ${this._renderMessages()}

            ${this.isLoading ? html`
              <div class="message message-assistant">
                <span class="loading-dots">Thinking</span>
              </div>
            ` : ''}
          </div>

          <div class="input-container">
            <textarea 
              class="prompt-input" 
              rows="2"
              .value=${this.userPrompt}
              @input=${this._handlePromptInput}
              @keydown=${this._handleKeyDown}
              placeholder="Describe the music you want to create..."
            ></textarea>
            <button 
              class="send-button" 
              @click=${this._handleSendPrompt}
              ?disabled=${!this.userPrompt.trim() || this.isLoading}
            >
              →
            </button>

            ${this.hasSound ? html`
              <button 
                class="voice-button ${this.isListening ? 'listening' : ''}"
                @click=${this._toggleVoiceInput}
                ?disabled=${this.isLoading}
              >
                ${this.isListening ? html`
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11H7v-2h10v2z"/>
                  </svg>
                ` : html`
                  <svg viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/>
                  </svg>
                `}
              </button>
            ` : ''}
          </div>
        </div>

        <div class="suggestions">
          <div class="suggestion-title">Try these examples:</div>
          <div class="suggestion-chips">
            ${this.suggestions.map(suggestion => html`
              <div class="suggestion-chip" @click=${() => this._useExample(suggestion)}>
                ${suggestion}
              </div>
            `)}
          </div>
        </div>
      </div>
    `;
  }

  _renderMessages() {
    return this.conversationHistory.map(message => {
      const isUser = message.role === 'user';
      return html`
        <div class="message ${isUser ? 'message-user' : 'message-assistant'}">
          ${message.content}
        </div>
      `;
    });
  }

  _handlePromptInput(e) {
    this.userPrompt = e.target.value;
  }

  _handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this._handleSendPrompt();
    }
  }

  _useExample(suggestion) {
    this.userPrompt = suggestion;
    this._handleSendPrompt();
  }

  async _handleSendPrompt() {
    if (!this.userPrompt.trim() || this.isLoading) return;

    const userMessage = {
      role: 'user',
      content: this.userPrompt
    };

    this.conversationHistory = [...this.conversationHistory, userMessage];
    const promptText = this.userPrompt;
    this.userPrompt = '';
    this.isLoading = true;

    try {
      // Use the AI inference ability to process the user prompt
      await this._processWithAI(promptText);
    } catch (error) {
      console.error('Error processing prompt:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.'
      };
      this.conversationHistory = [...this.conversationHistory, errorMessage];
      this.assistantResponse = errorMessage.content;
    } finally {
      this.isLoading = false;
      this._scrollToBottom();
    }
  }

  async _processWithAI(prompt) {
    try {
      // Create a system message that instructs the AI about its role
      const systemMessage = {
        role: "system",
        content: `You are a music generation assistant for the Sonauto AI platform. 
        Your job is to help users create music by suggesting parameters based on their descriptions.
        Extract music generation parameters from user inputs, and respond in a helpful, conversational way.
        When you identify parameters, also output a single JSON object at the end of your message with the following structure:
        {"genre": string, "mood": string, "tempo": number, "instruments": string[], "description": string, "key": string, "scale": string, "duration": number, "structure": string}
        Only include fields that you can confidently extract from the user's input. Do not make up values if they aren't specified.
        Valid genres: pop, rock, hip-hop, electronic, jazz, classical, ambient, cinematic, lo-fi, folk.
        Valid moods: happy, sad, energetic, calm, dark, inspirational, romantic, mysterious, epic.
        Valid instruments: piano, guitar, bass, drums, synth, strings, brass, woodwinds, choir, percussion.
        Valid keys: C, C#, D, D#, E, F, F#, G, G#, A, A#, B.
        Valid scales: major, minor, harmonicMinor, melodicMinor, dorian, phrygian, lydian, mixolydian, locrian.
        `
      };

      // Get only the last few messages to avoid reaching token limits
      const recentHistory = this.conversationHistory.slice(-5);

      // Call the AI inference API
      const completion = await websim.chat.completions.create({
        messages: [
          systemMessage,
          ...recentHistory
        ]
      });

      // Extract the AI's response and potential JSON data
      const response = completion.content;
      const assistantMessage = {
        role: 'assistant',
        content: response
      };

      // Add to conversation history
      this.conversationHistory = [...this.conversationHistory, assistantMessage];
      this.assistantResponse = response;

      // Try to extract JSON parameters from the response
      this._extractAndSendParameters(response);

      // Optional: Use text-to-speech to speak the response
      this._speakResponse(response.replace(/```json[\s\S]*```/g, '').replace(/\{[\s\S]*\}/g, ''));
    } catch (error) {
      console.error('AI processing error:', error);
      throw error;
    }
  }

  _extractAndSendParameters(response) {
    try {
      // Look for JSON in the response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const jsonStr = jsonMatch[0];
        const params = JSON.parse(jsonStr);

        // Send the extracted parameters to the generator component
        this.dispatchEvent(new CustomEvent('assistant-input', {
          detail: { inputData: params }
        }));
      }
    } catch (e) {
      console.warn('Could not extract parameters JSON:', e);
    }
  }

  async _speakResponse(text) {
    // Only the first sentence for brevity
    const firstSentence = text.split(/\.\s|\!\s|\?\s/)[0] + '.';

    try {
      const result = await websim.textToSpeech({
        text: firstSentence.substring(0, 200), // Limit to first 200 chars
        voice: "en-female"
      });

      const audio = new Audio(result.url);
      audio.play();
    } catch (error) {
      console.warn('Text-to-speech failed:', error);
    }
  }

  _toggleVoiceInput() {
    if (this.isListening) {
      this._stopListening();
    } else {
      this._startListening();
    }
  }

  _startListening() {
    if (!this.hasSound) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;

    this.recognition.onstart = () => {
      this.isListening = true;
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (this.userPrompt.trim()) {
        // Small delay to make sure we got the final result
        setTimeout(() => this._handleSendPrompt(), 250);
      }
    };

    this.recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          this.userPrompt = event.results[i][0].transcript;
        }
      }
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      this.isListening = false;
    };

    this.recognition.start();
  }

  _stopListening() {
    if (this.recognition) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  _scrollToBottom() {
    requestAnimationFrame(() => {
      const messagesContainer = this.shadowRoot.querySelector('.messages');
      if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }
    });
  }
}

customElements.define('sonauto-ai-assistant', SonautoAiAssistant);