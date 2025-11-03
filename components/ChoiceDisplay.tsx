
import React from 'react';
import { Choice } from '../types';
import { CHOICES, choiceArray } from '../constants';

interface ChoiceDisplayProps {
  choice: Choice | null;
  isWinner: boolean;
  isProcessing?: boolean;
}

const ThinkingIndicator: React.FC = () => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
  
    React.useEffect(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % choiceArray.length);
      }, 150);
      return () => clearInterval(interval);
    }, []);
  
    return (
      <div className="w-40 h-40 md:w-48 md:h-48 flex items-center justify-center transition-all duration-300">
        {choiceArray[currentIndex].icon}
      </div>
    );
};


const ChoiceDisplay: React.FC<ChoiceDisplayProps> = ({ choice, isWinner, isProcessing }) => {
  const baseClasses = "relative w-40 h-40 md:w-48 md:h-48 bg-gray-800 rounded-full flex items-center justify-center border-8 transition-all duration-500 ease-in-out";
  const winnerClasses = "border-green-500 shadow-[0_0_20px_5px] shadow-green-500/30 scale-110";
  const loserClasses = "border-red-500 opacity-70";
  const neutralClasses = "border-gray-700";
  
  const displayContent = () => {
    if (isProcessing) {
        return <ThinkingIndicator />;
    }
    if (choice) {
        return CHOICES[choice].icon;
    }
    return <span className="text-5xl text-gray-600 font-bold">?</span>;
  }

  const getBorderClass = () => {
    if (!choice || isProcessing) return neutralClasses;
    if (isWinner) return winnerClasses;
    if (isWinner === false) return loserClasses;
    return neutralClasses;
  }

  return (
    <div className={`${baseClasses} ${getBorderClass()}`}>
      {displayContent()}
    </div>
  );
};

export default ChoiceDisplay;
