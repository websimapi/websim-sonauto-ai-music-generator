// Central store for shared state and dependencies
const store = {
    historyItems: [],
    settings: {
        darkMode: false,
        apiKey: '',
        model: 'standard'
    },
    
    // Methods
    updateHistory(items) {
        this.historyItems = items;
        this.saveToStorage();
    },
    
    addToHistory(item) {
        this.historyItems.unshift(item);
        this.saveToStorage();
    },
    
    removeFromHistory(index) {
        this.historyItems.splice(index, 1);
        this.saveToStorage();
    },
    
    saveToStorage() {
        localStorage.setItem('musicHistory', JSON.stringify(this.historyItems));
        localStorage.setItem('settings', JSON.stringify(this.settings));
    },
    
    loadFromStorage() {
        const savedHistory = localStorage.getItem('musicHistory');
        const savedSettings = localStorage.getItem('settings');
        
        if (savedHistory) {
            this.historyItems = JSON.parse(savedHistory);
        }
        
        if (savedSettings) {
            this.settings = {...this.settings, ...JSON.parse(savedSettings)};
        }
    },
    
    // Event system
    listeners: {},
    
    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    },
    
    emit(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data));
        }
    }
};

// Initialize store
store.loadFromStorage();

// Make it globally available
window.sonautoStore = store;

// Also export for ES modules
export { store };