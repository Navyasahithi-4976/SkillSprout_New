import type { GameDef } from './class6Games';

export const class9Games: Record<string, GameDef[]> = {
  science: [
    {
      id: 'state-changer-lab',
      subject: 'science',
      chapter: 'Matter in Our Surroundings',
      title: 'State Changer Lab',
      type: 'lab',
      description: 'Drag substances (ice, water, steam) into heating/cooling chambers to observe state changes.',
      howToPlay: 'Use heaters/coolers to convert solid↔liquid↔gas; record observations on temperature and latent heat.',
      learningOutcome: 'Understands solid–liquid–gas transitions and related concepts.'
    },
    {
      id: 'speed-racer',
      subject: 'science',
      chapter: 'Motion',
      title: 'Speed Racer',
      type: 'simulation',
      description: 'Drive a car on a virtual track; calculate speed, distance, and time to reach checkpoints.',
      howToPlay: 'Set u, a, and t; compute s = ut + ½at² to hit checkpoints efficiently; adjust strategy per lap.',
      learningOutcome: 'Practices motion equations and relationships among s, u, v, a, t.'
    },
    {
      id: 'wave-creator',
      subject: 'science',
      chapter: 'Sound',
      title: 'Wave Creator',
      type: 'simulation',
      description: 'Adjust frequency and amplitude to create sounds; match given waveforms.',
      howToPlay: 'Use sliders for f and A; compare produced wave with a target; unlock badges for perfect matches.',
      learningOutcome: 'Learns pitch (frequency), loudness (amplitude), and wave properties.'
    },
    {
      id: 'microscope-explorer',
      subject: 'science',
      chapter: 'Tissues',
      title: 'Microscope Explorer',
      type: 'investigation',
      description: 'Virtual microscope to identify plant/animal tissues by shape and function.',
      howToPlay: 'Zoom and pan slides; identify tissues (parenchyma, sclerenchyma, epithelial, muscle, nervous) via prompts.',
      learningOutcome: 'Differentiates tissue types and their functions.'
    },
  ],
  mathematics: [
    {
      id: 'polynomial-battle',
      subject: 'mathematics',
      chapter: 'Polynomials',
      title: 'Polynomial Battle',
      type: 'strategy',
      description: 'Solve polynomial equations to win duels against AI opponents.',
      howToPlay: 'Factor and find roots under time pressure; correct answers deal damage to the opponent.',
      learningOutcome: 'Practices factorisation and roots of polynomials.'
    },
    {
      id: 'treasure-hunt-grid',
      subject: 'mathematics',
      chapter: 'Coordinate Geometry',
      title: 'Treasure Hunt Grid',
      type: 'puzzle',
      description: 'Find treasure by plotting coordinates correctly on a grid.',
      howToPlay: 'Plot ordered pairs to reveal the path; avoid traps by correct quadrant and axis understanding.',
      learningOutcome: 'Strengthens coordinate plotting and quadrant concepts.'
    },
    {
      id: 'survey-simulator',
      subject: 'mathematics',
      chapter: 'Statistics',
      title: 'Survey Simulator',
      type: 'project',
      description: 'Collect virtual survey data, create graphs, and analyze them.',
      howToPlay: 'Generate a sample, build bar graphs/histograms, compute mean/median/mode, and answer queries.',
      learningOutcome: 'Applies descriptive statistics and graphical representation.'
    },
    {
      id: 'triangle-proof-quest',
      subject: 'mathematics',
      chapter: 'Triangles',
      title: 'Triangle Proof Quest',
      type: 'investigation',
      description: 'Solve congruency and similarity proofs to progress in a quest.',
      howToPlay: 'Select reasons (SSS, SAS, ASA, RHS) and steps in order; unlock next stage upon valid proof.',
      learningOutcome: 'Strengthens geometric proof skills and theorem application.'
    },
  ],
  'social-science': [
    {
      id: 'revolution-roleplay',
      subject: 'social-science',
      chapter: 'History: French Revolution',
      title: 'Revolution Roleplay',
      type: 'role-play',
      description: 'Play as peasants, nobles, or revolutionaries making decisions.',
      howToPlay: 'Choose actions under constraints across phases; outcomes change based on alliances and resources.',
      learningOutcome: 'Understands causes and consequences of the French Revolution.'
    },
    {
      id: 'map-explorer-india',
      subject: 'social-science',
      chapter: 'Geography: India – Size & Location',
      title: 'Map Explorer',
      type: 'drag-drop',
      description: 'Drag states, neighbors, and latitude/longitude lines on an interactive map.',
      howToPlay: 'Place labels accurately; complete challenges on boundaries and coordinates.',
      learningOutcome: 'Learns India’s geography basics.'
    },
    {
      id: 'democracy-builder',
      subject: 'social-science',
      chapter: 'Civics: Democracy in the Contemporary World',
      title: 'Democracy Builder',
      type: 'strategy',
      description: 'Build a country by choosing democratic/non-democratic rules; see outcomes.',
      howToPlay: 'Pick institutions and rules; observe consequences on rights, stability, and growth.',
      learningOutcome: 'Compares democracy and dictatorship via simulated outcomes.'
    },
    {
      id: 'village-economy-simulator',
      subject: 'social-science',
      chapter: 'Economics: The Story of Village Palampur',
      title: 'Village Economy Simulator',
      type: 'simulation',
      description: 'Manage land, labor, and capital in a farming village economy.',
      howToPlay: 'Allocate inputs across rabi/kharif cycles; handle credit and yields; keep sustainability in mind.',
      learningOutcome: 'Learns factors of production and basic rural economics.'
    },
  ],
  english: [
    { id: 'grammar-tenses-quiz9', subject: 'english', chapter: 'Tenses', title: 'Tense Trainer', type: 'quiz', description: 'Timed drills converting and choosing correct tenses.', howToPlay: 'Answer within time; streaks earn bonus.', learningOutcome: 'Accuracy with tense forms and agreement.' },
    { id: 'story-analysis-invest9', subject: 'english', chapter: 'Prose Analysis', title: 'Evidence Investigator', type: 'investigation', description: 'Cite evidence to support interpretations.', howToPlay: 'Select quotes for claims; receive feedback.', learningOutcome: 'Supports analysis with textual evidence.' },
  ],
  hindi: [
    { id: 'kriya-lab9', subject: 'hindi', chapter: 'क्रिया और उसके भेद', title: 'क्रिया प्रयोगशाला', type: 'lab', description: 'वाक्यों में क्रिया पहचानें और रूप-भेद करें।', howToPlay: 'वाक्यों से क्रिया चुनें, काल/वाच्य के अनुसार रूप बदलें।', learningOutcome: 'क्रिया-रूप और प्रयोग में दक्षता।' },
    { id: 'patra-lekhan-project9', subject: 'hindi', chapter: 'पत्र लेखन', title: 'पत्र परियोजना', type: 'project', description: 'औपचारिक/अनौपचारिक पत्र लिखें और सुधारें।', howToPlay: 'तत्व पहचानें, मसौदा लिखें, प्रतिपुष्टि से सुधारें।', learningOutcome: 'पत्र-लेखन प्रारूप और शैली।' },
  ],
};
