export type GameDef = {
  id: string;
  subject: 'science' | 'mathematics' | 'social-science' | 'english' | 'hindi' | 'sanskrit';
  chapter: string;
  title: string; // game title
  type:
    | 'card'
    | 'drag-drop'
    | 'simulation'
    | 'puzzle'
    | 'role-play'
    | 'board'
    | 'story'
    | 'quiz'
    // Additional types for higher classes (e.g., Class 7+) to avoid repetition
    | 'lab'
    | 'debate'
    | 'investigation'
    | 'strategy'
    | 'escape'
    | 'sandbox'
    | 'project'
    | 'simulation-advanced';
  description: string;
  howToPlay: string;
  learningOutcome: string;
};

export const class6Games: Record<string, GameDef[]> = {
  science: [
    {
      id: 'food-detective',
      subject: 'science',
      chapter: 'Food – Where Does It Come From?',
      title: 'Food Detective',
      type: 'card',
      description: 'Match food items to their plant/animal sources in a memory card game.',
      howToPlay: 'Flip two cards at a time to find a correct food–source pair. Streaks earn bonus points.',
      learningOutcome: 'Differentiates plant vs animal food sources with examples.'
    },
    {
      id: 'nutrient-ninja',
      subject: 'science',
      chapter: 'Components of Food',
      title: 'Nutrient Ninja',
      type: 'drag-drop',
      description: 'Classify foods by nutrient groups and assemble a balanced plate.',
      howToPlay: 'Drag food items into nutrient buckets and hit balance targets to fill the health meter.',
      learningOutcome: 'Identifies key nutrients and understands balanced diet composition.'
    },
    {
      id: 'separation-lab',
      subject: 'science',
      chapter: 'Separation of Substances',
      title: 'Separation Lab',
      type: 'simulation',
      description: 'Choose correct separation methods for different mixtures.',
      howToPlay: 'Simulate winnowing, sieving, handpicking, magnet, filtration, evaporation on given mixtures.',
      learningOutcome: 'Maps separation technique to mixture type and explains reasoning.'
    },
    {
      id: 'shadow-architect',
      subject: 'science',
      chapter: 'Light, Shadows and Reflections',
      title: 'Shadow Architect',
      type: 'puzzle',
      description: 'Manipulate light and objects to match target shadows.',
      howToPlay: 'Move torch/object/screen to achieve size/shape goals; choose opaque/translucent/transparent objects.',
      learningOutcome: 'Understands shadows, reflection basics, and material properties.'
    }
  ],
  mathematics: [
    {
      id: 'number-builder',
      subject: 'mathematics',
      chapter: 'Knowing Our Numbers',
      title: 'Number Builder',
      type: 'puzzle',
      description: 'Construct numbers from digit tiles with place value rules.',
      howToPlay: 'Arrange digits under constraints; check Indian vs International naming.',
      learningOutcome: 'Strengthens place-value understanding and naming conventions.'
    },
    {
      id: 'fraction-bridge',
      subject: 'mathematics',
      chapter: 'Fractions',
      title: 'Fraction Bridge',
      type: 'puzzle',
      description: 'Build a bridge using equivalent and target-sum fraction planks.',
      howToPlay: 'Place fraction planks that are equivalent or add up to the target to advance.',
      learningOutcome: 'Compares, simplifies, and adds fractions.'
    },
    {
      id: 'decimal-dash',
      subject: 'mathematics',
      chapter: 'Decimals',
      title: 'Decimal Dash',
      type: 'board',
      description: 'Race along number lines by placing decimals correctly.',
      howToPlay: 'Position decimals, rounding, and ordering challenges provide speed boosts.',
      learningOutcome: 'Visualizes decimals on number lines; practices rounding and ordering.'
    },
    {
      id: 'shape-scout',
      subject: 'mathematics',
      chapter: 'Basic Geometrical Ideas',
      title: 'Shape Scout',
      type: 'story',
      description: 'Label geometry objects hidden in an illustrated city map.',
      howToPlay: 'Identify points, segments, rays, polygons, and circles embedded in scenes.',
      learningOutcome: 'Recognizes geometry terms and properties in context.'
    }
  ],
  'social-science': [
    {
      id: 'orbit-orchestrator',
      subject: 'social-science',
      chapter: 'The Earth in the Solar System',
      title: 'Orbit Orchestrator',
      type: 'board',
      description: 'Move around a solar-system board answering astronomy questions.',
      howToPlay: 'Answer rotation/revolution quizzes; special squares trigger mini-challenges.',
      learningOutcome: 'Identifies solar system parts and Earth’s motion.'
    },
    {
      id: 'early-settler',
      subject: 'social-science',
      chapter: 'From Hunting–Gathering to Growing Food',
      title: 'Early Settler',
      type: 'role-play',
      description: 'Role-play the shift from gathering to agriculture via choices.',
      howToPlay: 'Decide on shelter, food, tools, and domestication with feedback on outcomes.',
      learningOutcome: 'Understands transition to agriculture and settlement growth.'
    },
    {
      id: 'civic-council',
      subject: 'social-science',
      chapter: 'What is Government?',
      title: 'Civic Council',
      type: 'simulation',
      description: 'Allocate budgets to public services and respond to events.',
      howToPlay: 'Distribute resources to sanitation, water, health, roads; handle random events.',
      learningOutcome: 'Explains roles of government and trade-offs in public policy.'
    },
    {
      id: 'map-maker-lab',
      subject: 'social-science',
      chapter: 'Maps',
      title: 'Map Maker Lab',
      type: 'drag-drop',
      description: 'Build and read maps with scale, symbols, and direction.',
      howToPlay: 'Place symbols, set scale, add legend, then answer interpretation tasks.',
      learningOutcome: 'Reads and creates maps accurately.'
    }
  ],
  english: [
    {
      id: 'elfs-dilemma',
      subject: 'english',
      chapter: "Who Did Patrick’s Homework?",
      title: "Elf’s Dilemma",
      type: 'story',
      description: 'Sequence story tiles and fill cloze to grasp plot and moral.',
      howToPlay: 'Reorder events and answer cloze questions; optional dialogue→reported-speech task.',
      learningOutcome: 'Improves story sequencing and comprehension.'
    },
    {
      id: 'mission-brief',
      subject: 'english',
      chapter: 'An Indian-American Woman in Space: Kalpana Chawla',
      title: 'Mission Brief',
      type: 'quiz',
      description: 'Info scavenger hunt across short panels about Kalpana Chawla.',
      howToPlay: 'Scan panels to answer who/what/when/why/how; produce a mission log line.',
      learningOutcome: 'Builds factual comprehension and summarization.'
    },
    {
      id: 'grammar-garden',
      subject: 'english',
      chapter: 'Nouns and Pronouns',
      title: 'Grammar Garden',
      type: 'drag-drop',
      description: 'Sort words by noun types and match pronouns to antecedents.',
      howToPlay: 'Drag words into noun categories; pronoun–antecedent match mini-rounds.',
      learningOutcome: 'Identifies noun categories and proper pronoun use.'
    },
    {
      id: 'moral-maze',
      subject: 'english',
      chapter: "Taro’s Reward",
      title: 'Moral Maze',
      type: 'role-play',
      description: 'Choice-based scenarios reflecting honesty, kindness, diligence.',
      howToPlay: 'Select actions; a moral meter reflects decisions; reflect with prompts.',
      learningOutcome: 'Interprets theme, motives, and moral lessons.'
    }
  ],
  hindi: [
    {
      id: 'shabd-bagh',
      subject: 'hindi',
      chapter: 'संज्ञा और सर्वनाम',
      title: 'शब्द बाग़',
      type: 'drag-drop',
      description: 'शब्द-कार्ड्स को संज्ञा/सर्वनाम के रूप में वर्गीकृत करें।',
      howToPlay: 'संज्ञा के भेद और सर्वनाम-पूर्ववर्ती मिलान राउंड्स।',
      learningOutcome: 'संज्ञा के भेद और सर्वनाम उपयोग की समझ।'
    },
    {
      id: 'roop-parivartak',
      subject: 'hindi',
      chapter: 'वचन और लिंग',
      title: 'रूप परिवर्तक',
      type: 'quiz',
      description: 'एकवचन→बहुवचन/लिंग परिवर्तन अभ्यास।',
      howToPlay: 'समय-सीमा में सही रूप चुनें।',
      learningOutcome: 'वचन-लिंग परिवर्तन नियमों का अभ्यास।'
    },
    {
      id: 'arth-anveshak',
      subject: 'hindi',
      chapter: 'पठन–बोध (गद्य/काव्य)',
      title: 'अर्थ अन्वेषक',
      type: 'story',
      description: 'अनुच्छेद/काव्यांश पढ़कर प्रश्नों का उत्तर दें।',
      howToPlay: 'पर्याय/विलोम/मुहावरे पहचानें; मुख्य भाव चुनें।',
      learningOutcome: 'पठन–बोध और शब्द-भंडार में सुधार।'
    },
    {
      id: 'shabd-mela',
      subject: 'hindi',
      chapter: 'समानार्थी/विलोम/मुहावरे',
      title: 'शब्द मेला',
      type: 'card',
      description: 'कार्ड-पेयर मिलान: पर्याय, विलोम, मुहावरे–अर्थ।',
      howToPlay: 'समयसापेक्ष राउंड्स और बोनस प्रश्न।',
      learningOutcome: 'शब्द-ज्ञान और मुहावरे का प्रयोग।'
    }
  ]
};
