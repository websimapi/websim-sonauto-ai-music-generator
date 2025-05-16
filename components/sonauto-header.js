import { LitElement, html, css } from 'lit';

class SonautoHeader extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-color) 100%);
      color: white;
      padding: 1rem 2rem;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
    }

    .logo-text {
      font-size: 1.8rem;
      font-weight: 700;
      margin: 0;
      background: linear-gradient(90deg, #ffffff, var(--secondary-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .tagline {
      font-size: 1rem;
      opacity: 0.8;
      margin: 0;
    }

    nav ul {
      display: flex;
      list-style: none;
      gap: 2rem;
      margin: 0;
      padding: 0;
    }

    nav a {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: var(--transition);
      padding: 0.5rem 0;
      position: relative;
    }

    nav a::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: 0;
      left: 0;
      background-color: var(--secondary-color);
      transition: var(--transition);
    }

    nav a:hover::after {
      width: 100%;
    }

    @media (max-width: 768px) {
      .header-container {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      nav ul {
        flex-direction: column;
        gap: 0.5rem;
      }
    }
  `;

  render() {
    return html`
      <div class="header-container">
        <div class="logo">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6ZM12 18C9.5 18 7.25 16.54 6 14.42C6.03 12.14 10 11 12 11C13.99 11 17.97 12.14 18 14.42C16.75 16.54 14.5 18 12 18Z" fill="#00e5ff"/>
            </svg>
          </div>
          <div>
            <h1 class="logo-text">Sonauto AI</h1>
            <p class="tagline">Advanced Music Generation</p>
          </div>
        </div>
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Examples</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </div>
    `;
  }
}

customElements.define('sonauto-header', SonautoHeader);