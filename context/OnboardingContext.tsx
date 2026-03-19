import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  ReactNode,
} from "react";
import { FitnessGoal, ExperienceLevel, WorkoutLocation } from "@/lib/types";

export interface OnboardingData {
  nickname: string;
  avatarId: string;
  age: number;
  height: number;
  weight: number;
  fitnessGoal: FitnessGoal;
  experienceLevel: ExperienceLevel;
  workoutDaysPerWeek: number;
  workoutLocation: WorkoutLocation;
}

interface OnboardingContextValue {
  data: Partial<OnboardingData>;
  setData: (updates: Partial<OnboardingData>) => void;
  reset: () => void;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<Partial<OnboardingData>>({
    fitnessGoal: "maintain",
    experienceLevel: "beginner",
    workoutDaysPerWeek: 3,
    workoutLocation: "gym",
    avatarId: "warrior",
  });

  const setData = (updates: Partial<OnboardingData>) => {
    setDataState((prev) => ({ ...prev, ...updates }));
  };

  const reset = () => setDataState({});

  const value = useMemo(() => ({ data, setData, reset }), [data]);

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error("useOnboarding must be used within OnboardingProvider");
  return ctx;
}
