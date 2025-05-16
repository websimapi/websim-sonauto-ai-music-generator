import { LitElement, html, css } from 'lit';

class SonautoTabs extends LitElement {
    static properties = {
        activeTab: { type: String }
    };

    static styles = css`
        :host {
            display: block;
            margin-bottom: 24px;
        }

        .tabs {
            display: flex;
            border-bottom: 1px solid #e0e0e0;
            margin-bottom: 16px;
        }

        .tab {
            padding: 12px 16px;
            cursor: pointer;
            font-weight: 500;
            color: var(--text-secondary, rgba(0, 0, 0, 0.6));
            position: relative;
            transition: color 0.2s;
        }

        .tab.active {
            color: var(--primary-color, #6200ea);
        }

        .tab.active::after {
            content: '';
            position: absolute;
            bottom: -1px;
            left: 0;
            right: 0;
            height: 2px;
            background-color: var(--primary-color, #6200ea);
        }

        .tab:hover {
            color: var(--primary-color, #6200ea);
        }

        @media (max-width: 480px) {
            .tabs {
                overflow-x: auto;
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
            }

            .tabs::-webkit-scrollbar {
                display: none;
            }

            .tab {
                white-space: nowrap;
                padding: 12px 12px;
            }
        }
    `;

    constructor() {
        super();
        this.activeTab = 'generator';
    }

    render() {
        return html`
            <div class="tabs">
                <div 
                    class="tab ${this.activeTab === 'generator' ? 'active' : ''}"
                    @click="${() => this._setActiveTab('generator')}"
                >
                    Generator
                </div>
                <div 
                    class="tab ${this.activeTab === 'library' ? 'active' : ''}"
                    @click="${() => this._setActiveTab('library')}"
                >
                    My Library
                </div>
                <div 
                    class="tab ${this.activeTab === 'presets' ? 'active' : ''}"
                    @click="${() => this._setActiveTab('presets')}"
                >
                    Presets
                </div>
                <div 
                    class="tab ${this.activeTab === 'settings' ? 'active' : ''}"
                    @click="${() => this._setActiveTab('settings')}"
                >
                    Settings
                </div>
            </div>
        `;
    }

    _setActiveTab(tab) {
        this.activeTab = tab;
        // Dispatch an event so parent components can react
        this.dispatchEvent(new CustomEvent('tab-changed', {
            detail: { tab: this.activeTab },
            bubbles: true,
            composed: true
        }));
    }
}

customElements.define('sonauto-tabs', SonautoTabs);