import { LitElement, html, css } from 'lit';

class SonautoHeader extends LitElement {
    static styles = css`
        :host {
            display: block;
            background-color: var(--primary-color, #6200ea);
            color: white;
            padding: 16px 24px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1200px;
            margin: 0 auto;
        }

        .logo {
            display: flex;
            align-items: center;
            font-size: 24px;
            font-weight: bold;
        }

        .logo svg {
            margin-right: 12px;
            height: 32px;
            width: 32px;
        }

        nav ul {
            display: flex;
            list-style: none;
            margin: 0;
            padding: 0;
        }

        nav li {
            margin-left: 24px;
        }

        nav a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            transition: opacity 0.2s;
        }

        nav a:hover {
            opacity: 0.8;
        }

        .mobile-menu-button {
            display: none;
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
        }

        @media (max-width: 768px) {
            .mobile-menu-button {
                display: block;
            }

            nav {
                display: none;
            }

            nav.active {
                display: block;
                position: absolute;
                top: 64px;
                left: 0;
                right: 0;
                background-color: var(--primary-color, #6200ea);
                padding: 16px;
                z-index: 100;
            }

            nav.active ul {
                flex-direction: column;
            }

            nav.active li {
                margin: 8px 0;
            }
        }
    `;

    constructor() {
        super();
        this.menuActive = false;
    }

    render() {
        return html`
            <div class="header-content">
                <div class="logo">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"></path>
                    </svg>
                    Sonauto AI
                </div>
                
                <button class="mobile-menu-button" @click="${this._toggleMenu}">
                    ☰
                </button>
                
                <nav class="${this.menuActive ? 'active' : ''}">
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Generator</a></li>
                        <li><a href="#">Library</a></li>
                        <li><a href="#">Settings</a></li>
                    </ul>
                </nav>
            </div>
        `;
    }

    _toggleMenu() {
        this.menuActive = !this.menuActive;
        this.requestUpdate();
    }
}

customElements.define('sonauto-header', SonautoHeader);