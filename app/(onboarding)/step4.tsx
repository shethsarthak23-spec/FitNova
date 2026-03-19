import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "@/constants/colors";
import { OnboardingStep } from "@/components/onboarding/OnboardingStep";
import { WorkoutLocation } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useUser } from "@/context/UserContext";
import { saveUserProfile } from "@/lib/firestoreService";
import { generateWorkoutPlan } from "@/lib/workoutGenerator";
import { UserProfile, WorkoutPlan } from "@/lib/types";

const ONBOARDING_KEY = "@fitnova_onboarding";

const DAY_OPTIONS = [2, 3, 4, 5, 6];

export default function Step4Screen() {
  const { user } = useAuth();
  const { updateWorkoutPlan, refreshProfile } = useUser();
  const [days, setDays] = useState(3);
  const [location, setLocation] = useState<WorkoutLocation>("gym");
  const [loading, setLoading] = useState(false);

  const handleFinish = async () => {
    setLoading(true);

    try {
      if (!user) {
        console.log("User not found");
        return;
      }

      const existing = await AsyncStorage.getItem(ONBOARDING_KEY);
      const storedData = existing ? JSON.parse(existing) : {};

      console.log("Stored Data:", storedData);

      const profile: UserProfile = {
        uid: user.uid,
        email: user.email || "",
        nickname: storedData.nickname || "Champion",
        avatarId: storedData.avatarId || "warrior",
        age: storedData.age || 25,
        height: storedData.height || 175,
        weight: storedData.weight || 75,
        fitnessGoal: storedData.fitnessGoal || "maintain",
        experienceLevel: storedData.experienceLevel || "beginner",
        workoutDaysPerWeek: days,
        workoutLocation: location,
        createdAt: Date.now(),
        onboardingComplete: true,
      };

      console.log("Profile:", profile);

      // 🔥 TEMP: disable firebase to test navigation
      // await saveUserProfile(profile);
      // await updateWorkoutPlan(plan);
      // await refreshProfile();

      console.log("Navigation happening...");
      await AsyncStorage.setItem("onboardingComplete", "true");
      router.replace("/");
    } catch (e) {
      console.error("Onboarding finish error:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <OnboardingStep
      step={4}
      totalSteps={4}
      title="Training setup"
      subtitle="How many days per week and where do you train?"
      onBack={() => router.back()}
      onNext={handleFinish}
      nextLabel="Build My Plan"
      loading={loading}
    >
      <View style={styles.content}>
        <Text style={styles.sectionLabel}>Days per week</Text>
        <View style={styles.daysRow}>
          {DAY_OPTIONS.map((d) => (
            <Pressable
              key={d}
              style={[styles.dayChip, days === d && styles.dayChipSelected]}
              onPress={() => setDays(d)}
            >
              <Text
                style={[
                  styles.dayChipText,
                  days === d && styles.dayChipTextSelected,
                ]}
              >
                {d}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 24 }]}>
          Training location
        </Text>
        <View style={styles.locationRow}>
          <Pressable
            style={[
              styles.locationCard,
              location === "gym" && styles.locationCardSelected,
            ]}
            onPress={() => setLocation("gym")}
          >
            <Ionicons
              name="barbell-outline"
              size={32}
              color={location === "gym" ? Colors.accent : Colors.textMuted}
            />
            <Text
              style={[
                styles.locationLabel,
                location === "gym" && styles.locationLabelSelected,
              ]}
            >
              Gym
            </Text>
            <Text style={styles.locationDesc}>Full equipment access</Text>
          </Pressable>
          <Pressable
            style={[
              styles.locationCard,
              location === "home" && styles.locationCardSelected,
            ]}
            onPress={() => setLocation("home")}
          >
            <Ionicons
              name="home-outline"
              size={32}
              color={location === "home" ? Colors.accent : Colors.textMuted}
            />
            <Text
              style={[
                styles.locationLabel,
                location === "home" && styles.locationLabelSelected,
              ]}
            >
              Home
            </Text>
            <Text style={styles.locationDesc}>Minimal equipment</Text>
          </Pressable>
        </View>

        <View style={styles.infoBox}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={Colors.accent}
          />
          <Text style={styles.infoText}>
            We'll generate a custom {days}-day split based on your goals. You
            can edit it anytime.
          </Text>
        </View>
      </View>
    </OnboardingStep>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textSecondary,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  daysRow: { flexDirection: "row", gap: 10 },
  dayChip: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayChipSelected: {
    backgroundColor: "rgba(0,229,255,0.1)",
    borderColor: Colors.accent,
  },
  dayChipText: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.textMuted,
    fontFamily: "Inter_700Bold",
  },
  dayChipTextSelected: { color: Colors.accent },
  locationRow: { flexDirection: "row", gap: 12 },
  locationCard: {
    flex: 1,
    backgroundColor: Colors.surfaceCard,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  locationCardSelected: {
    borderColor: Colors.accent,
    backgroundColor: "rgba(0,229,255,0.06)",
  },
  locationLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.textMuted,
    fontFamily: "Inter_700Bold",
  },
  locationLabelSelected: { color: Colors.accent },
  locationDesc: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  infoBox: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "rgba(0,229,255,0.05)",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,229,255,0.15)",
    marginTop: 8,
    alignItems: "flex-start",
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
  },
});
