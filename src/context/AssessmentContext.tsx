import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CareerResult, calculateResult } from '../data/assessmentData';

interface AssessmentState {
  answers: Record<number, string>; // questionId -> answerId
  currentStep: number;
  isCompleted: boolean;
  result: CareerResult | null;
}

interface AssessmentContextType {
  state: AssessmentState;
  setAnswer: (questionId: number, answerId: string) => void;
  getAnswer: (questionId: number) => string | undefined;
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  submitAssessment: () => void;
  resetAssessment: () => void;
}

const initialState: AssessmentState = {
  answers: {},
  currentStep: 1,
  isCompleted: false,
  result: null,
};

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AssessmentState>(initialState);

  const setAnswer = (questionId: number, answerId: string) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answerId,
      },
    }));
  };

  const getAnswer = (questionId: number): string | undefined => {
    return state.answers[questionId];
  };

  const goToStep = (step: number) => {
    setState((prev) => ({
      ...prev,
      currentStep: step,
    }));
  };

  const nextStep = () => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, 8),
    }));
  };

  const prevStep = () => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1),
    }));
  };

  const submitAssessment = () => {
    const result = calculateResult(state.answers);
    setState((prev) => ({
      ...prev,
      isCompleted: true,
      result,
    }));
  };

  const resetAssessment = () => {
    setState(initialState);
  };

  return (
    <AssessmentContext.Provider
      value={{
        state,
        setAnswer,
        getAnswer,
        goToStep,
        nextStep,
        prevStep,
        submitAssessment,
        resetAssessment,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}

