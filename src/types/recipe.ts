export type BrewMethodId = 'classic-v60' | 'immersion-steep' | 'hybrid-bloom' | 'reverse-hybrid';

export type BrewStyle = 'hot' | 'iced';

export type CoffeeDose = 12 | 16;

export type ValveState = 'open' | 'closed';

export type StepKind = 'pour' | 'steep' | 'wait' | 'drawdown';

export interface BrewMethodInfo {
  id: BrewMethodId;
  name: string;
  subtitle: string;
  valvePattern: string;
  hotFlavor: string;
  icedFlavor: string;
}

export interface BrewStep {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  valve: ValveState;
  kind: StepKind;
  targetWeightGrams: number;
  instruction: string;
}

export interface BrewRecipe {
  id: string;
  code: string;
  methodId: BrewMethodId;
  style: BrewStyle;
  doseGrams: CoffeeDose;
  yieldLabel: string;
  hotWaterGrams: number;
  iceGrams: number;
  totalWaterGrams: number;
  ratioLabel: string;
  grindSize: string;
  waterTemp: string;
  waterTempNote?: string;
  targetMinSec: number;
  targetMaxSec: number;
  initialValve: ValveState;
  flavorProfile: string;
  prepItems: string[];
  steps: BrewStep[];
}

export interface TasteFix {
  id: string;
  label: string;
  symptoms: string;
  fix: string;
  icedOnly?: boolean;
}

export interface DrawdownAdvice {
  id: 'fast' | 'slow';
  title: string;
  summary: string;
  adjustments: {
    text: string;
    methods?: BrewMethodId[];
  }[];
}
