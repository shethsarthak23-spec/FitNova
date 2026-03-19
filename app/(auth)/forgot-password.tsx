import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleReset = async () => {
    if (!email) {
      setError("Please enter your email");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await resetPassword(email.trim());
      setSent(true);
    } catch (e: any) {
      setError(e?.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topPad, paddingBottom: insets.bottom + 24 }]}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={24} color={Colors.text} />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Ionicons name="key-outline" size={48} color={Colors.accent} />
        </View>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.subtitle}>
          Enter your email and we'll send you a reset link
        </Text>

        {sent ? (
          <View style={styles.successBox}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.accentGreen} />
            <Text style={styles.successText}>
              Reset link sent! Check your inbox.
            </Text>
          </View>
        ) : (
          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={handleReset}
              leftIcon={<Ionicons name="mail-outline" size={18} color={Colors.textMuted} />}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Button
              title="Send Reset Link"
              onPress={handleReset}
              loading={loading}
              fullWidth
              style={styles.btn}
            />
          </View>
        )}

        {sent ? (
          <Button
            title="Back to Login"
            onPress={() => router.replace("/(auth)/login")}
            variant="ghost"
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 24 },
  backButton: {
    width: 40, height: 40,
    alignItems: "center", justifyContent: "center",
    marginBottom: 8,
  },
  content: { flex: 1, justifyContent: "center", gap: 16 },
  iconWrap: {
    width: 80, height: 80,
    borderRadius: 24,
    backgroundColor: "rgba(0,229,255,0.1)",
    alignItems: "center", justifyContent: "center",
    alignSelf: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
  form: { gap: 16 },
  error: {
    color: Colors.danger,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  btn: { marginTop: 8, paddingVertical: 18, borderRadius: 16 },
  successBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(0,214,143,0.1)",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(0,214,143,0.3)",
  },
  successText: {
    flex: 1,
    fontSize: 15,
    color: Colors.accentGreen,
    fontFamily: "Inter_500Medium",
  },
});
