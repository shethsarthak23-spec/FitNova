import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Platform,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "@/constants/colors";
import { OnboardingStep } from "@/components/onboarding/OnboardingStep";

const ONBOARDING_KEY = "@fitnova_onboarding";

export default function Step2Screen() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const isValid =
    Number(age) >= 10 && Number(age) <= 100 &&
    Number(height) >= 100 && Number(height) <= 250 &&
    Number(weight) >= 30 && Number(weight) <= 300;

  const handleNext = async () => {
    if (!isValid) return;
    const existing = await AsyncStorage.getItem(ONBOARDING_KEY);
    const current = existing ? JSON.parse(existing) : {};
    await AsyncStorage.setItem(
      ONBOARDING_KEY,
      JSON.stringify({ ...current, age: Number(age), height: Number(height), weight: Number(weight) })
    );
    router.push("/(onboarding)/step3");
  };

  return (
    <OnboardingStep
      step={2}
      totalSteps={4}
      title="Your measurements"
      subtitle="Used to personalize your plan and track progress"
      onBack={() => router.back()}
      onNext={handleNext}
      nextDisabled={!isValid}
    >
      <View style={styles.content}>
        <FieldRow
          label="Age"
          value={age}
          onChangeText={setAge}
          unit="years"
          placeholder="25"
          max={3}
        />
        <FieldRow
          label="Height"
          value={height}
          onChangeText={setHeight}
          unit="cm"
          placeholder="175"
          max={3}
        />
        <FieldRow
          label="Weight"
          value={weight}
          onChangeText={setWeight}
          unit="kg"
          placeholder="75"
          max={3}
        />
      </View>
    </OnboardingStep>
  );
}

function FieldRow({
  label,
  value,
  onChangeText,
  unit,
  placeholder,
  max,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  unit: string;
  placeholder: string;
  max: number;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(t) => onChangeText(t.replace(/[^0-9.]/g, ""))}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          keyboardType="numeric"
          maxLength={max}
          selectionColor={Colors.accent}
        />
        <View style={styles.unitBadge}>
          <Text style={styles.unitText}>{unit}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16 },
  row: {
    backgroundColor: Colors.surfaceCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.accent,
    fontFamily: "Inter_700Bold",
    textAlign: "right",
    minWidth: 64,
  },
  unitBadge: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  unitText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: "Inter_500Medium",
  },
});
