import { charging } from './charging';
import { clock } from './clock';
import { ice } from './ice';
import { rooster } from './rooster';
import { sunrise } from './sunrise';
import type { FreezeAnimation } from './types';

export const ANIMATIONS: readonly FreezeAnimation[] = [ice, rooster, clock, sunrise, charging];
