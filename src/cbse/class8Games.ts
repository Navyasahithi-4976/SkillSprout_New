import type { GameDef } from './class6Games';

// Unique Class 8 CBSE games (no repetition from Class 6/7). Mechanics skew a bit more advanced.
export const class8Games: Record<string, GameDef[]> = {
  science: [
    {
      id: 'virtual-farm-simulator',
      subject: 'science',
      chapter: 'Crop Production & Management',
      title: 'Virtual Farm Simulator',
      type: 'simulation',
      description: 'Virtually plough, sow, irrigate, and harvest; wrong steps lead to crop loss.',
      howToPlay: 'Follow correct sequence: plough → sow → water/irrigate → weed → harvest → store. Incorrect steps reduce yield.',
      learningOutcome: 'Understands agricultural practices and crop cycles.'
    },
    {
      id: 'force-tug-of-war',
      subject: 'science',
      chapter: 'Force & Pressure',
      title: 'Force Tug-of-War',
      type: 'strategy',
      description: 'Multiplayer vector-based tug-of-war using correct force application.',
      howToPlay: 'Choose magnitude/direction of applied forces; coordinate with team to balance or overpower the opponent.',
      learningOutcome: 'Learns balanced vs unbalanced forces and pressure concepts.'
    },
    {
      id: 'cell-explorer',
      subject: 'science',
      chapter: 'Cell – Structure & Functions',
      title: 'Cell Explorer',
      type: 'story',
      description: 'Navigate a virtual cell and identify organelles with their functions.',
      howToPlay: 'Click organelles (nucleus, mitochondria, ribosome, etc.) to match with roles; complete a cell passport.',
      learningOutcome: 'Reinforces organelle identification and functions.'
    },
    {
      id: 'friction-lab-puzzle',
      subject: 'science',
      chapter: 'Friction',
      title: 'Friction Lab Puzzle',
      type: 'puzzle',
      description: 'Drag materials over surfaces; predict/test which moves fastest.',
      howToPlay: 'Try wood/metal/rubber over ice/rough/cloth; predict outcomes, then test and compare times.',
      learningOutcome: 'Explores effects of friction in daily life.'
    },
  ],
  mathematics: [
    {
      id: 'equation-escape-room',
      subject: 'mathematics',
      chapter: 'Linear Equations in One Variable',
      title: 'Equation Escape Room',
      type: 'puzzle',
      description: 'Solve equations to unlock doors and progress through levels.',
      howToPlay: 'Isolate variable step-by-step; incorrect moves lock hints, correct solutions unlock rooms.',
      learningOutcome: 'Strengthens algebraic problem-solving with linear equations.'
    },
    {
      id: 'shape-builder-3d',
      subject: 'mathematics',
      chapter: 'Mensuration',
      title: '3D Shape Builder',
      type: 'sandbox',
      description: 'Construct cubes, cones, and cylinders, then compute SA/Volume.',
      howToPlay: 'Drag primitives to build a model; calculate surface area and volume to proceed.',
      learningOutcome: 'Understands mensuration formulas in 3D contexts.'
    },
    {
      id: 'statistics-detective',
      subject: 'mathematics',
      chapter: 'Data Handling',
      title: 'Statistics Detective',
      type: 'investigation',
      description: 'Analyze data sets to answer questions and solve mysteries.',
      howToPlay: 'Compute mean/median/mode, interpret charts, and solve case prompts.',
      learningOutcome: 'Applies descriptive statistics and probability basics.'
    },
    {
      id: 'number-factory',
      subject: 'mathematics',
      chapter: 'Factorisation',
      title: 'Number Factory',
      type: 'lab',
      description: 'Break numbers into factors and rebuild them into equations.',
      howToPlay: 'Factorize expressions/numbers, then assemble them to activate machines.',
      learningOutcome: 'Practices algebraic factorisation.'
    },
  ],
  'social-science': [
    {
      id: 'tribal-resistance-roleplay',
      subject: 'social-science',
      chapter: 'Colonialism & Tribal Societies',
      title: 'Tribal Resistance Roleplay',
      type: 'role-play',
      description: 'Play as tribal leaders resisting colonial policies.',
      howToPlay: 'Navigate policies and choose resistance strategies; review outcomes and sources.',
      learningOutcome: 'Learns resistance strategies and historical struggles.'
    },
    {
      id: 'resource-management-tycoon',
      subject: 'social-science',
      chapter: 'Resources & Development',
      title: 'Resource Management Tycoon',
      type: 'strategy',
      description: 'Manage water, forests, and minerals in a city-building simulation.',
      howToPlay: 'Allocate resources sustainably; respond to events like drought or overuse.',
      learningOutcome: 'Understands sustainable resource use.'
    },
    {
      id: 'lawmakers-debate',
      subject: 'social-science',
      chapter: 'The Indian Constitution',
      title: 'Lawmakers’ Debate',
      type: 'debate',
      description: 'Roleplay as framers of the Constitution and vote on laws.',
      howToPlay: 'Debate constitutional principles and pass provisions; reflect on rights/federalism.',
      learningOutcome: 'Learns core constitutional principles.'
    },
    {
      id: 'revolt-1857-quest',
      subject: 'social-science',
      chapter: 'Freedom Struggle – Revolt of 1857',
      title: 'Revolt of 1857 Quest',
      type: 'project',
      description: 'Trace causes, leaders, and events to build an interactive timeline.',
      howToPlay: 'Collect sources, arrange timeline events, and answer reflection prompts.',
      learningOutcome: 'Understands significance of the 1857 revolt.'
    },
  ],
  english: [
    { id: 'parts-of-speech-quiz8', subject: 'english', chapter: 'Grammar: Parts of Speech', title: 'Syntax Sprint', type: 'quiz', description: 'Timed challenges to tag parts of speech in sentences.', howToPlay: 'Select tags quickly, maintain streaks for bonus.', learningOutcome: 'Improves grammatical identification speed and accuracy.' },
    { id: 'narrative-story-lab', subject: 'english', chapter: 'Narrative Writing', title: 'Story Lab', type: 'story', description: 'Assemble plot, character, and setting to craft narratives.', howToPlay: 'Drag prompt cards to build a story; reflect on theme and POV.', learningOutcome: 'Builds narrative structure and coherence.' },
  ],
  hindi: [
    { id: 'vyakaran-samasa-lab', subject: 'hindi', chapter: 'समास', title: 'समास प्रयोगशाला', type: 'lab', description: 'समास के भेद पहचानें और शब्द-निर्माण करें।', howToPlay: 'दिए शब्दों से उचित समास बनाएं और उदाहरण दें।', learningOutcome: 'समास के प्रकार व गठन में दक्षता।' },
    { id: 'pathya-bodh-quiz8', subject: 'hindi', chapter: 'पाठ्य बोध', title: 'पठन कक्ष', type: 'quiz', description: 'गद्यांश आधारित प्रश्नों का उत्तर दें।', howToPlay: 'समयसापेक्ष प्रश्न; सन्दर्भ-संगत उत्तर चुनें।', learningOutcome: 'पठन–बोध और सन्दर्भानुसार उत्तर।' },
  ],
};
