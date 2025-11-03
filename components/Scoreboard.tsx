
import React from 'react';

interface ScoreboardProps {
  playerScore: number;
  computerScore: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ playerScore, computerScore }) => {
  return (
    <div className="flex justify-around w-full max-w-md bg-gray-800/50 border border-gray-700 rounded-xl p-4 shadow-lg">
      <div className="text-center">
        <p className="text-lg font-medium text-teal-300">YOUR SCORE</p>
        <p className="text-5xl font-bold">{playerScore}</p>
      </div>
      <div className="border-l border-gray-600"></div>
      <div className="text-center">
        <p className="text-lg font-medium text-blue-400">COMPUTER SCORE</p>
        <p className="text-5xl font-bold">{computerScore}</p>
      </div>
    </div>
  );
};

export default Scoreboard;
