// Wszystkie generatory zadań w jednym rejestrze.
import { GEN } from './tasks.js';
import { GEN2 } from './tasks2.js';
import { GEN3 } from './tasks3.js';
export const ALL_GEN = { ...GEN, ...GEN2, ...GEN3 };
