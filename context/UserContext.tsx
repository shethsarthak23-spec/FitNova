import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";
import { useAuth } from "./AuthContext";
import { getUserProfile, saveUserProfile } from "@/lib/firestoreService";
import { UserProfile, WorkoutPlan } from "@/lib/types";
import { getWorkoutPlan, saveWorkoutPlan } from "@/lib/firestoreService";

interface UserContextValue {
  profile: UserProfile | null;
  workoutPlan: WorkoutPlan | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  updateWorkoutPlan: (plan: WorkoutPlan) => Promise<void>;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    if (!user) {
      setProfile(null);
      setWorkoutPlan(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [p, wp] = await Promise.all([
        getUserProfile(user.uid),
        getWorkoutPlan(user.uid),
      ]);
      setProfile(p);
      setWorkoutPlan(wp);
    } catch (e) {
      console.error("Error loading profile:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();
  }, [user]);

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!user || !profile) return;
    const updated = { ...profile, ...data };
    setProfile(updated);
    await saveUserProfile(updated);
  };

  const updateWorkoutPlan = async (plan: WorkoutPlan) => {
    setWorkoutPlan(plan);
    await saveWorkoutPlan(plan);
  };

  const value = useMemo(
    () => ({ profile, workoutPlan, loading, refreshProfile, updateProfile, updateWorkoutPlan }),
    [profile, workoutPlan, loading]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
