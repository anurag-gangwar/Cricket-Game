
import React from 'react';
import { ChoiceItem } from '../types';

interface ChoiceButtonProps {
  choice: ChoiceItem;
  onClick: () => void;
  disabled: boolean;
}

const ChoiceButton: React.FC<ChoiceButtonProps> = ({ choice, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="group flex flex-col items-center justify-center p-4 w-24 h-24 md:w-32 md:h-32 bg-gray-800 rounded-full border-4 border-gray-700 hover:border-teal-400 focus:border-teal-400 transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-teal-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      aria-label={`Choose ${choice.name}`}
    >
      <div className="text-gray-400 group-hover:text-teal-300 transition-colors duration-300">
        {choice.icon}
      </div>
      <span className="mt-2 text-sm font-semibold uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors duration-300">
        {choice.name}
      </span>
    </button>
  );
};

export default ChoiceButton;
