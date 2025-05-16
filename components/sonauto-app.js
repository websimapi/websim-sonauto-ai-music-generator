import { LitElement, html, css } from 'lit';

class SonautoApp extends LitElement {
    static styles = css`
        :host {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            --primary-color: #6200ea;
            --secondary-color: #03dac6;
            --background-color: #f5f5f5;
            --surface-color: #ffffff;
            --error-color: #b00020;
            --text-primary: rgba(0, 0, 0, 0.87);
            --text-secondary: rgba(0, 0, 0, 0.6);
            --border-radius: 8px;
            font-family: 'Roboto', sans-serif;
        }

        main {
            flex: 1;
            padding: 20px;
            max-width: 1200px;
            margin: 0 auto;
            width: 100%;
            box-sizing: border-box;
        }

        .content-container {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
        }

        .main-panel {
            flex: 1;
            min-width: 300px;
        }

        .assistant-panel {
            width: 300px;
        }

        @media (max-width: 768px) {
            .content-container {
                flex-direction: column;
            }

            .assistant-panel {
                width: 100%;
            }
        }
    `;

    render() {
        return html`
            <sonauto-header></sonauto-header>
            
            <main>
                <sonauto-tabs></sonauto-tabs>
                
                <div class="content-container">
                    <div class="main-panel">
                        <sonauto-generator></sonauto-generator>
                        <sonauto-output-display></sonauto-output-display>
                    </div>
                    
                    <div class="assistant-panel">
                        <sonauto-ai-assistant></sonauto-ai-assistant>
                    </div>
                </div>
            </main>
            
            <sonauto-footer></sonauto-footer>
        `;
    }
}

customElements.define('sonauto-app', SonautoApp);