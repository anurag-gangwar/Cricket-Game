
import React from 'react';
import { Choice, ChoiceItem } from './types';

const BatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-45">
    <path d="M14.5 14.5 9.5 9.5" />
    <path d="m21.5 21.5-6-6" />
    <path d="M3 21c3.12-3.12 3-8.89 0-12-1.25-1.25-2.5-2.5-5-2.5" />
    <path d="m11 13 6 6" />
  </svg>
);

const BallIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a10 10 0 0 0-3.54 19.48" fill="none" stroke="#fff" strokeOpacity="0.3" />
        <path d="M12 2a10 10 0 0 1 3.54 19.48" fill="none" stroke="#fff" strokeOpacity="0.3"/>
    </svg>
);

const StumpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 22V8" />
        <path d="M12 22V4" />
        <path d="M16 22V8" />
        <path d="M6 8h12" />
        <path d="M6 4h12" />
    </svg>
);

export const CHOICES: { [key in Choice]: ChoiceItem } = {
  [Choice.BAT]: { name: Choice.BAT, icon: <BatIcon />, beats: Choice.BALL },
  [Choice.BALL]: { name: Choice.BALL, icon: <BallIcon />, beats: Choice.STUMP },
  [Choice.STUMP]: { name: Choice.STUMP, icon: <StumpIcon />, beats: Choice.BAT },
};

export const choiceArray = Object.values(CHOICES);
