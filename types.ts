
import { ReactElement } from 'react';

export enum Choice {
  BAT = 'BAT',
  BALL = 'BALL',
  STUMP = 'STUMP',
}

export interface ChoiceItem {
  name: Choice;
  icon: ReactElement;
  beats: Choice;
}
