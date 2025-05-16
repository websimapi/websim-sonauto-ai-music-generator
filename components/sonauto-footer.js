import { LitElement, html, css } from 'lit';

class SonautoFooter extends LitElement {
    static styles = css`
        :host {
            display: block;
            background-color: #333;
            color: white;
            padding: 24px;
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 40px;
        }

        .footer-section h3 {
            margin-top: 0;
            margin-bottom: 16px;
            font-size: 18px;
        }

        .footer-section ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .footer-section li {
            margin-bottom: 8px;
        }

        .footer-section a {
            color: #ccc;
            text-decoration: none;
            transition: color 0.2s;
        }

        .footer-section a:hover {
            color: white;
        }

        .copyright {
            margin-top: 40px;
            text-align: center;
            color: #999;
            font-size: 14px;
        }
    `;

    render() {
        return html`
            <div class="footer-content">
                <div class="footer-section">
                    <h3>About Sonauto</h3>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Team</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>Resources</h3>
                    <ul>
                        <li><a href="#">Documentation</a></li>
                        <li><a href="#">Tutorials</a></li>
                        <li><a href="#">API Reference</a></li>
                        <li><a href="#">Sample Library</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>Community</h3>
                    <ul>
                        <li><a href="#">Discord</a></li>
                        <li><a href="#">Forum</a></li>
                        <li><a href="#">Events</a></li>
                        <li><a href="#">Showcase</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>Legal</h3>
                    <ul>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Copyright</a></li>
                        <li><a href="#">License</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="copyright">
                &copy; ${new Date().getFullYear()} Sonauto AI. All rights reserved.
            </div>
        `;
    }
}

customElements.define('sonauto-footer', SonautoFooter);