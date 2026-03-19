import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/colors";
import { Button } from "@/components/ui/Button";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["rgba(0,229,255,0.15)", "transparent"]}
        style={styles.topGlow}
      />
      <LinearGradient
        colors={["rgba(123,97,255,0.12)", "transparent"]}
        style={styles.bottomGlow}
        start={{ x: 1, y: 1 }}
        end={{ x: 0, y: 0 }}
      />

      <View style={styles.heroSection}>
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={[Colors.accent, Colors.accentSecondary]}
            style={styles.iconGradient}
          >
            <Ionicons name="flash" size={52} color="#fff" />
          </LinearGradient>
        </View>

        <Text style={styles.brand}>FitNova</Text>
        <Text style={styles.tagline}>
          Your premium fitness{"\n"}companion
        </Text>

        <View style={styles.features}>
          {[
            { icon: "fitness", label: "Smart workout splits" },
            { icon: "trending-up", label: "Progress tracking" },
            { icon: "water", label: "Water & steps goals" },
          ].map((f) => (
            <View key={f.label} style={styles.featureRow}>
              <View style={styles.featureDot}>
                <Ionicons name={f.icon as any} size={16} color={Colors.accent} />
              </View>
              <Text style={styles.featureText}>{f.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.actions, { paddingBottom: bottomPad + 24 }]}>
        <Button
          title="Get Started"
          onPress={() => router.push("/(auth)/signup")}
          fullWidth
          style={styles.primaryBtn}
          textStyle={{ fontSize: 17, fontFamily: "Inter_700Bold" }}
        />
        <Pressable
          style={styles.loginLink}
          onPress={() => router.push("/(auth)/login")}
        >
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text style={{ color: Colors.accent }}>Log In</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
  },
  topGlow: {
    position: "absolute",
    top: 0,
    left: -100,
    width: width + 200,
    height: height * 0.5,
  },
  bottomGlow: {
    position: "absolute",
    bottom: 0,
    right: -100,
    width: width + 200,
    height: height * 0.4,
  },
  heroSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 0,
  },
  iconContainer: {
    marginBottom: 24,
  },
  iconGradient: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    fontSize: 48,
    fontWeight: "800",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
    marginBottom: 12,
  },
  tagline: {
    fontSize: 20,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 30,
    marginBottom: 40,
  },
  features: {
    gap: 14,
    alignSelf: "stretch",
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: Colors.surfaceCard,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  featureDot: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(0,229,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: {
    fontSize: 15,
    color: Colors.text,
    fontFamily: "Inter_500Medium",
  },
  actions: {
    gap: 16,
  },
  primaryBtn: {
    backgroundColor: Colors.accent,
    paddingVertical: 18,
    borderRadius: 16,
  },
  loginLink: {
    alignItems: "center",
    paddingVertical: 8,
  },
  loginText: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
});
