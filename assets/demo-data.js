// Demo data for Sonauto AI Music Generator
// This file provides sample responses to demonstrate the UI without requiring an actual API key

const DEMO_TRACKS = [
  {
    id: "track_demo_pop",
    status: "completed",
    genre: "pop",
    mood: "happy",
    tempo: 120,
    duration: 30,
    key: "C",
    scale: "major",
    instruments: ["piano", "guitar", "drums", "bass"],
    description: "A cheerful pop track with catchy melody",
    created_at: new Date().toISOString(),
    audio_url: "assets/demo-track.wav" // This is the generated demo track
  },
  {
    id: "track_demo_electronic",
    status: "completed",
    genre: "electronic",
    mood: "energetic",
    tempo: 128,
    duration: 45,
    key: "F",
    scale: "minor",
    instruments: ["synth", "drums", "bass"],
    description: "High-energy dance track with futuristic synthesizers",
    created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    audio_url: "assets/demo-track.wav" // We'll use the same audio for demos
  },
  {
    id: "track_demo_cinematic",
    status: "completed",
    genre: "cinematic",
    mood: "epic",
    tempo: 90,
    duration: 60,
    key: "D",
    scale: "minor",
    instruments: ["strings", "brass", "percussion"],
    description: "Epic orchestral soundtrack with dramatic buildups",
    created_at: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    audio_url: "assets/demo-track.wav"
  },
  {
    id: "track_demo_lofi",
    status: "completed",
    genre: "lo-fi",
    mood: "calm",
    tempo: 85,
    duration: 120,
    key: "G",
    scale: "major",
    instruments: ["piano", "drums"],
    description: "Relaxing lo-fi beat perfect for studying or chilling",
    created_at: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    audio_url: "assets/demo-track.wav"
  }
];

// Function to simulate API responses
function getSampleTrack(params) {
  // Create a copy of the appropriate demo track based on genre
  let baseTrack;
  
  if (params.genre === 'electronic') {
    baseTrack = { ...DEMO_TRACKS[1] };
  } else if (params.genre === 'cinematic' || params.genre === 'orchestral') {
    baseTrack = { ...DEMO_TRACKS[2] };
  } else if (params.genre === 'lo-fi') {
    baseTrack = { ...DEMO_TRACKS[3] };
  } else {
    baseTrack = { ...DEMO_TRACKS[0] }; // Default to pop
  }
  
  // Override with the user's parameters
  return {
    ...baseTrack,
    id: `track_demo_${Date.now()}`,
    genre: params.genre || baseTrack.genre,
    mood: params.mood || baseTrack.mood,
    tempo: params.tempo || baseTrack.tempo,
    duration: params.duration || baseTrack.duration,
    key: params.key || baseTrack.key,
    scale: params.scale || baseTrack.scale,
    instruments: params.instruments || baseTrack.instruments,
    description: params.description || baseTrack.description,
    created_at: new Date().toISOString()
  };
}

// Export for use in components
export { DEMO_TRACKS, getSampleTrack };