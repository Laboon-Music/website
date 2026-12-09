// "Find a <musician>" pages in English. Same slugs as content/fr/instruments/index.ts (typed).

import type { INSTRUMENTS as FrInstruments } from "../../fr/instruments";
import { DRUMMER } from "./batteur";
import { BASSIST } from "./bassiste";
import { GUITARIST } from "./guitariste";
import { SINGER } from "./chanteur";
import { KEYBOARDIST } from "./clavieriste";
import { SAXOPHONIST } from "./saxophoniste";
import { TRUMPETER } from "./trompettiste";
import { VIOLINIST } from "./violoniste";
import { DOUBLE_BASSIST } from "./contrebassiste";
import { PERCUSSIONIST } from "./percussionniste";
import { DJ } from "./dj";
import { BEATMAKER } from "./beatmaker";
import { RAPPER } from "./rappeur";
import { BAND } from "./groupe";

export const INSTRUMENTS: typeof FrInstruments = {
  batteur: DRUMMER,
  bassiste: BASSIST,
  guitariste: GUITARIST,
  chanteur: SINGER,
  clavieriste: KEYBOARDIST,
  saxophoniste: SAXOPHONIST,
  trompettiste: TRUMPETER,
  violoniste: VIOLINIST,
  contrebassiste: DOUBLE_BASSIST,
  percussionniste: PERCUSSIONIST,
  dj: DJ,
  beatmaker: BEATMAKER,
  rappeur: RAPPER,
  groupe: BAND,
};
