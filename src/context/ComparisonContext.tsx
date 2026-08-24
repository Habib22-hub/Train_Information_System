import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Locomotive, PassengerCoach } from '../types/railway';
import { useToast } from './ToastContext';

interface ComparisonContextType {
  compareEngines: Locomotive[];
  compareCoaches: PassengerCoach[];
  activeType: 'ENGINE' | 'COACH';
  setActiveType: (type: 'ENGINE' | 'COACH') => void;
  toggleCompareEngine: (engine: Locomotive) => void;
  toggleCompareCoach: (coach: PassengerCoach) => void;
  isEngineInCompare: (id: string) => boolean;
  isCoachInCompare: (id: string) => boolean;
  removeEngineFromCompare: (id: string) => void;
  removeCoachFromCompare: (id: string) => void;
  clearCompareEngines: () => void;
  clearCompareCoaches: () => void;
  totalCompareCount: number;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const ComparisonProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [compareEngines, setCompareEngines] = useState<Locomotive[]>([]);
  const [compareCoaches, setCompareCoaches] = useState<PassengerCoach[]>([]);
  const [activeType, setActiveType] = useState<'ENGINE' | 'COACH'>('ENGINE');
  const { showToast } = useToast();

  const isEngineInCompare = (id: string) => compareEngines.some((e) => e.id === id);
  const isCoachInCompare = (id: string) => compareCoaches.some((c) => c.id === id);

  const toggleCompareEngine = (engine: Locomotive) => {
    setActiveType('ENGINE');
    if (isEngineInCompare(engine.id)) {
      setCompareEngines((prev) => prev.filter((e) => e.id !== engine.id));
      showToast('Removed from Comparison', `${engine.classCode} removed from comparison queue.`, 'info');
    } else {
      if (compareEngines.length >= 3) {
        showToast('Comparison Limit Reached', 'You can compare up to 3 locomotives at once. Remove one to add another.', 'warning');
        return;
      }
      setCompareEngines((prev) => [...prev, engine]);
      showToast('Added to Comparison', `${engine.classCode} added! (${compareEngines.length + 1}/3)`, 'success');
    }
  };

  const toggleCompareCoach = (coach: PassengerCoach) => {
    setActiveType('COACH');
    if (isCoachInCompare(coach.id)) {
      setCompareCoaches((prev) => prev.filter((c) => c.id !== coach.id));
      showToast('Removed from Comparison', `${coach.coachCode} removed from coach comparison.`, 'info');
    } else {
      if (compareCoaches.length >= 3) {
        showToast('Comparison Limit Reached', 'You can compare up to 3 coaches at once.', 'warning');
        return;
      }
      setCompareCoaches((prev) => [...prev, coach]);
      showToast('Added to Comparison', `${coach.coachCode} added! (${compareCoaches.length + 1}/3)`, 'success');
    }
  };

  const removeEngineFromCompare = (id: string) => {
    setCompareEngines((prev) => prev.filter((e) => e.id !== id));
  };

  const removeCoachFromCompare = (id: string) => {
    setCompareCoaches((prev) => prev.filter((c) => c.id !== id));
  };

  const clearCompareEngines = () => setCompareEngines([]);
  const clearCompareCoaches = () => setCompareCoaches([]);

  const totalCompareCount = compareEngines.length + compareCoaches.length;

  return (
    <ComparisonContext.Provider
      value={{
        compareEngines,
        compareCoaches,
        activeType,
        setActiveType,
        toggleCompareEngine,
        toggleCompareCoach,
        isEngineInCompare,
        isCoachInCompare,
        removeEngineFromCompare,
        removeCoachFromCompare,
        clearCompareEngines,
        clearCompareCoaches,
        totalCompareCount,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
};

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}
