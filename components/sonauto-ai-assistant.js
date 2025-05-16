import { LitElement, html, css } from 'lit';

class SonautoAiAssistant extends LitElement {
    static properties = {
        messages: { type: Array },
        inputValue: { type: String },
        isLoading: { type: Boolean },
        isSpeaking: { type: Boolean },
        lastResponse: { type: Object },
        expanded: { type: Boolean }
    };

    static styles = css`
        :host {
            display: block;
            background-color: var(--surface-color, #ffffff);
            border-radius: var(--border-radius, 8px);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        .assistant-header {
            padding: 16px;
            background-color: var(--primary-color, #6200ea);
            color: white;
            border-radius: 8px 8px 0 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .assistant-title {
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: 500;
        }

        .collapse-button {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 18px;
        }

        .assistant-body {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        .messages-container {
            flex: 1;
            overflow-y: auto;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .message {
            display: flex;
            flex-direction: column;
            max-width: 85%;
        }

        .message.user {
            align-self: flex-end;
        }

        .message.assistant {
            align-self: flex-start;
        }

        .message-bubble {
            padding: 12px 16px;
            border-radius: 18px;
            position: relative;
            word-wrap: break-word;
        }

        .user .message-bubble {
            background-color: var(--primary-color, #6200ea);
            color: white;
            border-bottom-right-radius: 4px;
        }

        .assistant .message-bubble {
            background-color: #f0f0f0;
            color: var(--text-primary, rgba(0, 0, 0, 0.87));
            border-bottom-left-radius: 4px;
        }

        .message-time {
            font-size: 12px;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            margin-top: 4px;
            align-self: flex-end;
        }

        .assistant .message-time {
            align-self: flex-start;
        }

        .suggestions {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding: 0 16px 16px;
        }

        .suggestion-chip {
            background-color: #f0f0f0;
            border: none;
            border-radius: 16px;
            padding: 8px 16px;
            font-size: 14px;
            cursor: pointer;
            transition: background-color 0.3s;
            white-space: nowrap;
        }

        .suggestion-chip:hover {
            background-color: #e0e0e0;
        }

        .input-container {
            display: flex;
            padding: 16px;
            border-top: 1px solid #e0e0e0;
            background-color: #f9f9f9;
            border-radius: 0 0 8px 8px;
        }

        .input-field {
            flex: 1;
            border: 1px solid #e0e0e0;
            border-radius: 20px;
            padding: 8px 16px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.3s;
        }

        .input-field:focus {
            border-color: var(--primary-color, #6200ea);
        }

        .send-button, .voice-button {
            background-color: var(--primary-color, #6200ea);
            color: white;
            border: none;
            border-radius: 50%;
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            margin-left: 8px;
            transition: background-color 0.3s, transform 0.2s;
        }

        .send-button:hover, .voice-button:hover {
            background-color: #5000d3;
            transform: scale(1.05);
        }

        .voice-button.speaking {
            animation: pulse 1.5s infinite;
        }

        .loading-indicator {
            display: flex;
            padding: 8px 16px;
            align-self: flex-start;
            background-color: #f0f0f0;
            border-radius: 18px;
            border-bottom-left-radius: 4px;
            margin-bottom: 16px;
        }

        .loading-dot {
            width: 8px;
            height: 8px;
            background-color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            border-radius: 50%;
            margin: 0 4px;
            animation: bounce 1.5s infinite ease-in-out;
        }

        .loading-dot:nth-child(1) { animation-delay: 0s; }
        .loading-dot:nth-child(2) { animation-delay: 0.3s; }
        .loading-dot:nth-child(3) { animation-delay: 0.6s; }

        @keyframes bounce {
            0%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-8px); }
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }

        .parameters-list {
            background-color: #f0f0f0;
            border-radius: 8px;
            padding: 12px;
            margin-top: 8px;
        }

        .parameters-list h4 {
            margin: 0 0 8px 0;
            font-size: 14px;
        }

        .parameter-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 4px;
            font-size: 13px;
        }

        .parameter-apply {
            display: block;
            background-color: var(--primary-color, #6200ea);
            color: white;
            border: none;
            border-radius: 4px;
            padding: 6px 12px;
            font-size: 13px;
            margin-top: 8px;
            cursor: pointer;
        }

        .collapsed {
            flex: 0;
            height: 0;
            overflow: hidden;
            padding: 0;
            margin: 0;
            border: none;
        }
    `;

    constructor() {
        super();
        this.messages = [];
        this.inputValue = '';
        this.isLoading = false;
        this.isSpeaking = false;
        this.lastResponse = null;
        this.expanded = true;

        // Initial welcome message
        this.messages.push({
            role: 'assistant',
            content: 'Hello! I\'m your AI music assistant. I can help you create music by suggesting parameters or answering questions. What kind of music would you like to create today?',
            time: new Date().toLocaleTimeString()
        });
    }

    render() {
        return html`
            <div class="assistant-header">
                <div class="assistant-title">
                    <span>ud83eudd16</span> AI Assistant
                </div>
                <button class="collapse-button" @click="${this._toggleExpanded}">
                    ${this.expanded ? 'u25bc' : 'u25b2'}
                </button>
            </div>

            <div class="assistant-body ${!this.expanded ? 'collapsed' : ''}">
                <div class="messages-container">
                    ${this.messages.map(message => this._renderMessage(message)}

                    ${this.isLoading ? html`
                        <div class="loading-indicator">
                            <div class="loading-dot"></div>
                            <div class="loading-dot"></div>
                            <div class="loading-dot"></div>
                        </div>
                    ` : ''}
                </div>

                <div class="suggestions">
                    <button class="suggestion-chip" @click="${() => this._sendSuggestion('Create happy electronic music')}">
                        Happy electronic
                    </button>
                    <button class="suggestion-chip" @click="${() => this._sendSuggestion('Epic orchestral soundtrack')}">
                        Epic orchestral
                    </button>
                    <button class="suggestion-chip" @click="${() => this._sendSuggestion('Relaxing lo-fi beats')}">
                        Lo-fi beats
                    </button>
                    <button class="suggestion-chip" @click="${() => this._sendSuggestion('What genres can you create?')}">
                        Available genres?
                    </button>
                </div>

                <div class="input-container">
                    <input 
                        type="text" 
                        class="input-field" 
                        placeholder="Ask the AI assistant..."
                        .value="${this.inputValue}"
                        @input="${this._handleInput}"
                        @keydown="${this._handleKeyDown}"
                    >
                    <button 
                        class="voice-button ${this.isSpeaking ? 'speaking' : ''}"
                        @click="${this._toggleVoice}"
                        title="${this.isSpeaking ? 'Stop speaking' : 'Speak response'}"
                    >
                        ud83dudd0a
                    </button>
                    <button 
                        class="send-button" 
                        @click="${this._sendMessage}"
                        ?disabled="${this.isLoading || !this.inputValue.trim()}"
                    >
                        u27a4
                    </button>
                </div>
            </div>
        `;
    }

    _renderMessage(message) {
        // Check if the message has JSON parameter data
        const hasParameters = message.role === 'assistant' && message.content.includes('```json');
        let content = message.content;
        let parameters = null;

        if (hasParameters) {
            // Extract parameters from JSON code block
            const jsonMatch = message.content.match(/```json\s*([\s\S]*?)\s*```/);
            if (jsonMatch && jsonMatch[1]) {
                try {
                    parameters = JSON.parse(jsonMatch[1]);
                    // Remove the JSON code block from displayed message
                    content = message.content.replace(/```json\s*[\s\S]*?\s*```/, '');
                } catch (e) {
                    console.error('Failed to parse parameters JSON', e);
                }
            }
        }

        return html`
            <div class="message ${message.role}">
                <div class="message-bubble">
                    ${content}

                    ${parameters ? html`
                        <div class="parameters-list">
                            <h4>Suggested Parameters</h4>
                            ${Object.entries(parameters).map(([key, value]) => {
                                return html`
                                    <div class="parameter-row">
                                        <strong>${key}:</strong> 
                                        <span>${Array.isArray(value) ? value.join(', ') : value}</span>
                                    </div>
                                `;
                            })}
                            <button class="parameter-apply" @click="${() => this._applyParameters(parameters)}">
                                Apply Parameters
                            </button>
                        </div>
                    ` : ''}
                </div>
                <div class="message-time">${message.time}</div>
            </div>
        `;
    }

    _handleInput(e) {
        this.inputValue = e.target.value;
    }

    _handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this._sendMessage();
        }
    }

    _sendMessage() {
        const message = this.inputValue.trim();
        if (!message || this.isLoading) return;

        // Add user message to chat
        this.messages = [...this.messages, {
            role: 'user',
            content: message,
            time: new Date().toLocaleTimeString()
        }];

        this.inputValue = '';
        this.isLoading = true;

        // Scroll to bottom after render
        this.updateComplete.then(() => this._scrollToBottom());

        // Send to AI service and get response
        this._getAiResponse(message);
    }

    _sendSuggestion(suggestion) {
        this.inputValue = suggestion;
        this._sendMessage();
    }

    async _getAiResponse(message) {
        try {
            // Format chat history for the AI
            const messageHistory = this.messages.map(m => ({
                role: m.role,
                content: m.content
            }));

            // Use the chat completions API
            const response = await window.websim.chat.completions.create({
                messages: messageHistory,
                temperature: 0.7
            });

            // Add AI response to chat
            this.lastResponse = response;
            this.messages = [...this.messages, {
                role: 'assistant',
                content: response.content,
                time: new Date().toLocaleTimeString()
            }];

        } catch (error) {
            console.error('Error getting AI response', error);

            // Add error message
            this.messages = [...this.messages, {
                role: 'assistant',
                content: 'Sorry, I encountered an error while processing your request. Please try again later.',
                time: new Date().toLocaleTimeString()
            }];
        } finally {
            this.isLoading = false;

            // Scroll to bottom after render
            this.updateComplete.then(() => this._scrollToBottom());
        }
    }

    _toggleVoice() {
        if (this.isSpeaking) {
            // Stop the speech
            window.speechSynthesis?.cancel();
            this.isSpeaking = false;
        } else {
            // Start speaking the last assistant message
            const lastAssistantMessage = [...this.messages]
                .reverse()
                .find(m => m.role === 'assistant');

            if (lastAssistantMessage) {
                this._speakText(lastAssistantMessage.content);
            }
        }
    }

    async _speakText(text) {
        // Remove any JSON blocks
        const cleanText = text.replace(/```json\s*[\s\S]*?\s*```/, '');

        try {
            this.isSpeaking = true;

            // Try to use the Text-to-Speech API if available
            if (window.websim?.textToSpeech) {
                const result = await window.websim.textToSpeech({
                    text: cleanText,
                    voice: 'natural'
                });

                const audio = new Audio(result.url);
                audio.addEventListener('ended', () => {
                    this.isSpeaking = false;
                });
                audio.play();

            } else if (window.speechSynthesis) {
                // Fallback to browser TTS
                const utterance = new SpeechSynthesisUtterance(cleanText);
                utterance.onend = () => {
                    this.isSpeaking = false;
                };
                window.speechSynthesis.speak(utterance);
            }

        } catch (error) {
            console.error('Error with text-to-speech', error);
            this.isSpeaking = false;
        }
    }

    _applyParameters(parameters) {
        // Dispatch an event with the parameters to update the music generator
        this.dispatchEvent(new CustomEvent('apply-parameters', {
            detail: { parameters },
            bubbles: true,
            composed: true
        }));

        // Add a confirmation message
        this.messages = [...this.messages, {
            role: 'assistant',
            content: 'Parameters applied to the generator. You can now generate music with these settings!',
            time: new Date().toLocaleTimeString()
        }];

        // Scroll to bottom after render
        this.updateComplete.then(() => this._scrollToBottom());
    }

    _scrollToBottom() {
        const container = this.shadowRoot.querySelector('.messages-container');
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }

    _toggleExpanded() {
        this.expanded = !this.expanded;
    }
}

customElements.define('sonauto-ai-assistant', SonautoAiAssistant);