import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "@/constants/colors";
import { OnboardingStep } from "@/components/onboarding/OnboardingStep";
import { FitnessGoal, ExperienceLevel } from "@/lib/types";

const ONBOARDING_KEY = "@fitnova_onboarding";

const GOALS: Array<{ id: FitnessGoal; label: string; desc: string; icon: string }> = [
  { id: "cut", label: "Cut", desc: "Lose fat, reveal muscle", icon: "flame-outline" },
  { id: "bulk", label: "Bulk", desc: "Build mass & strength", icon: "barbell-outline" },
  { id: "maintain", label: "Maintain", desc: "Stay consistent & healthy", icon: "pulse-outline" },
];

const LEVELS: Array<{ id: ExperienceLevel; label: string; desc: string }> = [
  { id: "beginner", label: "Beginner", desc: "Less than 1 year training" },
  { id: "intermediate", label: "Intermediate", desc: "1-3 years of consistent training" },
  { id: "advanced", label: "Advanced", desc: "3+ years, knows the craft" },
];

export default function Step3Screen() {
  const [goal, setGoal] = useState<FitnessGoal>("maintain");
  const [level, setLevel] = useState<ExperienceLevel>("beginner");

  const handleNext = async () => {
    const existing = await AsyncStorage.getItem(ONBOARDING_KEY);
    const current = existing ? JSON.parse(existing) : {};
    await AsyncStorage.setItem(
      ONBOARDING_KEY,
      JSON.stringify({ ...current, fitnessGoal: goal, experienceLevel: level })
    );
    router.push("/(onboarding)/step4");
  };

  return (
    <OnboardingStep
      step={3}
      totalSteps={4}
      title="Your fitness goals"
      subtitle="We'll tailor your plan to match your ambitions"
      onBack={() => router.back()}
      onNext={handleNext}
    >
      <View style={styles.content}>
        <Text style={styles.sectionLabel}>Primary Goal</Text>
        <View style={styles.optionList}>
          {GOALS.map((g) => (
            <Pressable
              key={g.id}
              style={[styles.option, goal === g.id && styles.optionSelected]}
              onPress={() => setGoal(g.id)}
            >
              <View style={[styles.optionIcon, goal === g.id && styles.optionIconSelected]}>
                <Ionicons
                  name={g.icon as any}
                  size={22}
                  color={goal === g.id ? Colors.background : Colors.accent}
                />
              </View>
              <View style={styles.optionText}>
                <Text style={[styles.optionLabel, goal === g.id && styles.optionLabelSelected]}>
                  {g.label}
                </Text>
                <Text style={styles.optionDesc}>{g.desc}</Text>
              </View>
              {goal === g.id ? (
                <Ionicons name="checkmark-circle" size={22} color={Colors.accent} />
              ) : null}
            </Pressable>
          ))}
        </View>

        <Text style={[styles.sectionLabel, { marginTop: 16 }]}>Experience Level</Text>
        <View style={styles.optionList}>
          {LEVELS.map((l) => (
            <Pressable
              key={l.id}
              style={[styles.option, level === l.id && styles.optionSelected]}
              onPress={() => setLevel(l.id)}
            >
              <View style={styles.optionText}>
                <Text style={[styles.optionLabel, level === l.id && styles.optionLabelSelected]}>
                  {l.label}
                </Text>
                <Text style={styles.optionDesc}>{l.desc}</Text>
              </View>
              {level === l.id ? (
                <Ionicons name="checkmark-circle" size={22} color={Colors.accent} />
              ) : null}
            </Pressable>
          ))}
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
    marginBottom: 4,
  },
  optionList: { gap: 10 },
  option: {
    backgroundColor: Colors.surfaceCard,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionSelected: {
    borderColor: Colors.accent,
    backgroundColor: "rgba(0,229,255,0.06)",
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(0,229,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  optionIconSelected: {
    backgroundColor: Colors.accent,
  },
  optionText: { flex: 1 },
  optionLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  optionLabelSelected: { color: Colors.accent },
  optionDesc: {
    fontSize: 12,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
});
