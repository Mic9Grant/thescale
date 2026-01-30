import React, { useState, useMemo } from 'react';
import { Music, Disc, Info, Download } from 'lucide-react';

// --- Data Constants ---

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NOTE_DISPLAY = ['C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B'];

const SCALE_INTERVALS = {
  // --- Western Diatonic (Major Modes) ---
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  minor: [0, 2, 3, 5, 7, 8, 10], // Aeolian
  locrian: [0, 1, 3, 5, 6, 8, 10],

  // --- Harmonic Minor Modes ---
  harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
  locrian6: [0, 1, 3, 5, 6, 9, 10],
  ionianSharp5: [0, 2, 4, 5, 8, 9, 11],
  dorianSharp4: [0, 2, 3, 6, 7, 9, 10], // Ukranian Dorian
  phrygianDominant: [0, 1, 4, 5, 7, 8, 10], // Spanish Gypsy
  lydianSharp2: [0, 3, 4, 6, 7, 9, 11],
  superLocrianBb7: [0, 1, 3, 4, 6, 8, 9],

  // --- Melodic Minor Modes ---
  melodicMinor: [0, 2, 3, 5, 7, 9, 11],
  dorianFlat2: [0, 1, 3, 5, 7, 9, 10],
  lydianAugmented: [0, 2, 4, 6, 8, 9, 11],
  lydianDominant: [0, 2, 4, 6, 7, 9, 10], // Overtone
  mixolydianFlat6: [0, 2, 4, 5, 7, 8, 10], // Hindu
  locrianNatural2: [0, 2, 3, 5, 6, 8, 10], // Half-Diminished
  altered: [0, 1, 3, 4, 6, 8, 10], // Super Locrian

  // --- Harmonic Major Modes (NEW) ---
  harmonicMajor: [0, 2, 4, 5, 7, 8, 11],
  dorianFlat5: [0, 2, 3, 5, 6, 9, 10],
  phrygianFlat4: [0, 1, 3, 4, 7, 8, 10],
  lydianFlat3: [0, 2, 3, 6, 7, 9, 11],
  mixolydianFlat2: [0, 1, 4, 5, 7, 9, 10],
  lydianAugSharp2: [0, 3, 4, 6, 8, 9, 11],
  locrianBb7: [0, 1, 3, 5, 6, 8, 9],

  // --- Double Harmonic Major Modes (NEW) ---
  doubleHarmonicMajor: [0, 1, 4, 5, 7, 8, 11], // Byzantine
  lydianSharp2Sharp6: [0, 1, 3, 4, 6, 8, 9],
  ultraphrygian: [0, 1, 3, 4, 7, 8, 9],
  hungarianMinor: [0, 2, 3, 6, 7, 8, 11], // Double Harmonic Minor
  oriental: [0, 1, 4, 5, 6, 9, 10],
  ionianAugSharp2: [0, 3, 4, 7, 8, 11],
  locrianBb3Bb7: [0, 1, 3, 5, 6, 8, 9], // Very rare, theoretical

  // --- Pentatonic Scales ---
  majorPentatonic: [0, 2, 4, 7, 9],
  minorPentatonic: [0, 3, 5, 7, 10],
  egyptian: [0, 2, 5, 7, 10],
  bluesMajor: [0, 2, 3, 4, 7, 9], // Hexatonic variant
  bluesMinor: [0, 3, 5, 6, 7, 10],
  manGong: [0, 3, 5, 8, 10],
  ritusen: [0, 2, 5, 7, 9],

  // --- Japanese & East Asian (NEW) ---
  hirajoshi: [0, 2, 3, 7, 8],
  kumoi: [0, 2, 3, 7, 9],
  inSen: [0, 1, 5, 7, 10],
  iwato: [0, 1, 5, 6, 10],
  yo: [0, 3, 5, 7, 10],
  honKumoi: [0, 1, 5, 7, 8],
  chinese: [0, 4, 6, 7, 11],
  pyeongjo: [0, 2, 5, 7, 9],

  // --- World & Exotic (NEW) ---
  persian: [0, 1, 4, 5, 6, 8, 11],
  arabian: [0, 2, 4, 5, 6, 8, 10],
  algerian: [0, 2, 3, 6, 7, 8, 11, 12, 14], // approximated to 7/8 tones
  pelog: [0, 1, 3, 7, 8],
  balinese: [0, 1, 3, 7, 8], // Similar to Pelog
  hungarianMajor: [0, 3, 4, 6, 7, 9, 10],
  romanianMinor: [0, 2, 3, 6, 7, 9, 10],
  neapolitanMinor: [0, 1, 3, 5, 7, 8, 11],
  neapolitanMajor: [0, 1, 3, 5, 7, 9, 11],
  spanish8Tone: [0, 1, 3, 4, 5, 6, 8, 10],

  // --- Indian Ragas (Approximated 12TET) (NEW) ---
  todi: [0, 1, 3, 6, 7, 8, 11],
  marva: [0, 1, 4, 6, 7, 9, 11],
  purvi: [0, 1, 4, 6, 7, 8, 11],
  bhairav: [0, 1, 4, 5, 7, 8, 11],
  shri: [0, 1, 4, 6, 7, 8, 11], 

  // --- Symmetrical & Avant-Garde (NEW) ---
  wholeTone: [0, 2, 4, 6, 8, 10],
  chromatic: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  octatonicHalfWhole: [0, 1, 3, 4, 6, 7, 9, 10], // Diminished Half-Whole
  octatonicWholeHalf: [0, 2, 3, 5, 6, 8, 9, 11], // Diminished Whole-Half
  augmented: [0, 3, 4, 7, 8, 11],
  enigmatic: [0, 1, 4, 6, 8, 10, 11], // Verdi's scale
  prometheus: [0, 2, 4, 6, 9, 10], // Scriabin
  prometheusNeapolitan: [0, 1, 4, 6, 9, 10],
  tritone: [0, 1, 4, 6, 7, 10],
  sixToneSymmetrical: [0, 1, 4, 5, 8, 9],

  // --- Jazz & Bebop ---
  bebopMajor: [0, 2, 4, 5, 7, 8, 9, 11],
  bebopMinor: [0, 2, 3, 5, 7, 8, 9, 10],
  bebopDominant: [0, 2, 4, 5, 7, 9, 10, 11],
  bebopDorian: [0, 2, 3, 4, 5, 7, 9, 10],
  compositeBlues: [0, 2, 3, 4, 5, 7, 9, 10, 11] // 9-note blues
};

const SCALE_NAMES = {
  major: 'Major (Ionian)',
  dorian: 'Dorian',
  phrygian: 'Phrygian',
  lydian: 'Lydian',
  mixolydian: 'Mixolydian',
  minor: 'Natural Minor (Aeolian)',
  locrian: 'Locrian',

  harmonicMinor: 'Harmonic Minor',
  locrian6: 'Locrian ♮6',
  ionianSharp5: 'Ionian ♯5',
  dorianSharp4: 'Dorian ♯4 (Ukrainian)',
  phrygianDominant: 'Phrygian Dominant (Spanish Gypsy)',
  lydianSharp2: 'Lydian ♯2',
  superLocrianBb7: 'Super Locrian ♭♭7',

  melodicMinor: 'Melodic Minor',
  dorianFlat2: 'Dorian ♭2 (Phrygian ♮6)',
  lydianAugmented: 'Lydian Augmented',
  lydianDominant: 'Lydian Dominant',
  mixolydianFlat6: 'Mixolydian ♭6 (Hindu)',
  locrianNatural2: 'Locrian ♮2 (Half-Diminished)',
  altered: 'Altered Scale (Super Locrian)',

  harmonicMajor: 'Harmonic Major',
  dorianFlat5: 'Dorian ♭5',
  phrygianFlat4: 'Phrygian ♭4',
  lydianFlat3: 'Lydian ♭3',
  mixolydianFlat2: 'Mixolydian ♭2',
  lydianAugSharp2: 'Lydian Augmented ♯2',
  locrianBb7: 'Locrian ♭♭7',

  doubleHarmonicMajor: 'Double Harmonic Major (Byzantine)',
  lydianSharp2Sharp6: 'Lydian ♯2 ♯6',
  ultraphrygian: 'Ultraphrygian',
  hungarianMinor: 'Hungarian Minor',
  oriental: 'Oriental',
  ionianAugSharp2: 'Ionian Augmented ♯2',
  locrianBb3Bb7: 'Locrian ♭♭3 ♭♭7',

  majorPentatonic: 'Major Pentatonic',
  minorPentatonic: 'Minor Pentatonic',
  egyptian: 'Egyptian Pentatonic',
  bluesMajor: 'Major Blues',
  bluesMinor: 'Blues Scale (Minor)',
  manGong: 'Man Gong (Chinese)',
  ritusen: 'Ritusen',

  hirajoshi: 'Hirajoshi',
  kumoi: 'Kumoi',
  inSen: 'In-Sen',
  iwato: 'Iwato',
  yo: 'Yo Scale',
  honKumoi: 'Hon Kumoi',
  chinese: 'Chinese',
  pyeongjo: 'Pyeongjo (Korean)',

  persian: 'Persian',
  arabian: 'Arabian',
  algerian: 'Algerian',
  pelog: 'Pelog',
  balinese: 'Balinese',
  hungarianMajor: 'Hungarian Major',
  romanianMinor: 'Romanian Minor',
  neapolitanMinor: 'Neapolitan Minor',
  neapolitanMajor: 'Neapolitan Major',
  spanish8Tone: 'Spanish 8-Tone',

  todi: 'Raga Todi',
  marva: 'Raga Marva',
  purvi: 'Raga Purvi',
  bhairav: 'Raga Bhairav',
  shri: 'Raga Shri',

  wholeTone: 'Whole Tone',
  chromatic: 'Chromatic',
  octatonicHalfWhole: 'Octatonic (Half-Whole)',
  octatonicWholeHalf: 'Octatonic (Whole-Half)',
  augmented: 'Augmented',
  enigmatic: 'Enigmatic (Verdi)',
  prometheus: 'Prometheus (Scriabin)',
  prometheusNeapolitan: 'Prometheus Neapolitan',
  tritone: 'Tritone',
  sixToneSymmetrical: 'Six-Tone Symmetrical',

  bebopMajor: 'Bebop Major',
  bebopMinor: 'Bebop Minor',
  bebopDominant: 'Bebop Dominant',
  bebopDorian: 'Bebop Dorian',
  compositeBlues: 'Composite Blues (9-Note)'
};

const SCALE_DESCRIPTIONS = {
  major: 'The fundamental Western scale.',
  phrygianDominant: 'Essential for Flamenco and metal.',
  enigmatic: 'Created by Verdi for his "Ave Maria".',
  prometheus: 'The "Mystic Chord" scale used by Scriabin.',
  bluesMinor: 'The quintessential sound of blues and rock.',
  hirajoshi: 'Classic Japanese koto tuning scale.',
  doubleHarmonicMajor: 'Common in Middle Eastern and surf rock music.',
  altered: 'Used in Jazz over dominant chords resolving to tonic.',
  wholeTone: 'Dreamy, floating sound with no tonal center.',
  octatonicHalfWhole: 'Symmetrical scale often used in horror scores.',
  todi: 'Early morning Raga, somber and devotional.',
  marva: 'Sunset Raga, evokes anxiety and unsettledness.',
  persian: 'Evokes the distinct sound of Persian traditional music.',
  pelog: 'Essential scale of Gamelan music from Indonesia.',
  iwato: 'Bright Japanese scale, mode of the Hirajoshi.'
};

const SCALE_CATEGORIES = [
  {
    title: "Western Diatonic (Modes)",
    scales: ['major', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'minor', 'locrian']
  },
  {
    title: "Harmonic Minor Modes",
    scales: ['harmonicMinor', 'locrian6', 'ionianSharp5', 'dorianSharp4', 'phrygianDominant', 'lydianSharp2', 'superLocrianBb7']
  },
  {
    title: "Melodic Minor Modes (Jazz)",
    scales: ['melodicMinor', 'dorianFlat2', 'lydianAugmented', 'lydianDominant', 'mixolydianFlat6', 'locrianNatural2', 'altered']
  },
  {
    title: "Harmonic Major Modes",
    scales: ['harmonicMajor', 'dorianFlat5', 'phrygianFlat4', 'lydianFlat3', 'mixolydianFlat2', 'lydianAugSharp2', 'locrianBb7']
  },
  {
    title: "Double Harmonic Modes",
    scales: ['doubleHarmonicMajor', 'lydianSharp2Sharp6', 'ultraphrygian', 'hungarianMinor', 'oriental', 'ionianAugSharp2', 'locrianBb3Bb7']
  },
  {
    title: "Pentatonic & Blues",
    scales: ['majorPentatonic', 'minorPentatonic', 'bluesMinor', 'bluesMajor', 'egyptian', 'manGong', 'ritusen', 'compositeBlues']
  },
  {
    title: "Japanese & East Asian",
    scales: ['hirajoshi', 'kumoi', 'inSen', 'iwato', 'yo', 'honKumoi', 'chinese', 'pyeongjo']
  },
  {
    title: "World & Exotic",
    scales: ['persian', 'arabian', 'algerian', 'todi', 'marva', 'purvi', 'bhairav', 'shri', 'pelog', 'balinese', 'hungarianMajor', 'romanianMinor', 'neapolitanMinor', 'neapolitanMajor', 'spanish8Tone']
  },
  {
    title: "Symmetrical & Avant-Garde",
    scales: ['wholeTone', 'chromatic', 'octatonicHalfWhole', 'octatonicWholeHalf', 'augmented', 'enigmatic', 'prometheus', 'prometheusNeapolitan', 'tritone', 'sixToneSymmetrical']
  },
  {
    title: "Bebop Scales",
    scales: ['bebopMajor', 'bebopMinor', 'bebopDominant', 'bebopDorian']
  }
];

export default function App() {
  const [rootNote, setRootNote] = useState('C');
  const [selectedScale, setSelectedScale] = useState('major');

  // Calculate the notes for the current selection
  const currentScaleNotes = useMemo(() => {
    const rootIndex = NOTES.indexOf(rootNote);
    const intervals = SCALE_INTERVALS[selectedScale];
    
    if (!intervals) return [];

    return intervals.map(interval => {
      // Handle intervals > 11 (for scales that span > octave or have huge jumps)
      const semitones = interval % 12; 
      const noteIndex = (rootIndex + semitones) % 12;
      return NOTE_DISPLAY[noteIndex];
    });
  }, [rootNote, selectedScale]);

  const currentDescription = SCALE_DESCRIPTIONS[selectedScale] || `${SCALE_NAMES[selectedScale]} - Explore the unique intervals of this scale.`;

  // --- MIDI Generation Logic ---
  const exportMidi = () => {
    const rootIndex = NOTES.indexOf(rootNote);
    const intervals = SCALE_INTERVALS[selectedScale];
    if (!intervals) return;

    // Base pitch: Middle C (60) adjusted by root
    const basePitch = 60 + rootIndex; 
    
    // Construct sequence of MIDI note numbers
    const midiNotes = intervals.map(interval => basePitch + interval);
    
    // Check if the scale already ends on the octave (interval 12). If not, add it for resolution.
    // Some scales in the data might go beyond 12 or include it.
    const lastInterval = intervals[intervals.length - 1];
    if (lastInterval < 12) {
      midiNotes.push(basePitch + 12);
    }

    // --- Build MIDI File (Format 0) ---
    const header = [
      0x4d, 0x54, 0x68, 0x64, // MThd
      0x00, 0x00, 0x00, 0x06, // Chunk size
      0x00, 0x00, // Format 0 (Single Track)
      0x00, 0x01, // 1 Track
      0x00, 0x80  // 128 ticks per quarter note
    ];

    const trackEvents = [];
    const velocity = 0x40; // 64 (mezzoforte)
    const noteDuration = 0x80; // 128 ticks (1 beat)

    // Helper to push Variable Length Quantity (VLQ)
    // Simplified for our specific small values (0 and 128)
    const pushVarInt = (val) => {
      if (val === 0) {
        trackEvents.push(0x00);
      } else if (val === 128) {
        // 128 encoded as VLQ is [0x81, 0x00]
        trackEvents.push(0x81, 0x00);
      } else {
         // Generic fallback (not strictly needed for this loop but good practice)
         let buffer = val & 0x7F;
         while ((val >>= 7)) {
           buffer <<= 8;
           buffer |= ((val & 0x7F) | 0x80);
         }
         while (true) {
           trackEvents.push(buffer & 0xFF);
           if (buffer & 0x80) buffer >>= 8;
           else break;
         }
      }
    };

    midiNotes.forEach(note => {
      // Note On (Delta 0)
      pushVarInt(0);
      trackEvents.push(0x90, note, velocity);

      // Note Off (Delta 128 = 1 beat later)
      pushVarInt(noteDuration);
      trackEvents.push(0x80, note, 0);
    });

    // End of Track Event
    pushVarInt(0);
    trackEvents.push(0xFF, 0x2F, 0x00);

    // Track Header
    const trackHeader = [
      0x4d, 0x54, 0x72, 0x6b, // MTrk
      (trackEvents.length >> 24) & 0xFF,
      (trackEvents.length >> 16) & 0xFF,
      (trackEvents.length >> 8) & 0xFF,
      trackEvents.length & 0xFF
    ];

    const midiFile = new Uint8Array([...header, ...trackHeader, ...trackEvents]);
    
    // Download Trigger
    const blob = new Blob([midiFile], { type: 'audio/midi' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rootNote}_${SCALE_NAMES[selectedScale].replace(/[\s\(\)]+/g, '_')}.mid`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-gradient-to-br from-[#667eea] to-[#764ba2] p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <header className="p-8 text-center border-b border-slate-100">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Music className="w-8 h-8 text-indigo-600" />
            <h1 className="text-2xl md:text-4xl font-bold text-slate-800 tracking-tight">
              Michael 9 Grant Music Explorer
            </h1>
          </div>
          <p className="text-slate-500">Master Collection: 80+ Scales from Around the World</p>
        </header>

        <div className="p-6 md:p-8 space-y-8">
          
          {/* Controls Section */}
          <div className="flex flex-col md:flex-row justify-center gap-6 items-center bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div className="w-full md:w-auto flex flex-col items-center md:items-start">
              <label className="block text-sm font-bold text-slate-600 mb-2 uppercase tracking-wide">
                Root Note
              </label>
              <div className="relative">
                <select 
                  value={rootNote}
                  onChange={(e) => setRootNote(e.target.value)}
                  className="appearance-none w-full md:w-48 px-4 py-3 bg-white border-2 border-slate-300 rounded-lg text-lg focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all cursor-pointer shadow-sm hover:border-indigo-400"
                >
                  {NOTES.map((note, index) => (
                    <option key={note} value={note}>
                      {NOTE_DISPLAY[index]}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400">
                  <Disc size={18} />
                </div>
              </div>
            </div>

            <div className="w-full md:w-auto flex flex-col items-center md:items-start">
              <label className="block text-sm font-bold text-slate-600 mb-2 uppercase tracking-wide">
                Scale Type
              </label>
              <div className="relative">
                <select 
                  value={selectedScale}
                  onChange={(e) => setSelectedScale(e.target.value)}
                  className="appearance-none w-full md:w-72 px-4 py-3 bg-white border-2 border-slate-300 rounded-lg text-lg focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all cursor-pointer shadow-sm hover:border-indigo-400"
                >
                  {SCALE_CATEGORIES.map((category) => (
                    <optgroup key={category.title} label={category.title}>
                      {category.scales.map(scaleKey => (
                        <option key={scaleKey} value={scaleKey}>
                          {SCALE_NAMES[scaleKey]}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400">
                  <div className="border-l-4 border-transparent border-t-[6px] border-t-slate-400 border-r-4"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Scale Display */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200 shadow-inner text-center relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500"></div>
            
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              <span className="text-indigo-600">{rootNote}</span> {SCALE_NAMES[selectedScale]}
            </h2>

            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
              {currentScaleNotes.map((note, index) => (
                <div 
                  key={`${note}-${index}`}
                  className="group relative"
                >
                  <div className="
                    flex items-center justify-center 
                    w-12 h-12 md:w-16 md:h-16 
                    bg-gradient-to-br from-blue-500 to-indigo-600 
                    text-white font-bold text-lg md:text-xl 
                    rounded-full shadow-lg 
                    transform transition-all duration-300 
                    hover:-translate-y-1 hover:shadow-xl hover:scale-105
                    cursor-default select-none
                  ">
                    {note}
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-medium whitespace-nowrap">
                    Tone {index + 1}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <div className="flex items-center justify-center gap-2 text-slate-500 italic bg-white/50 py-2 px-4 rounded-full border border-slate-200">
                <Info size={16} />
                <span>{currentDescription}</span>
              </div>
              
              <button 
                onClick={exportMidi}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg active:transform active:scale-95"
              >
                <Download size={18} />
                Export MIDI
              </button>
            </div>
          </div>

          {/* Scales Grid */}
          <div>
            <h3 className="text-xl font-bold text-slate-700 mb-6 border-b pb-2">Browse Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {SCALE_CATEGORIES.map((category) => (
                <div key={category.title} className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-slate-50 px-5 py-3 border-b border-slate-100 border-l-4 border-l-indigo-500">
                    <h4 className="font-bold text-slate-700">{category.title}</h4>
                  </div>
                  <ul className="divide-y divide-slate-100 max-h-60 overflow-y-auto custom-scrollbar">
                    {category.scales.map(scaleKey => (
                      <li 
                        key={scaleKey}
                        onClick={() => setSelectedScale(scaleKey)}
                        className={`
                          px-5 py-2.5 cursor-pointer text-sm font-medium transition-colors duration-200 flex items-center justify-between group
                          ${selectedScale === scaleKey ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600 hover:pl-6'}
                        `}
                      >
                        {SCALE_NAMES[scaleKey]}
                        {selectedScale === scaleKey && <div className="w-2 h-2 rounded-full bg-indigo-500"></div>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        <footer className="bg-slate-50 border-t border-slate-100 p-6 text-center text-slate-400 text-sm">
          <p>Michael 9 Grant Music Scales Explorer © {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}