import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  addDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import {
  UserProfile,
  WorkoutPlan,
  WorkoutLog,
  WeightEntry,
  BodyFatEntry,
  StrengthEntry,
  WaterLog,
  StepsLog,
} from "./types";

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

// USER PROFILE
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const ref = doc(db, "users", profile.uid);
  await setDoc(ref, profile, { merge: true });
}

export async function updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
  const ref = doc(db, "users", uid);
  await updateDoc(ref, data as Record<string, unknown>);
}

// WORKOUT PLAN
export async function getWorkoutPlan(uid: string): Promise<WorkoutPlan | null> {
  const ref = doc(db, "workoutPlans", uid);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as WorkoutPlan) : null;
}

export async function saveWorkoutPlan(plan: WorkoutPlan): Promise<void> {
  const ref = doc(db, "workoutPlans", plan.userId);
  await setDoc(ref, plan);
}

// WORKOUT LOGS
export async function getWorkoutLogs(uid: string, limitCount: number = 30): Promise<WorkoutLog[]> {
  const q = query(
    collection(db, "workoutLogs"),
    where("userId", "==", uid),
    orderBy("completedAt", "desc"),
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as WorkoutLog);
}

export async function getWorkoutLogByDate(uid: string, date: string): Promise<WorkoutLog | null> {
  const q = query(
    collection(db, "workoutLogs"),
    where("userId", "==", uid),
    where("date", "==", date)
  );
  const snap = await getDocs(q);
  return snap.empty ? null : (snap.docs[0].data() as WorkoutLog);
}

export async function saveWorkoutLog(log: WorkoutLog): Promise<void> {
  const ref = doc(db, "workoutLogs", log.id);
  await setDoc(ref, log);
}

export async function updateWorkoutLog(logId: string, data: Partial<WorkoutLog>): Promise<void> {
  const ref = doc(db, "workoutLogs", logId);
  await updateDoc(ref, data as Record<string, unknown>);
}

// WEIGHT LOGS
export async function getWeightEntries(uid: string, limitCount: number = 30): Promise<WeightEntry[]> {
  const q = query(
    collection(db, "weightLogs"),
    where("userId", "==", uid),
    orderBy("date", "desc"),
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as WeightEntry);
}

export async function addWeightEntry(entry: Omit<WeightEntry, "id">): Promise<void> {
  const id = generateId();
  const ref = doc(db, "weightLogs", id);
  await setDoc(ref, { ...entry, id });
}

// BODY FAT LOGS
export async function getBodyFatEntries(uid: string, limitCount: number = 30): Promise<BodyFatEntry[]> {
  const q = query(
    collection(db, "bodyFatLogs"),
    where("userId", "==", uid),
    orderBy("date", "desc"),
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as BodyFatEntry);
}

export async function addBodyFatEntry(entry: Omit<BodyFatEntry, "id">): Promise<void> {
  const id = generateId();
  const ref = doc(db, "bodyFatLogs", id);
  await setDoc(ref, { ...entry, id });
}

// STRENGTH LOGS
export async function getStrengthEntries(uid: string, exerciseName: string, limitCount: number = 20): Promise<StrengthEntry[]> {
  const q = query(
    collection(db, "strengthLogs"),
    where("userId", "==", uid),
    where("exerciseName", "==", exerciseName),
    orderBy("date", "desc"),
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as StrengthEntry);
}

export async function addStrengthEntry(entry: Omit<StrengthEntry, "id">): Promise<void> {
  const id = generateId();
  const ref = doc(db, "strengthLogs", id);
  await setDoc(ref, { ...entry, id });
}

// WATER LOGS
export async function getWaterLog(uid: string, date: string): Promise<WaterLog | null> {
  const q = query(
    collection(db, "waterLogs"),
    where("userId", "==", uid),
    where("date", "==", date)
  );
  const snap = await getDocs(q);
  return snap.empty ? null : (snap.docs[0].data() as WaterLog);
}

export async function saveWaterLog(log: WaterLog): Promise<void> {
  const ref = doc(db, "waterLogs", log.id);
  await setDoc(ref, log);
}

// STEPS LOGS
export async function getStepsLog(uid: string, date: string): Promise<StepsLog | null> {
  const q = query(
    collection(db, "stepsLogs"),
    where("userId", "==", uid),
    where("date", "==", date)
  );
  const snap = await getDocs(q);
  return snap.empty ? null : (snap.docs[0].data() as StepsLog);
}

export async function saveStepsLog(log: StepsLog): Promise<void> {
  const ref = doc(db, "stepsLogs", log.id);
  await setDoc(ref, log);
}
