import { CHROMATIC, normalizeNote } from './musicTheory.js';

// Cordas em afinação padrão, da 6ª (grave, topo) até a 1ª (aguda, embaixo)
export const GUITAR_STRINGS = ["E", "A", "D", "G", "B", "E"];
export const FRET_COUNT = 12;
export const FRET_MARKERS = { 3: 1, 5: 1, 7: 1, 9: 1, 12: 2 };

export function noteAtFret(openNote, fret) {
  const idx = CHROMATIC.indexOf(normalizeNote(openNote));
  return CHROMATIC[(idx + fret) % 12];
}
