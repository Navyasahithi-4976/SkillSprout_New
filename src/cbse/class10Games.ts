import type { GameDef } from './class6Games';

export const class10Games: Record<string, GameDef[]> = {
  science: [
    { id: 'electricity-lab10', subject: 'science', chapter: 'Electricity', title: 'Circuit Analyzer', type: 'lab', description: 'Build series/parallel circuits and compute equivalent resistance and power.', howToPlay: 'Drag components, measure current/voltage, compare with Ohm’s law.', learningOutcome: 'Applies Ohm’s law and equivalent resistance rules; interprets power relations.' },
    { id: 'refraction-sim10', subject: 'science', chapter: 'Light—Reflection and Refraction', title: 'Refraction Studio', type: 'simulation', description: 'Simulate refraction, total internal reflection, and lens imaging.', howToPlay: 'Change mediums/angles; observe ray diagrams and image properties.', learningOutcome: 'Understands Snell’s law, refractive index, images in lenses.' },
  ],
  mathematics: [
    { id: 'quadratic-roots10', subject: 'mathematics', chapter: 'Quadratic Equations', title: 'Roots Explorer', type: 'investigation', description: 'Explore discriminant effects on nature of roots with graphs.', howToPlay: 'Adjust coefficients, analyze intersections with x-axis and D values.', learningOutcome: 'Connects discriminant and graph with nature of roots.' },
    { id: 'ap-sum-project10', subject: 'mathematics', chapter: 'Arithmetic Progressions', title: 'AP Planner', type: 'project', description: 'Design saving plans using AP sums.', howToPlay: 'Set a,d,n and compute total; match real contexts.', learningOutcome: 'Applies AP nth term and sum formulas to scenarios.' },
  ],
  'social-science': [
    { id: 'nationalism-india-role10', subject: 'social-science', chapter: 'Nationalism in India', title: 'Freedom Quest', type: 'role-play', description: 'Navigate movements, strategies, and outcomes.', howToPlay: 'Choose actions (non-cooperation, civil disobedience) within constraints.', learningOutcome: 'Understands phases and strategies of the national movement.' },
    { id: 'resources-project10', subject: 'social-science', chapter: 'Resources and Development', title: 'Resource Atlas', type: 'project', description: 'Build an atlas of Indian resources and sustainable use.', howToPlay: 'Place resource tags, plan conservation and utilization.', learningOutcome: 'Maps resources and sustainability measures.' },
  ],
  english: [
    { id: 'reported-speech-lab10', subject: 'english', chapter: 'Reported Speech', title: 'Reporter Lab', type: 'lab', description: 'Convert direct↔indirect speech with context rules.', howToPlay: 'Rearrange subject/tense/pronoun elements to transform correctly.', learningOutcome: 'Applies accurate reported speech transformations.' },
    { id: 'literary-devices-invest10', subject: 'english', chapter: 'Poetic Devices', title: 'Device Detective', type: 'investigation', description: 'Identify metaphors, similes, alliteration, personification.', howToPlay: 'Highlight lines and tag the device; justify selection.', learningOutcome: 'Recognizes and justifies poetic devices in context.' },
  ],
  hindi: [
    { id: 'vakya-rupantar10', subject: 'hindi', chapter: 'वाक्य रूपांतरण', title: 'वाक्य प्रयोगशाला', type: 'lab', description: 'सक्रिय↔निष्क्रिय, वाच्य/काल परिवर्तन अभ्यास।', howToPlay: 'टाइल्स खींचकर सही वाक्य रूप बनाएं।', learningOutcome: 'वाक्य-रूपांतरण नियमों का प्रयोग।' },
    { id: 'anuchhed-yojana10', subject: 'hindi', chapter: 'अनुच्छेद लेखन', title: 'विचार योजना', type: 'project', description: 'दिए गए विषयों पर सुसंगत अनुच्छेद बनाएं।', howToPlay: 'बिंदु-कार्ड्स व्यवस्थित कर मसौदा और अंतिम रूप तैयार करें।', learningOutcome: 'सुसंगत और उद्देश्यपूर्ण लेखन।' },
  ],
};
