import type { GameDef } from './class6Games';

// Class 7 CBSE game ideas with unique mechanics (avoid repeating Class 6 types per subject)
// We purposely use different `type` values than Class 6 for each subject.

export const class7Games: Record<string, GameDef[]> = {
  science: [
    {
      id: 'fibre-fabric-lab',
      subject: 'science',
      chapter: 'Fibre to Fabric',
      title: 'Fibre & Fabric Lab',
      type: 'lab',
      description: 'Virtual lab to test fibre properties (strength, water absorption, burning behaviour).',
      howToPlay: 'Perform tests on samples (cotton, wool, silk, nylon) and record observations to classify fibres.',
      learningOutcome: 'Differentiates natural vs synthetic fibres using observable properties.'
    },
    {
      id: 'heat-thermometer-investigation',
      subject: 'science',
      chapter: 'Heat',
      title: 'Thermometer Investigation',
      type: 'investigation',
      description: 'Investigate conduction, convection, and radiation using interactive setups.',
      howToPlay: 'Arrange materials and track temperature changes on thermometers to infer heat transfer modes.',
      learningOutcome: 'Explains conduction/convection/radiation with evidence from experiments.'
    },
    {
      id: 'acids-bases-salts-escape',
      subject: 'science',
      chapter: 'Acids, Bases and Salts',
      title: 'Indicator Escape Room',
      type: 'escape',
      description: 'Solve indicator puzzles to unlock a lab: litmus, turmeric, china rose, phenolphthalein.',
      howToPlay: 'Use correct indicators for unknown solutions; deduce acid/base/neutral to open locks.',
      learningOutcome: 'Identifies acid/base nature using appropriate indicators and reasoning.'
    },
    {
      id: 'physical-changes-sandbox',
      subject: 'science',
      chapter: 'Physical and Chemical Changes',
      title: 'Change Sandbox',
      type: 'sandbox',
      description: 'Try actions (melting, dissolving, rusting, burning) and classify change types with justification.',
      howToPlay: 'Trigger changes in a sandbox world; classify as physical/chemical with evidence panels.',
      learningOutcome: 'Distinguishes physical vs chemical changes by reversibility and new substance formation.'
    }
  ],
  mathematics: [
    {
      id: 'integers-strategy-duel',
      subject: 'mathematics',
      chapter: 'Integers',
      title: 'Integer Strategy Duel',
      type: 'strategy',
      description: 'Two-player style tactical board where moves add/subtract integers to hit goals.',
      howToPlay: 'Choose moves to reach a target sum first; negative moves and power-ups create trade-offs.',
      learningOutcome: 'Fluency with integer operations and strategic planning under constraints.'
    },
    {
      id: 'fractions-and-decimals-project',
      subject: 'mathematics',
      chapter: 'Fractions and Decimals',
      title: 'Cafeteria Project',
      type: 'project',
      description: 'Plan a cafeteria menu using quantities in fractions/decimals and compute bills.',
      howToPlay: 'Pick recipes, scale quantities, compute total costs and change accurately.',
      learningOutcome: 'Applies fraction/decimal arithmetic in realistic budgeting contexts.'
    },
    {
      id: 'simple-equations-lab',
      subject: 'mathematics',
      chapter: 'Simple Equations',
      title: 'Equation Balancer Lab',
      type: 'lab',
      description: 'Manipulate pan-balance visuals to form and solve simple linear equations.',
      howToPlay: 'Add/remove equal weights both sides to isolate the variable and verify solutions.',
      learningOutcome: 'Builds conceptual understanding of maintaining equality to solve equations.'
    },
    {
      id: 'lines-and-angles-investigation',
      subject: 'mathematics',
      chapter: 'Lines and Angles',
      title: 'Angle Detective',
      type: 'investigation',
      description: 'Investigate vertically opposite, alternate, and corresponding angles with sliders.',
      howToPlay: 'Move parallel lines and transversals to observe invariants; answer deduction challenges.',
      learningOutcome: 'Infers angle relationships and uses them to find unknown angles.'
    }
  ],
  'social-science': [
    {
      id: 'environment-debate',
      subject: 'social-science',
      chapter: 'Environment',
      title: 'Environment Debate',
      type: 'debate',
      description: 'Structured debate on development vs conservation with evidence cards.',
      howToPlay: 'Pick stance, select evidence cards, counter the opponent; judge gives feedback.',
      learningOutcome: 'Evaluates multiple perspectives using facts; builds argumentation skills.'
    },
    {
      id: 'new-kings-investigation',
      subject: 'social-science',
      chapter: 'New Kings and Kingdoms',
      title: 'Dynasty Investigation',
      type: 'investigation',
      description: 'Analyze inscriptions/coins to infer rulers’ achievements and timelines.',
      howToPlay: 'Match sources to dynasties and build a chronological map with evidence.',
      learningOutcome: 'Uses sources to reconstruct historical narratives and timelines.'
    },
    {
      id: 'markets-around-us-strategy',
      subject: 'social-science',
      chapter: 'Markets Around Us',
      title: 'Market Manager',
      type: 'strategy',
      description: 'Manage a small shop: sourcing, pricing, credit, and supply-demand events.',
      howToPlay: 'React to events (festival, rain, transport delay) and maintain profit ethically.',
      learningOutcome: 'Understands market roles, supply-demand, and ethical practices.'
    },
    {
      id: 'human-environment-interactions-project',
      subject: 'social-science',
      chapter: 'Human–Environment Interactions — Tropics and Subtropics',
      title: 'Geo Field Project',
      type: 'project',
      description: 'Create a mini-report on a tropical/subtropical region with maps and climate graphs.',
      howToPlay: 'Assemble data cards to complete a region dossier and present findings.',
      learningOutcome: 'Interprets climate graphs, maps, and human activities in regions.'
    }
  ],
  english: [
    {
      id: 'three-questions-investigation',
      subject: 'english',
      chapter: 'Three Questions',
      title: 'Council Investigation',
      type: 'investigation',
      description: 'Investigate scenes to answer the king’s three questions with textual evidence.',
      howToPlay: 'Select quotes/evidence to support answers; reflect on theme and moral.',
      learningOutcome: 'Cites textual evidence for interpretive questions.'
    },
    {
      id: 'the-squirrel-debate',
      subject: 'english',
      chapter: 'The Squirrel (Poem)',
      title: 'Poetry Debate',
      type: 'debate',
      description: 'Debate tone/theme interpretations based on figurative language cues.',
      howToPlay: 'Select figures of speech and defend an interpretation against counter-claims.',
      learningOutcome: 'Recognizes figurative language and supports an interpretation.'
    },
    {
      id: 'grammar-transform-lab',
      subject: 'english',
      chapter: 'Active and Passive Voice',
      title: 'Transform Lab',
      type: 'lab',
      description: 'Convert sentences between active and passive voice with instant feedback.',
      howToPlay: 'Drag subject/object/verb chips to form correct transformations and check.',
      learningOutcome: 'Understands structure differences and applies correct transformations.'
    },
    {
      id: 'writing-escape',
      subject: 'english',
      chapter: 'Formal Letter Writing',
      title: 'Letter Escape',
      type: 'escape',
      description: 'Unlock letter sections (sender, date, subject, body, closing) by fixing mistakes.',
      howToPlay: 'Identify and correct errors to reveal the next section; submit a final polished letter.',
      learningOutcome: 'Applies formal letter format and tone effectively.'
    }
  ],
  hindi: [
    {
      id: 'vyakaran-lab-sandhi',
      subject: 'hindi',
      chapter: 'संधि',
      title: 'संधि प्रयोगशाला',
      type: 'lab',
      description: 'संधि के भेदों के उदाहरणों पर इंटरैक्टिव प्रयोग।',
      howToPlay: 'शब्दों के मेल से संधि पहचानें और नियम लागू करें।',
      learningOutcome: 'संधि भेद और नियमों का प्रयोगात्मक ज्ञान।'
    },
    {
      id: 'muhavare-debate',
      subject: 'hindi',
      chapter: 'मुहावरे और लोकोक्तियाँ',
      title: 'अभिव्यक्ति बहस',
      type: 'debate',
      description: 'विभिन्न मुहावरों के प्रयोग पर सन्दर्भानुकूल बहस।',
      howToPlay: 'स्थितियाँ चुनें और उपयुक्त मुहावरे के पक्ष में तर्क दें।',
      learningOutcome: 'मुहावरों/लोकोक्तियों का सटीक और सन्दर्भानुकूल प्रयोग।'
    },
    {
      id: 'anuchhed-project',
      subject: 'hindi',
      chapter: 'अनुच्छेद लेखन',
      title: 'अनुच्छेद परियोजना',
      type: 'project',
      description: 'दिए गए बिंदुओं पर व्यवस्थित अनुच्छेद तैयार करें।',
      howToPlay: 'विचार-कार्ड्स व्यवस्थित कर मसौदा लिखें; संशोधित कर अंतिम रूप दें।',
      learningOutcome: 'सुसंगत, स्पष्ट, और उद्देश्यपूर्ण लेखन।'
    },
    {
      id: 'kavya-investigation',
      subject: 'hindi',
      chapter: 'पद्यांश व्याख्या',
      title: 'काव्य अन्वेषण',
      type: 'investigation',
      description: 'काव्यांश से भाव, अलंकार, और संदेश खोजें।',
      howToPlay: 'प्रश्नों के उत्तर हेतु काव्यांश से प्रमाण चुनें।',
      learningOutcome: 'काव्य-विश्लेषण और प्रमाण-आधारित व्याख्या।'
    }
  ]
};
