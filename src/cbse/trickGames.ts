// Curated "trick" games that demand extra attention and deeper thinking.
// These link to existing CBSE class games to avoid duplication.

export type TrickGameLink = {
  grade: number;
  subject: 'science' | 'mathematics' | 'social-science' | 'english' | 'hindi' | 'sanskrit';
  gameId: string;
  title: string;
  chapter?: string;
};

export const trickGames: TrickGameLink[] = [
  // Class 8 (examples)
  { grade: 8, subject: 'science', gameId: 'force-tug-of-war', title: 'Force Tug-of-War', chapter: 'Force & Pressure' },
  { grade: 8, subject: 'mathematics', gameId: 'equation-escape-room', title: 'Equation Escape Room', chapter: 'Linear Equations in One Variable' },
  { grade: 8, subject: 'social-science', gameId: 'resource-management-tycoon', title: 'Resource Management Tycoon', chapter: 'Resources & Development' },

  // Class 9
  { grade: 9, subject: 'science', gameId: 'speed-racer', title: 'Speed Racer', chapter: 'Motion' },
  { grade: 9, subject: 'mathematics', gameId: 'triangle-proof-quest', title: 'Triangle Proof Quest', chapter: 'Triangles' },
  { grade: 9, subject: 'social-science', gameId: 'revolution-roleplay', title: 'Revolution Roleplay', chapter: 'French Revolution' },

  // Class 10
  { grade: 10, subject: 'science', gameId: 'reaction-balancer-lab', title: 'Reaction Balancer Lab', chapter: 'Chemical Reactions & Equations' },
  { grade: 10, subject: 'mathematics', gameId: 'equation-treasure-hunt', title: 'Equation Treasure Hunt', chapter: 'Quadratic Equations' },
  { grade: 10, subject: 'social-science', gameId: 'government-builder', title: 'Government Builder', chapter: 'Power Sharing' },
];
