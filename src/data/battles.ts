import { Battle } from '../types';
import { antiquityBattles, romanBattles } from './eras/antiquity';
import { medievalBattles, byzantineBattles } from './eras/medieval';
import { gunpowderBattles, napoleonicBattles } from './eras/gunpowder';
import { ww1Battles, ww2Battles } from './eras/worldwars';
import { modernBattles } from './eras/modern';

export const battles: Battle[] = [
  ...antiquityBattles,
  ...romanBattles,
  ...medievalBattles,
  ...byzantineBattles,
  ...gunpowderBattles,
  ...napoleonicBattles,
  ...ww1Battles,
  ...ww2Battles,
  ...modernBattles
];
