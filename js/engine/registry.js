// Wszystkie generatory zadań w jednym rejestrze.
import { GEN } from './tasks.js';
import { GEN2 } from './tasks2.js';
import { GEN3 } from './tasks3.js';
import { GEN4 } from './tasks4.js';
import { GEN5 } from './tasks5.js';
export const ALL_GEN = { ...GEN, ...GEN2, ...GEN3, ...GEN4, ...GEN5 };
