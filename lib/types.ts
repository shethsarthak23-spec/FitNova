export type FitnessGoal = "cut" | "bulk" | "maintain";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type WorkoutLocation = "gym" | "home";
export type Gender = "male" | "female" | "other";

export interface UserProfile {
  uid: string;
  email: string;
  nickname: string;
  avatarId: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  fitnessGoal: FitnessGoal;
  experienceLevel: ExperienceLevel;
  workoutDaysPerWeek: number;
  workoutLocation: WorkoutLocation;
  createdAt: number;
  onboardingComplete: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight?: number;
  notes?: string;
  completed?: boolean;
}

export interface WorkoutDay {
  id: string;
  name: string;
  muscleGroups: string[];
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  days: WorkoutDay[];
  updatedAt: number;
}

export interface WorkoutLog {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  dayId: string;
  dayName: string;
  exercises: Exercise[];
  completedAt: number;
  durationMinutes?: number;
}

export interface WeightEntry {
  id: string;
  userId: string;
  date: string;
  weight: number;
  createdAt: number;
}

export interface BodyFatEntry {
  id: string;
  userId: string;
  date: string;
  bodyFat: number;
  createdAt: number;
}

export interface StrengthEntry {
  id: string;
  userId: string;
  date: string;
  exerciseName: string;
  weight: number;
  reps: number;
  createdAt: number;
}

export interface WaterLog {
  id: string;
  userId: string;
  date: string;
  amountMl: number;
  dailyGoalMl: number;
}

export interface StepsLog {
  id: string;
  userId: string;
  date: string;
  steps: number;
  dailyGoal: number;
}

export const AVATARS = [
  { id: "warrior", emoji: "🥊", name: "Warrior" },
  { id: "runner", emoji: "🏃", name: "Runner" },
  { id: "lifter", emoji: "🏋️", name: "Lifter" },
  { id: "yogi", emoji: "🧘", name: "Yogi" },
  { id: "cyclist", emoji: "🚴", name: "Cyclist" },
  { id: "swimmer", emoji: "🏊", name: "Swimmer" },
];

export const AVATAR_ICONS: Record<string, string> = {
  warrior: "🥊",
  runner: "🏃",
  lifter: "🏋️",
  yogi: "🧘",
  cyclist: "🚴",
  swimmer: "🏊",
};
