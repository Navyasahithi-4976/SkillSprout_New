import React from 'react';
import { useParams } from 'react-router-dom';
import GameHub from './GameHub';

const GradeGamesPage: React.FC = () => {
  const { grade } = useParams<{ grade: string }>();
  const initial = Number(grade);
  const valid = Number.isFinite(initial) ? initial : undefined;
  return <GameHub currentUser={"Student"} initialGrade={valid} />;
};

export default GradeGamesPage;
