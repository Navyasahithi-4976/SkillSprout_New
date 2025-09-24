import type { GameDef } from './class6Games';

// Unique Class 12 CBSE games (no repetition with lower classes)
export const class12Games: Record<string, GameDef[]> = {
  science: [
    { id: 'electrostatics-sim12', subject: 'science', chapter: 'Physics: Electrostatics', title: 'Field Mapper', type: 'simulation-advanced', description: 'Place charges to visualize field lines and potentials.', howToPlay: 'Arrange point charges, probe field strength, draw equipotentials.', learningOutcome: 'Understands superposition, field lines, and potential.' },
    { id: 'organic-reaction-mechanisms12', subject: 'science', chapter: 'Chemistry: Organic Reaction Mechanisms', title: 'Mechanism Builder', type: 'sandbox', description: 'Assemble curved-arrow mechanisms for common reactions.', howToPlay: 'Drag arrows, intermediates, and reagents to complete mechanisms.', learningOutcome: 'Applies mechanism logic (SN1/SN2/E1/E2, electrophile/nucleophile).' },
  ],
  mathematics: [
    { id: 'differentiation-app12', subject: 'mathematics', chapter: 'Applications of Derivatives', title: 'Optimizer Studio', type: 'project', description: 'Solve optimization tasks under real constraints.', howToPlay: 'Turn-worded problems into objective/constraint models; compute extrema.', learningOutcome: 'Translates contexts to derivative-based optimization.' },
    { id: 'integration-techniques12', subject: 'mathematics', chapter: 'Integrals', title: 'Integrator Quest', type: 'investigation', description: 'Choose correct technique: substitution, parts, partial fractions.', howToPlay: 'Analyze integrands, pick strategy, verify with differentiation.', learningOutcome: 'Strategic selection and validation of integration methods.' },
    { id: 'area-under-curves-12', subject: 'mathematics', chapter: 'Applications of Integrals', title: 'Area Under Curves Lab', type: 'simulation-advanced', description: 'Interactively compute area between curves and axes with dynamic bounds.', howToPlay: 'Adjust functions and limits; visualize region and compute area; compare exact integral to Riemann sums.', learningOutcome: 'Understands geometric interpretation of integrals and area between curves.' },
  ],
  'social-science': [
    { id: 'globalisation-debate12', subject: 'social-science', chapter: 'Economics: Globalisation', title: 'Global Forum', type: 'debate', description: 'Debate trade, FDI, and policy impacts using data.', howToPlay: 'Pick roles (firm/state/worker); marshal stats and policy levers.', learningOutcome: 'Weighs costs/benefits with evidence and policy tools.' },
    { id: 'politics-india-since-independence12', subject: 'social-science', chapter: 'Politics in India since Independence', title: 'Policy Simulator', type: 'strategy', description: 'Navigate coalitions, reforms, and regional demands.', howToPlay: 'Choose policy packages; manage stability, growth, and inclusion.', learningOutcome: 'Understands post-independence political dynamics and trade-offs.' },
  ],
  english: [
    { id: 'reading-comprehension-adv12', subject: 'english', chapter: 'Reading Comprehension (Advanced)', title: 'Critical Reader', type: 'investigation', description: 'Analyze tone, argument structure, and rhetorical devices.', howToPlay: 'Select evidence for claims; evaluate author technique.', learningOutcome: 'Cites nuanced evidence and evaluates rhetoric.' },
    { id: 'report-writing12', subject: 'english', chapter: 'Report Writing', title: 'Report Lab', type: 'project', description: 'Compile formal reports from multi-source briefs.', howToPlay: 'Extract key data, structure sections, and finalize with style guide.', learningOutcome: 'Produces well-structured formal reports.' },
  ],
  hindi: [
    { id: 'gadyansh-vishleshan12', subject: 'hindi', chapter: 'गद्यांश विश्लेषण', title: 'आलोचना कक्ष', type: 'investigation', description: 'गद्यांश के तर्क, शैली, और शिल्प का विश्लेषण।', howToPlay: 'उद्धरण चुनकर दावे सिद्ध करें; शैलीगत असर बताएं।', learningOutcome: 'तार्किक/शैलीगत विश्लेषण में परिपक्वता।' },
    { id: 'vivaran-atmak-lekhan12', subject: 'hindi', chapter: 'विवरणात्मक लेखन', title: 'प्रलिखन परियोजना', type: 'project', description: 'विषय-आधारित विवरणात्मक लेख तैयार करें।', howToPlay: 'ढांचा बनाकर परिचय-प्रमुख बिंदु-समापन लिखें; संपादन करें।', learningOutcome: 'संरचित, प्रभावी, और उद्देश्यपूर्ण लेखन।' },
  ],
};
