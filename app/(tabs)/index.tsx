import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  Easing,
  StatusBar,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  // Premium Pulse Animation for the AI/System status
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.5,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={["#0D1321", "#05070D"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER SECTION */}
        <View style={styles.headerContainer}>
          <View>
            <Text style={styles.systemText}>FITNOVA SYSTEM</Text>
            <Text style={styles.greeting}>Sarthak</Text>
          </View>
          <View style={styles.levelBadgeWrapper}>
            <LinearGradient
              colors={["rgba(0, 229, 255, 0.15)", "rgba(0, 229, 255, 0.05)"]}
              style={styles.levelBadge}
            >
              <Text style={styles.levelText}>LEVEL 1</Text>
            </LinearGradient>
          </View>
        </View>

        {/* SYSTEM STATUS NOTIFICATION */}
        <Animated.View style={{ opacity: pulseAnim }}>
          <LinearGradient
            colors={["rgba(0, 229, 255, 0.12)", "rgba(0, 229, 255, 0.02)"]}
            style={styles.statusBanner}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons
              name="flash"
              size={18}
              color="#00E5FF"
              style={styles.flashIcon}
            />
            <Text style={styles.statusText}>
              System adapting your training for today
            </Text>
          </LinearGradient>
        </Animated.View>

        {/* TODAY'S ADAPTIVE PLAN (HERO CARD) */}
        <LinearGradient
          colors={["#161E33", "#0F1524"]}
          style={styles.heroCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroHeader}>
            <Text style={styles.heroTitle}>Today's Adaptive Plan</Text>
            <View style={styles.heroBadge}>
              <View style={styles.heroBadgeDot} />
              <Text style={styles.heroBadgeText}>LIVE</Text>
            </View>
          </View>

          <Text style={styles.heroSub}>
            Push workout • Chest + Triceps • 45 mins
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.primaryButtonWrapper}
          >
            <LinearGradient
              colors={["#00E5FF", "#0099FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>Start Session</Text>
              <Ionicons name="arrow-forward" size={20} color="#05070D" />
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>

        {/* METRICS ROW */}
        <View style={styles.metricsRow}>
          <MetricCard title="Workouts" value="0" />
          <MetricCard title="Calories" value="0" />
          <MetricCard title="Streak" value="0" />
        </View>

        {/* AI COACH INSIGHT */}
        <LinearGradient
          colors={["rgba(255, 255, 255, 0.04)", "rgba(255, 255, 255, 0.01)"]}
          style={styles.coachCard}
        >
          <View style={styles.coachHeader}>
            <LinearGradient
              colors={["#00E5FF", "#0099FF"]}
              style={styles.coachIconBg}
            >
              <MaterialCommunityIcons
                name="robot-outline"
                size={18}
                color="#05070D"
              />
            </LinearGradient>
            <Text style={styles.coachTitle}>AI Coach Insight</Text>
          </View>
          <Text style={styles.coachBody}>
            You're recovering well. Increase intensity by 5% today to maximize
            hypertrophy without elevated injury risk.
          </Text>
        </LinearGradient>

        <View style={{ height: 100 }} />
      </ScrollView>
    </LinearGradient>
  );
}

// Reusable Sub-Component
const MetricCard = ({ title, value }: { title: string; value: string }) => (
  <LinearGradient
    colors={["#131B2B", "#0A0F1A"]}
    style={styles.metricCard}
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
  >
    <Text style={styles.metricValue}>{value}</Text>
    <Text style={styles.metricTitle}>{title}</Text>
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 60, // Accommodate for translucent status bar
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  systemText: {
    color: "#00E5FF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2.5,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  greeting: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  levelBadgeWrapper: {
    borderRadius: 100,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.3)",
  },
  levelBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  levelText: {
    color: "#00E5FF",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },
  statusBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.2)",
  },
  flashIcon: {
    marginRight: 12,
    shadowColor: "#00E5FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  statusText: {
    color: "#00E5FF",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  heroCard: {
    borderRadius: 32,
    padding: 28,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
    elevation: 15,
  },
  heroHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 229, 255, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  heroBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#00E5FF",
    marginRight: 6,
  },
  heroBadgeText: {
    color: "#00E5FF",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  heroSub: {
    color: "#8A99B8",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 32,
  },
  primaryButtonWrapper: {
    shadowColor: "#00E5FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    borderRadius: 20,
  },
  primaryButton: {
    flexDirection: "row",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "space-between",
  },
  primaryButtonText: {
    color: "#05070D",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  metricCard: {
    borderRadius: 24,
    width: (width - 48 - 24) / 3, // ScreenWidth - margins(24*2) - gaps(12*2)
    paddingVertical: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.03)",
  },
  metricValue: {
    color: "#00E5FF",
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 8,
    textShadowColor: "rgba(0, 229, 255, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  metricTitle: {
    color: "#8A99B8",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  coachCard: {
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  coachHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  coachIconBg: {
    width: 32,
    height: 32,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  coachTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  coachBody: {
    color: "#B4C4D9",
    fontSize: 14,
    lineHeight: 24,
    fontWeight: "500",
  },
});
