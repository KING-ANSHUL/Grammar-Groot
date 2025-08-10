import React, { useState, useEffect, useCallback } from 'react';
import { GradeSelectionScreen } from './components/GradeSelectionScreen';
import { GrammarGrootGame } from './components/GrammarGrootGame';

const MAX_TIME = 300; // 5 minutes

export const App: React.FC = () => {
  const [userGrade, setUserGrade] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState(MAX_TIME);

  useEffect(() => {
    if (userGrade !== null) {
      const timer = setInterval(() => {
        setRemainingTime(prevTime => {
          if (prevTime <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [userGrade]);
  
  const handleGradeSelect = (grade: number) => {
    setUserGrade(grade);
    setRemainingTime(MAX_TIME);
  };

  const handleBackToGrades = () => {
    setUserGrade(null);
  };
  
  const addTime = useCallback((seconds: number) => {
    setRemainingTime(prevTime => Math.min(MAX_TIME, prevTime + seconds));
  }, []);

  return (
    <main className="h-screen w-screen text-white font-sans flex flex-col select-none relative">
      <div className="flex-1 flex flex-col overflow-hidden">
        {userGrade === null ? (
          <GradeSelectionScreen onGradeSelect={handleGradeSelect} />
        ) : (
          <GrammarGrootGame
            onBack={handleBackToGrades}
            addTime={addTime}
            userClass={String(userGrade)}
            remainingTime={remainingTime}
            maxTime={MAX_TIME}
          />
        )}
      </div>
    </main>
  );
};
