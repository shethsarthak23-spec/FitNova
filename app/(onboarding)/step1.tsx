import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "@/constants/colors";
import { OnboardingStep } from "@/components/onboarding/OnboardingStep";
import { AVATARS } from "@/lib/types";

const ONBOARDING_KEY = "@fitnova_onboarding";

export default function Step1Screen() {
  const [nickname, setNickname] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("warrior");

  const isValid = nickname.trim().length >= 2;

  const handleNext = async () => {
    if (!isValid) return;
    const existing = await AsyncStorage.getItem(ONBOARDING_KEY);
    const current = existing ? JSON.parse(existing) : {};
    await AsyncStorage.setItem(
      ONBOARDING_KEY,
      JSON.stringify({ ...current, nickname: nickname.trim(), avatarId: selectedAvatar })
    );
    router.push("/(onboarding)/step2");
  };

  return (
    <OnboardingStep
      step={1}
      totalSteps={4}
      title="What should we call you?"
      subtitle="Pick a nickname and your training avatar"
      onNext={handleNext}
      nextDisabled={!isValid}
    >
      <View style={styles.content}>
        <TextInput
          style={[styles.nicknameInput, !nickname && styles.nicknameInputEmpty]}
          value={nickname}
          onChangeText={setNickname}
          placeholder="e.g. Beast, Champ, Titan..."
          placeholderTextColor={Colors.textMuted}
          selectionColor={Colors.accent}
          maxLength={20}
          autoFocus
          returnKeyType="next"
        />
        <Text style={styles.hint}>2-20 characters</Text>

        <Text style={styles.sectionTitle}>Choose your avatar</Text>
        <View style={styles.avatarGrid}>
          {AVATARS.map((avatar) => (
            <Pressable
              key={avatar.id}
              style={[
                styles.avatarCard,
                selectedAvatar === avatar.id && styles.avatarCardSelected,
              ]}
              onPress={() => setSelectedAvatar(avatar.id)}
            >
              <Text style={styles.avatarEmoji}>{avatar.emoji}</Text>
              <Text style={styles.avatarName}>{avatar.name}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </OnboardingStep>
  );
}

const styles = StyleSheet.create({
  content: { gap: 8 },
  nicknameInput: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.accent,
    paddingVertical: 18,
    paddingHorizontal: 20,
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  nicknameInputEmpty: {
    borderColor: Colors.border,
  },
  hint: {
    fontSize: 12,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.textSecondary,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 16,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  avatarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  avatarCard: {
    flex: 1,
    minWidth: "28%",
    aspectRatio: 1,
    backgroundColor: Colors.surfaceCard,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.border,
    gap: 4,
  },
  avatarCardSelected: {
    borderColor: Colors.accent,
    backgroundColor: "rgba(0,229,255,0.08)",
  },
  avatarEmoji: {
    fontSize: 32,
  },
  avatarName: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.textSecondary,
    fontFamily: "Inter_600SemiBold",
  },
});
