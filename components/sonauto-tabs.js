import { LitElement, html, css } from 'lit';

class SonautoTabs extends LitElement {
  static properties = {
    activeTab: { type: String }
  };

  constructor() {
    super();
    this.activeTab = 'generate';
  }

  static styles = css`
    :host {
      display: block;
      margin-bottom: 2rem;
    }

    .tabs {
      display: flex;
      gap: 1rem;
      border-bottom: 1px solid #ddd;
      padding-bottom: 0.5rem;
    }

    .tab {
      padding: 0.75rem 1.5rem;
      cursor: pointer;
      font-weight: 500;
      transition: var(--transition);
      border-radius: var(--border-radius) var(--border-radius) 0 0;
      position: relative;
    }

    .tab:hover {
      background-color: rgba(98, 0, 234, 0.05);
    }

    .tab.active {
      color: var(--primary-color);
    }

    .tab.active::after {
      content: '';
      position: absolute;
      bottom: -0.5rem;
      left: 0;
      width: 100%;
      height: 3px;
      background-color: var(--primary-color);
      border-radius: 3px 3px 0 0;
    }

    @media (max-width: 768px) {
      .tabs {
        overflow-x: auto;
        padding-bottom: 1rem;
      }

      .tab {
        padding: 0.5rem 1rem;
        white-space: nowrap;
      }
    }
  `;

  render() {
    return html`
      <div class="tabs">
        <div 
          class="tab ${this.activeTab === 'generate' ? 'active' : ''}"
          @click=${() => this._handleTabClick('generate')}
        >
          Generate Music
        </div>
        <div 
          class="tab ${this.activeTab === 'settings' ? 'active' : ''}"
          @click=${() => this._handleTabClick('settings')}
        >
          API Settings
        </div>
      </div>
    `;
  }

  _handleTabClick(tab) {
    if (tab !== this.activeTab) {
      this.activeTab = tab;
      this.dispatchEvent(new CustomEvent('tab-change', {
        detail: { tab }
      }));
    }
  }
}

customElements.define('sonauto-tabs', SonautoTabs);