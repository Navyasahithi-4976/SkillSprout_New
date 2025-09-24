import { useState } from 'react';

export interface DifficultyLevel {
  level: number;
  label: string;
  description: string;
  color: string;
}

interface PerformanceMetrics {
  gameId: string;
  score: number;
  timeSpent: number;
  attempts: number;
  accuracy: number;
  date: Date;
}

const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  { level: 1, label: 'Beginner', description: 'Basic concepts with guided assistance', color: 'bg-green-100 text-green-800' },
  { level: 2, label: 'Intermediate', description: 'Standard problems with hints', color: 'bg-blue-100 text-blue-800' },
  { level: 3, label: 'Advanced', description: 'Challenging problems', color: 'bg-yellow-100 text-yellow-800' },
  { level: 4, label: 'Expert', description: 'Complex problems requiring deep understanding', color: 'bg-red-100 text-red-800' },
];


export interface UseAdaptiveDifficultyReturn {
  currentDifficulty: DifficultyLevel;
  updatePerformance: (metrics: Omit<PerformanceMetrics, 'date'>) => DifficultyLevel;
  getRecommendedGrade: () => { grade: number; confidence: number };
  getSkillSuggestions: () => string[];
  difficultyLevels: DifficultyLevel[];
  isLoading: boolean;
}

export const useAdaptiveDifficulty = (_gameId: string): UseAdaptiveDifficultyReturn => {
  const [performanceHistory, setPerformanceHistory] = useState<PerformanceMetrics[]>([]);
  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>(DIFFICULTY_LEVELS[0]);
  const [isLoading] = useState(false);

  // In a real implementation, you would load the user's performance history here
  // using an API call with the gameId

  // Calculate difficulty based on performance
  const calculateDifficulty = (metrics: PerformanceMetrics[]): DifficultyLevel => {
    if (metrics.length === 0) return DIFFICULTY_LEVELS[0];

    const recentMetrics = metrics.slice(-5); // Consider last 5 attempts
    const avgScore = recentMetrics.reduce((sum, m) => sum + m.score, 0) / recentMetrics.length;
    const avgAccuracy = recentMetrics.reduce((sum, m) => sum + m.accuracy, 0) / recentMetrics.length;

    if (avgScore > 80 && avgAccuracy > 0.8) {
      return DIFFICULTY_LEVELS[Math.min(3, currentDifficulty.level + 1)];
    } else if (avgScore < 40 || avgAccuracy < 0.4) {
      return DIFFICULTY_LEVELS[Math.max(0, currentDifficulty.level - 1)];
    }
    
    return currentDifficulty;
  };

  // Update difficulty based on new performance data
  const updatePerformance = (newMetrics: Omit<PerformanceMetrics, 'date'>) => {
    const updatedMetrics = [
      ...performanceHistory,
      { ...newMetrics, date: new Date() }
    ];
    
    setPerformanceHistory(updatedMetrics);
    const newDifficulty = calculateDifficulty(updatedMetrics);
    setCurrentDifficulty(newDifficulty);
    
    // TODO: Save to backend
    // savePerformanceMetrics(user.id, gameId, newMetrics);
    
    return newDifficulty;
  };

  // Get recommended grade level based on performance
  const getRecommendedGrade = (): { grade: number; confidence: number } => {
    if (performanceHistory.length === 0) return { grade: 6, confidence: 0 };
    
    // Simple implementation - can be enhanced with more sophisticated algorithm
    const avgScore = performanceHistory.reduce((sum, m) => sum + m.score, 0) / performanceHistory.length;
    const grade = Math.min(12, Math.max(6, Math.floor(6 + (avgScore / 100) * 6)));
    const confidence = Math.min(100, Math.max(0, avgScore));
    
    return { grade, confidence };
  };

  // Get skill improvement suggestions
  const getSkillSuggestions = (): string[] => {
    const suggestions: string[] = [];
    
    if (performanceHistory.length === 0) {
      return ["Complete more games to get personalized suggestions"];
    }

    const recent = performanceHistory[performanceHistory.length - 1];
    
    if (recent.accuracy < 0.5) {
      suggestions.push("Review basic concepts before moving to advanced problems");
    }
    
    if (recent.timeSpent > 300) { // More than 5 minutes per problem
      suggestions.push("Practice time management skills");
    }
    
    if (recent.attempts > 3) {
      suggestions.push("Try to understand the problem fully before attempting to solve");
    }
    
    return suggestions.length > 0 ? suggestions : ["Great job! Keep up the good work!"];
  };

  return {
    currentDifficulty,
    updatePerformance,
    getRecommendedGrade,
    getSkillSuggestions,
    difficultyLevels: DIFFICULTY_LEVELS,
    isLoading,
  };
};

export default useAdaptiveDifficulty;
