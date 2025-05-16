// Import store
import { store } from './store.js';

// Global variables (can use store.historyItems instead)
export let historyItems = [];

// Music Generator Functions
export function generateMusic(params = {}) {
    // Show loading state
    document.getElementById('generate-btn').disabled = true;
    document.getElementById('generate-btn').innerHTML = '<span class="spinner"></span> Generating...';

    // Get parameters
    const genre = params.genre || document.getElementById('genre').value;
    const mood = params.mood || document.getElementById('mood').value;
    const tempo = params.tempo || document.getElementById('tempo').value;
    const instruments = params.instruments || getSelectedInstruments();
    const complexity = params.complexity || document.getElementById('complexity').value;
    const duration = params.duration || document.getElementById('duration').value;

    // Log parameters for debugging
    console.log('Generation Parameters:', { genre, mood, tempo, instruments, complexity, duration });

    // In a real app, we would send these parameters to an AI service
    // For demo purposes, we'll simulate the generation with a timeout
    setTimeout(() => {
        // Reset button
        document.getElementById('generate-btn').disabled = false;
        document.getElementById('generate-btn').innerHTML = 'Generate';

        // Show the player with the demo track
        displayGeneratedTrack('Demo Track', 'assets/demo-track.mp3');

        // Update history
        addToHistory({
            name: `${mood} ${genre} Track`,
            genre,
            mood,
            tempo,
            instruments,
            complexity,
            duration,
            date: new Date().toISOString(),
            audioSrc: 'assets/demo-track.mp3'
        });
    }, 2000);
}

export function applyAiSuggestion() {
    // Get random parameters
    const genres = ['Pop', 'Rock', 'Electronic', 'Jazz', 'Classical', 'Hip Hop', 'Folk'];
    const moods = ['Happy', 'Sad', 'Energetic', 'Relaxed', 'Tense', 'Dreamy'];
    const tempos = ['Slow', 'Medium', 'Fast'];
    const instrumentOptions = [
        'piano', 'guitar', 'drums', 'bass', 'strings', 'synth', 'brass', 'vocals'
    ];

    // Randomly select parameters
    const randomGenre = genres[Math.floor(Math.random() * genres.length)];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    const randomTempo = tempos[Math.floor(Math.random() * tempos.length)];
    const randomComplexity = Math.floor(Math.random() * 100);
    const randomDuration = Math.floor(Math.random() * 4) + 1; // 1-5 minutes

    // Select 2-4 random instruments
    const instrumentCount = Math.floor(Math.random() * 3) + 2; // 2-4 instruments
    const randomInstruments = [];
    while (randomInstruments.length < instrumentCount) {
        const instrument = instrumentOptions[Math.floor(Math.random() * instrumentOptions.length)];
        if (!randomInstruments.includes(instrument)) {
            randomInstruments.push(instrument);
        }
    }

    // Apply to UI
    document.getElementById('genre').value = randomGenre;
    document.getElementById('mood').value = randomMood;
    document.getElementById('tempo').value = randomTempo;
    document.getElementById('complexity').value = randomComplexity;
    document.getElementById('duration').value = randomDuration;

    // Uncheck all instruments first
    document.querySelectorAll('.instrument-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });

    // Check selected instruments
    randomInstruments.forEach(instrument => {
        const checkbox = document.getElementById(`instrument-${instrument}`);
        if (checkbox) checkbox.checked = true;
    });

    // Show a toast notification
    showToast('AI assistant applied suggested parameters');
}

export function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Animate
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

export function initDemoMode() {
    // Check if demo mode is enabled (for first-time users)
    const isDemoMode = localStorage.getItem('demoModeShown') !== 'true';

    if (isDemoMode) {
        // Mark demo as shown to not repeat on next visit
        localStorage.setItem('demoModeShown', 'true');

        // Show welcome modal
        showWelcomeModal();

        // Pre-populate with example parameters
        document.getElementById('genre').value = 'Electronic';
        document.getElementById('mood').value = 'Energetic';
        document.getElementById('tempo').value = 'Medium';
        document.getElementById('complexity').value = 75;
        document.getElementById('duration').value = 2;

        // Select some default instruments
        document.getElementById('instrument-synth').checked = true;
        document.getElementById('instrument-drums').checked = true;
        document.getElementById('instrument-bass').checked = true;

        // Add some example tracks to history
        addToHistory({
            name: 'Relaxed Jazz Example',
            genre: 'Jazz',
            mood: 'Relaxed',
            tempo: 'Slow',
            instruments: ['piano', 'bass', 'drums'],
            complexity: 60,
            duration: 3,
            date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
            audioSrc: 'assets/demo-track.mp3'
        });

        addToHistory({
            name: 'Energetic Pop Example',
            genre: 'Pop',
            mood: 'Energetic',
            tempo: 'Fast',
            instruments: ['vocals', 'guitar', 'drums', 'synth'],
            complexity: 85,
            duration: 2.5,
            date: new Date(Date.now() - 172800000).toISOString(), // Two days ago
            audioSrc: 'assets/demo-track.mp3'
        });
    }
}

function showWelcomeModal() {
    const modal = document.createElement('div');
    modal.className = 'modal welcome-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h2>Welcome to SonAuto AI Music Generator</h2>
            <p>Create unique music tracks with the power of AI.</p>
            <ol>
                <li>Choose your desired genre, mood, and tempo</li>
                <li>Select instruments to include</li>
                <li>Adjust complexity and duration</li>
                <li>Click Generate to create your track</li>
            </ol>
            <p>We've loaded some example settings to get you started!</p>
            <button id="welcome-close-btn" class="primary-btn">Get Started</button>
        </div>
    ';

    document.body.appendChild(modal);

    // Close button functionality
    document.getElementById('welcome-close-btn').addEventListener('click', () => {
        modal.classList.add('fade-out');
        setTimeout(() => modal.remove(), 300);
    });
}

// Get selected instruments
function getSelectedInstruments() {
    const instruments = [];
    document.querySelectorAll('.instrument-checkbox:checked').forEach(checkbox => {
        instruments.push(checkbox.id.replace('instrument-', ''));
    });
    return instruments;
}

// Display the generated track in the player
export function displayGeneratedTrack(name, audioSrc) {
    const playerContainer = document.getElementById('player-container');
    const emptyState = document.getElementById('empty-state');
    const audioPlayer = document.getElementById('audio-player');
    const trackName = document.getElementById('track-name');

    // Update track name
    trackName.textContent = name;

    // Set audio source
    audioPlayer.src = audioSrc;
    audioPlayer.load();

    // Show player, hide empty state
    playerContainer.classList.remove('hidden');
    emptyState.classList.add('hidden');
}

// Add track to history
export function addToHistory(track) {
    // Add to beginning of array
    historyItems.unshift(track);

    // Save to localStorage
    saveHistoryToStorage();

    // Update UI
    renderHistoryList();
}

// Save history to localStorage
export function saveHistoryToStorage() {
    localStorage.setItem('musicHistory', JSON.stringify(historyItems));
}

// Load history from localStorage
export function loadHistoryFromStorage() {
    const savedHistory = localStorage.getItem('musicHistory');
    if (savedHistory) {
        historyItems = JSON.parse(savedHistory);
        renderHistoryList();
    }
}

// Render the history list
export function renderHistoryList() {
    const historyList = document.getElementById('history-list');

    // Clear existing items
    historyList.innerHTML = '';

    // Check if empty
    if (historyItems.length === 0) {
        historyList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <span class="material-symbols-rounded">library_music</span>
                </div>
                <h3>Your library is empty</h3>
                <p>Generate and save tracks to build your collection.</p>
            </div>
        `;
        return;
    }

    // Filter and sort history items
    let filteredItems = [...historyItems];

    // Apply genre filter
    const genreFilter = document.getElementById('filter-genre').value;
    if (genreFilter) {
        filteredItems = filteredItems.filter(item => item.genre === genreFilter);
    }

    // Apply mood filter
    const moodFilter = document.getElementById('filter-mood').value;
    if (moodFilter) {
        filteredItems = filteredItems.filter(item => item.mood === moodFilter);
    }

    // Apply sorting
    const sortBy = document.getElementById('sort-by').value;
    filteredItems.sort((a, b) => {
        switch (sortBy) {
            case 'date-asc':
                return new Date(a.date) - new Date(b.date);
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            default: // date-desc
                return new Date(b.date) - new Date(a.date);
        }
    });

    // Add filtered items to the list
    filteredItems.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';

        const dateObj = new Date(item.date);
        const formattedDate = dateObj.toLocaleDateString();

        historyItem.innerHTML = `
            <div class="history-item-info">
                <h3>${item.name}</h3>
                <div class="history-item-meta">
                    <span>${item.genre} · ${item.mood} · ${item.tempo}</span>
                    <span>${formattedDate}</span>
                </div>
            </div>
            <div class="history-item-actions">
                <button class="icon-btn play-history-btn" data-src="${item.audioSrc}">
                    <span class="material-symbols-rounded">play_arrow</span>
                </button>
                <button class="icon-btn reload-params-btn">
                    <span class="material-symbols-rounded">settings_backup_restore</span>
                </button>
                <button class="icon-btn delete-history-btn">
                    <span class="material-symbols-rounded">delete</span>
                </button>
            </div>
        ';

        historyList.appendChild(historyItem);

        // Add event listeners
        const playBtn = historyItem.querySelector('.play-history-btn');
        playBtn.addEventListener('click', () => {
            // Play the track
            switchTab('generator');
            displayGeneratedTrack(item.name, item.audioSrc);
        });

        const reloadBtn = historyItem.querySelector('.reload-params-btn');
        reloadBtn.addEventListener('click', () => {
            // Reload parameters
            switchTab('generator');
            document.getElementById('genre').value = item.genre;
            document.getElementById('mood').value = item.mood;
            document.getElementById('tempo').value = item.tempo;
            document.getElementById('complexity').value = item.complexity;
            document.getElementById('duration').value = item.duration;

            // Uncheck all instruments first
            document.querySelectorAll('.instrument-checkbox').forEach(checkbox => {
                checkbox.checked = false;
            });

            // Check selected instruments
            item.instruments.forEach(instrument => {
                const checkbox = document.getElementById(`instrument-${instrument}`);
                if (checkbox) checkbox.checked = true;
            });

            showToast('Parameters loaded from saved track');
        });

        const deleteBtn = historyItem.querySelector('.delete-history-btn');
        deleteBtn.addEventListener('click', () => {
            // Remove from history
            const index = historyItems.findIndex(h => 
                h.name === item.name && h.date === item.date
            );
            if (index !== -1) {
                historyItems.splice(index, 1);
                saveHistoryToStorage();
                renderHistoryList();
                showToast('Track removed from library');
            }
        });
    });
}

// Toggle history filters
export function toggleHistory() {
    const filtersContainer = document.getElementById('history-filters');
    filtersContainer.classList.toggle('hidden');
}

// Switch tab functionality
export function switchTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(`${tabId}-tab`).classList.add('active');

    // Add active class to clicked button
    document.querySelector(`.tab-button[data-tab="${tabId}"]`).classList.add('active');
}

// Settings functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set up event listeners
    document.getElementById('generate-btn').addEventListener('click', () => generateMusic());
    document.getElementById('ai-suggest-btn').addEventListener('click', applyAiSuggestion);
    document.getElementById('toggle-history-btn').addEventListener('click', toggleHistory);

    // Tab navigation
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Initialize history from localStorage
    loadHistoryFromStorage();

    // Initialize demo mode for first-time users
    initDemoMode();

    // Start on the generator tab
    switchTab('generator');

    console.log('SonAuto AI Music Generator initialized');

    // Range input value display
    const rangeInputs = document.querySelectorAll('input[type="range"]');
    rangeInputs.forEach(input => {
        const valueDisplay = input.nextElementSibling;

        // Initial value
        valueDisplay.textContent = input.value;

        // Update on change
        input.addEventListener('input', () => {
            valueDisplay.textContent = input.value;
        });
    });

    // Dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        // Check saved preference
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            darkModeToggle.checked = true;
        }

        // Toggle dark mode
        darkModeToggle.addEventListener('change', () => {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', darkModeToggle.checked);
        });
    }

    // Reset tutorial button
    const resetTutorialBtn = document.getElementById('reset-tutorial');
    if (resetTutorialBtn) {
        resetTutorialBtn.addEventListener('click', () => {
            localStorage.removeItem('demoModeShown');
            showToast('Tutorial reset. Refresh the page to see it again.');
        });
    }

    // Filter change events
    const filterInputs = document.querySelectorAll('#filter-genre, #filter-mood, #sort-by');
    filterInputs.forEach(input => {
        input.addEventListener('change', renderHistoryList);
    });

    // Download button
    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const audioPlayer = document.getElementById('audio-player');
            if (audioPlayer.src) {
                // Create a temporary link
                const a = document.createElement('a');
                a.href = audioPlayer.src;
                a.download = document.getElementById('track-name').textContent + '.mp3';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);

                showToast('Track downloaded');
            }
        });
    }

    // Save to library button
    const saveBtn = document.getElementById('save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const audioPlayer = document.getElementById('audio-player');
            if (audioPlayer.src) {
                showToast('Track saved to library');
            }
        });
    }
});

// Initialize websim object
window.websim = {
    chat: {
        completions: {
            create: async function(params) {
                // Simulation of chat API
                return {
                    content: "Here's a suggestion for your music:\n```json\n" +
                            JSON.stringify({
                                genre: "electronic",
                                mood: "energetic",
                                tempo: 128,
                                key: "F",
                                scale: "minor",
                                duration: 30,
                                instruments: ["synth", "drums", "bass"]
                            }, null, 2) + "\n```\n" +
                            "This should create an energetic electronic track with a driving beat!"
                };
            }
        }
    },
    textToSpeech: async function(params) {
        // Simulation of text-to-speech API
        return {
            url: "data:audio/mp3;base64,..."
        };
    }
};