import type { DrawdownAdvice, TasteFix } from '../types/recipe';

export const TASTE_FIXES: TasteFix[] = [
  {
    id: 'sour',
    label: 'Sour, sharp, or weak',
    symptoms: 'Under-extracted cup lacking sweetness.',
    fix: 'Grind slightly finer or use hotter water.',
  },
  {
    id: 'bitter',
    label: 'Bitter, dry, or astringent',
    symptoms: 'Over-extracted cup with a drying finish.',
    fix: 'Grind slightly coarser or lower your water temperature.',
  },
  {
    id: 'muddy',
    label: 'Muddy or flat',
    symptoms: 'Muted flavor or heavy silt in the cup.',
    fix: 'Check for uneven grind fines, use filtered water, and pour gently with the kettle spout close to the coffee bed.',
  },
  {
    id: 'watery-iced',
    label: 'Iced coffee tastes watery',
    symptoms: 'Diluted flash brew lacking punch.',
    fix: 'Use 10–15 g less ice in the server and add that weight to your hot brewing water, or grind slightly finer.',
    icedOnly: true,
  },
];

export const DRAWDOWN_ADVICE: Record<'fast' | 'slow', DrawdownAdvice> = {
  fast: {
    id: 'fast',
    title: 'Fast Drawdown (Finished Early)',
    summary: 'Water flowed through the coffee bed too quickly, which often leads to a thin, sour, or under-extracted cup.',
    adjustments: [
      { text: 'Grind finer (main fix) to add resistance and slow the water down.' },
      { text: 'Pour more slowly and steadily so you do not push water through the bed too aggressively.' },
      { text: 'Add a gentle swirl after your final pour to settle the bed and slightly slow the drawdown.' },
      {
        text: 'Extend your closed-valve steep time by 15–20 seconds.',
        methods: ['immersion-steep', 'hybrid-bloom', 'reverse-hybrid'],
      },
    ],
  },
  slow: {
    id: 'slow',
    title: 'Slow or Stalled Drawdown (Finished Late)',
    summary: 'Fine coffee particles ("fines") clogged the paper filter, which often leads to a bitter, dry, or muddy cup.',
    adjustments: [
      { text: 'Grind coarser (main fix) to let water flow through more freely.' },
      { text: 'Pour more gently and lower (keep the kettle spout close to the water surface) so you do not agitate fines to the bottom.' },
      { text: 'Skip or reduce swirling and stirring, as extra agitation migrates fines straight into the paper pores.' },
      {
        text: 'Make sure you are adding water first, then coffee, which dramatically reduces filter clogging.',
        methods: ['immersion-steep'],
      },
    ],
  },
};

export const TASTE_FIRST_NOTE =
  'Always judge by taste first. Different beans drain at different speeds—if your brew finishes 20 seconds early or late but tastes delicious, change nothing.';
