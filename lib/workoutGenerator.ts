import { ExperienceLevel, FitnessGoal, WorkoutDay, WorkoutLocation } from "./types";

const GYM_EXERCISES: Record<string, Array<{ name: string; sets: number; reps: string }>> = {
  chest: [
    { name: "Barbell Bench Press", sets: 4, reps: "8-10" },
    { name: "Incline Dumbbell Press", sets: 3, reps: "10-12" },
    { name: "Cable Flyes", sets: 3, reps: "12-15" },
    { name: "Dips", sets: 3, reps: "10-12" },
    { name: "Push-Ups", sets: 3, reps: "15-20" },
  ],
  back: [
    { name: "Pull-Ups", sets: 4, reps: "6-10" },
    { name: "Barbell Row", sets: 4, reps: "8-10" },
    { name: "Lat Pulldown", sets: 3, reps: "10-12" },
    { name: "Seated Cable Row", sets: 3, reps: "12-15" },
    { name: "Face Pulls", sets: 3, reps: "15-20" },
  ],
  legs: [
    { name: "Barbell Squat", sets: 4, reps: "6-8" },
    { name: "Romanian Deadlift", sets: 3, reps: "8-10" },
    { name: "Leg Press", sets: 3, reps: "10-12" },
    { name: "Walking Lunges", sets: 3, reps: "12 each" },
    { name: "Leg Curl", sets: 3, reps: "12-15" },
    { name: "Standing Calf Raises", sets: 4, reps: "15-20" },
  ],
  shoulders: [
    { name: "Overhead Press", sets: 4, reps: "8-10" },
    { name: "Lateral Raises", sets: 4, reps: "12-15" },
    { name: "Arnold Press", sets: 3, reps: "10-12" },
    { name: "Front Raises", sets: 3, reps: "12-15" },
    { name: "Rear Delt Flyes", sets: 3, reps: "15-20" },
  ],
  arms: [
    { name: "Barbell Curl", sets: 3, reps: "10-12" },
    { name: "Tricep Pushdown", sets: 3, reps: "12-15" },
    { name: "Hammer Curls", sets: 3, reps: "10-12" },
    { name: "Skull Crushers", sets: 3, reps: "10-12" },
    { name: "Concentration Curls", sets: 3, reps: "12-15" },
    { name: "Tricep Dips", sets: 3, reps: "12-15" },
  ],
  core: [
    { name: "Plank", sets: 3, reps: "45-60s" },
    { name: "Cable Crunches", sets: 3, reps: "15-20" },
    { name: "Hanging Leg Raises", sets: 3, reps: "12-15" },
    { name: "Russian Twists", sets: 3, reps: "20 each" },
  ],
};

const HOME_EXERCISES: Record<string, Array<{ name: string; sets: number; reps: string }>> = {
  chest: [
    { name: "Push-Ups", sets: 4, reps: "15-20" },
    { name: "Wide Push-Ups", sets: 3, reps: "12-15" },
    { name: "Diamond Push-Ups", sets: 3, reps: "10-12" },
    { name: "Pike Push-Ups", sets: 3, reps: "10-12" },
  ],
  back: [
    { name: "Superman", sets: 3, reps: "15-20" },
    { name: "Bodyweight Row (Table)", sets: 3, reps: "10-15" },
    { name: "Resistance Band Row", sets: 4, reps: "12-15" },
    { name: "Good Mornings", sets: 3, reps: "15" },
  ],
  legs: [
    { name: "Bodyweight Squat", sets: 4, reps: "20-25" },
    { name: "Lunges", sets: 3, reps: "15 each" },
    { name: "Glute Bridges", sets: 4, reps: "20" },
    { name: "Wall Sit", sets: 3, reps: "45-60s" },
    { name: "Jump Squats", sets: 3, reps: "15" },
    { name: "Calf Raises", sets: 4, reps: "20-25" },
  ],
  shoulders: [
    { name: "Pike Push-Ups", sets: 4, reps: "10-12" },
    { name: "Handstand Hold", sets: 3, reps: "20-30s" },
    { name: "Side Lateral Raises (Bottles)", sets: 3, reps: "15" },
    { name: "Arm Circles", sets: 3, reps: "20 each" },
  ],
  arms: [
    { name: "Diamond Push-Ups", sets: 3, reps: "12-15" },
    { name: "Tricep Dips (Chair)", sets: 3, reps: "15" },
    { name: "Curl (Resistance Band)", sets: 3, reps: "12-15" },
    { name: "Isometric Bicep Hold", sets: 3, reps: "30s" },
  ],
  core: [
    { name: "Plank", sets: 3, reps: "45-60s" },
    { name: "Crunches", sets: 3, reps: "20-25" },
    { name: "Leg Raises", sets: 3, reps: "15-20" },
    { name: "Mountain Climbers", sets: 3, reps: "20 each" },
    { name: "Bicycle Crunches", sets: 3, reps: "20 each" },
  ],
};

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function getExercises(muscle: string, location: WorkoutLocation, count: number) {
  const pool = location === "gym" ? GYM_EXERCISES : HOME_EXERCISES;
  const exercises = pool[muscle] || pool.core;
  return exercises.slice(0, count).map((e) => ({
    ...e,
    id: generateId(),
    completed: false,
  }));
}

export function generateWorkoutPlan(
  days: number,
  goal: FitnessGoal,
  experience: ExperienceLevel,
  location: WorkoutLocation
): WorkoutDay[] {
  const exercisesPerGroup = experience === "beginner" ? 3 : experience === "intermediate" ? 4 : 5;

  const splits: Record<number, Array<{ name: string; muscles: string[] }>> = {
    3: [
      { name: "Push Day", muscles: ["chest", "shoulders", "arms"] },
      { name: "Pull Day", muscles: ["back", "arms"] },
      { name: "Leg Day", muscles: ["legs", "core"] },
    ],
    4: [
      { name: "Upper A", muscles: ["chest", "shoulders"] },
      { name: "Lower A", muscles: ["legs", "core"] },
      { name: "Upper B", muscles: ["back", "arms"] },
      { name: "Lower B", muscles: ["legs", "core"] },
    ],
    5: [
      { name: "Chest & Triceps", muscles: ["chest", "arms"] },
      { name: "Back & Biceps", muscles: ["back", "arms"] },
      { name: "Shoulder Day", muscles: ["shoulders", "core"] },
      { name: "Leg Day A", muscles: ["legs"] },
      { name: "Leg Day B", muscles: ["legs", "core"] },
    ],
    6: [
      { name: "Push A", muscles: ["chest", "shoulders", "arms"] },
      { name: "Pull A", muscles: ["back", "arms"] },
      { name: "Leg Day A", muscles: ["legs"] },
      { name: "Push B", muscles: ["chest", "shoulders"] },
      { name: "Pull B", muscles: ["back"] },
      { name: "Leg Day B", muscles: ["legs", "core"] },
    ],
  };

  const splitKey = Math.min(Math.max(days, 3), 6);
  const chosenSplit = splits[splitKey] || splits[3];

  return chosenSplit.slice(0, days).map((dayConfig) => {
    const allExercises = dayConfig.muscles.flatMap((muscle) =>
      getExercises(muscle, location, exercisesPerGroup)
    );

    return {
      id: generateId(),
      name: dayConfig.name,
      muscleGroups: dayConfig.muscles,
      exercises: allExercises,
    };
  });
}

export function getTodayWorkoutDay(plan: WorkoutDay[]): WorkoutDay | null {
  if (!plan || plan.length === 0) return null;
  const dayIndex = new Date().getDay();
  return plan[dayIndex % plan.length];
}

export function getWorkoutDayForDate(plan: WorkoutDay[], date: Date): WorkoutDay | null {
  if (!plan || plan.length === 0) return null;
  const dayIndex = date.getDay();
  return plan[dayIndex % plan.length];
}
