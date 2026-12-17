import { useMemo, useState } from 'react';
import { BREW_METHODS, findRecipe } from './data/recipes';
import type { BrewMethodId, BrewStyle, CoffeeDose } from './types/recipe';
import { BrewConclusion } from './components/BrewConclusion';
import { BrewTimer } from './components/BrewTimer';
import { DosePicker } from './components/DosePicker';
import { MethodPicker } from './components/MethodPicker';
import { RecipeSummary } from './components/RecipeSummary';
import { StepProgressBar } from './components/StepProgressBar';
import { StylePicker } from './components/StylePicker';

type Screen = 'method' | 'style' | 'dose' | 'summary' | 'timer' | 'conclusion';

export function App() {
  const [screen, setScreen] = useState<Screen>('method');
  const [methodId, setMethodId] = useState<BrewMethodId | null>(null);
  const [style, setStyle] = useState<BrewStyle | null>(null);
  const [dose, setDose] = useState<CoffeeDose | null>(null);
  const [finishedElapsedSec, setFinishedElapsedSec] = useState<number>(0);

  const selectedMethod = useMemo(
    () => BREW_METHODS.find((m) => m.id === methodId) ?? null,
    [methodId]
  );

  const selectedRecipe = useMemo(() => {
    if (!methodId || !style || !dose) return null;
    return findRecipe(methodId, style, dose);
  }, [methodId, style, dose]);

  const handleSelectMethod = (id: BrewMethodId) => {
    setMethodId(id);
    setScreen('style');
  };

  const handleSelectStyle = (nextStyle: BrewStyle) => {
    setStyle(nextStyle);
    setScreen('dose');
  };

  const handleSelectDose = (nextDose: CoffeeDose) => {
    setDose(nextDose);
    setScreen('summary');
  };

  const handleStartBrew = () => {
    setScreen('timer');
  };

  const handleFinishBrew = (elapsedSec: number) => {
    setFinishedElapsedSec(elapsedSec);
    setScreen('conclusion');
  };

  const handleBrewAgain = () => {
    setScreen('summary');
  };

  const handleChangeRecipe = () => {
    setScreen('method');
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-[var(--bg-espresso)] text-[var(--ink-oat)]">
      {screen === 'method' && (
        <>
          <StepProgressBar currentStep={1} />
          <MethodPicker selectedMethod={methodId} onSelect={handleSelectMethod} />
        </>
      )}

      {screen === 'style' && selectedMethod && (
        <>
          <StepProgressBar
            currentStep={2}
            onBack={() => setScreen('method')}
            backLabel="Back to methods"
          />
          <StylePicker
            method={selectedMethod}
            selectedStyle={style}
            onSelect={handleSelectStyle}
          />
        </>
      )}

      {screen === 'dose' && selectedMethod && style && (
        <>
          <StepProgressBar
            currentStep={3}
            onBack={() => setScreen('style')}
            backLabel="Back to hot or iced"
          />
          <DosePicker
            method={selectedMethod}
            style={style}
            selectedDose={dose}
            onSelect={handleSelectDose}
          />
        </>
      )}

      {screen === 'summary' && selectedMethod && selectedRecipe && (
        <>
          <StepProgressBar
            currentStep={4}
            onBack={() => setScreen('dose')}
            backLabel="Back to coffee dose"
          />
          <RecipeSummary
            method={selectedMethod}
            recipe={selectedRecipe}
            onStartBrew={handleStartBrew}
          />
        </>
      )}

      {screen === 'timer' && selectedMethod && selectedRecipe && (
        <BrewTimer
          method={selectedMethod}
          recipe={selectedRecipe}
          autoStart
          onBack={() => setScreen('summary')}
          onFinish={handleFinishBrew}
        />
      )}

      {screen === 'conclusion' && selectedMethod && selectedRecipe && (
        <BrewConclusion
          method={selectedMethod}
          recipe={selectedRecipe}
          actualElapsedSec={finishedElapsedSec}
          onBrewAgain={handleBrewAgain}
          onChangeRecipe={handleChangeRecipe}
        />
      )}
    </div>
  );
}

export default App;
