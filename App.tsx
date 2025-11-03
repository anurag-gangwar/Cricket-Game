
import React, { useState, useEffect, useCallback } from 'react';
import { Choice } from './types';
import { CHOICES, choiceArray } from './constants';
import Scoreboard from './components/Scoreboard';
import ChoiceButton from './components/ChoiceButton';
import ChoiceDisplay from './components/ChoiceDisplay';

const getResultColor = (result: string | null) => {
  if (!result) return 'text-gray-400';
  if (result.includes('Win')) return 'text-green-400';
  if (result.includes('Lose')) return 'text-red-400';
  return 'text-yellow-400';
};

export default function App() {
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<string | null>('Choose your weapon!');
  const [isProcessing, setIsProcessing] = useState(false);

  const determineWinner = useCallback((pChoice: Choice, cChoice: Choice) => {
    if (pChoice === cChoice) {
      setResult("It's a Draw!");
    } else if (CHOICES[pChoice].beats === cChoice) {
      setResult('You Win!');
      setPlayerScore((score) => score + 1);
    } else {
      setResult('You Lose!');
      setComputerScore((score) => score + 1);
    }
  }, []);

  const handlePlayerChoice = (choice: Choice) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setPlayerChoice(choice);
    setComputerChoice(null);
    setResult('...');

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * choiceArray.length);
      const computerChoice = choiceArray[randomIndex].name;
      setComputerChoice(computerChoice);
      determineWinner(choice, computerChoice);
      setIsProcessing(false);
    }, 1200);
  };
  
  const resetGame = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('Choose your weapon!');
    setIsProcessing(false);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-between p-4 sm:p-6 font-sans">
      <header className="w-full max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-500">
          Bat, Ball, Stump
        </h1>
        <p className="text-gray-400 mt-2">The Ultimate Cricket Showdown</p>
      </header>

      <main className="flex flex-col items-center justify-center flex-grow w-full max-w-4xl mt-4">
        <Scoreboard playerScore={playerScore} computerScore={computerScore} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 items-center w-full mt-8 md:mt-12 gap-8 md:gap-4">
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold text-gray-300 mb-4">You Chose</h2>
            <ChoiceDisplay choice={playerChoice} isWinner={result === 'You Win!'} />
          </div>
          <div className="text-center my-4 md:my-0">
             <p className="text-5xl font-black text-gray-600 animate-pulse">VS</p>
          </div>
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold text-gray-300 mb-4">Computer Chose</h2>
            <ChoiceDisplay choice={computerChoice} isWinner={result === 'You Lose!'} isProcessing={isProcessing} />
          </div>
        </div>
        
        <div className="mt-8 md:mt-12 text-center h-16 flex items-center">
          <p className={`text-4xl font-bold transition-colors duration-300 ${getResultColor(result)}`}>
            {result}
          </p>
        </div>
      </main>

      <footer className="w-full max-w-4xl flex flex-col items-center">
        <div className="flex justify-center items-center space-x-4 md:space-x-8 mb-6">
          {choiceArray.map((item) => (
            <ChoiceButton 
              key={item.name}
              choice={item}
              onClick={() => handlePlayerChoice(item.name)}
              disabled={isProcessing}
            />
          ))}
        </div>
        <button 
          onClick={resetGame}
          className="px-6 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-teal-400"
        >
          Reset Game
        </button>
      </footer>
    </div>
  );
}
