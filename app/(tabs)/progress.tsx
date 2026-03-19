import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
  StatusBar,
  Dimensions,
  Platform,
} from "react-native";
import {
  Ionicons,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const TIMEFRAMES = ["Week", "Month", "Year"];

export default function ProgressScreen() {
  const [activeTab, setActiveTab] = useState("Week");

  // Entrance and UI Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  const glowPulse = useRef(new Animated.Value(0.4)).current;

  // Staggered Bar Animations for the sleek mock chart
  const barHeights = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  // Target heights (percentages) for the bars
  const targetHeights = [30, 60, 45, 100, 80, 50, 90];
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  useEffect(() => {
    // Screen entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous Glow
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0.4,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Animate bars springing up
    const barAnimations = targetHeights.map((target, index) =>
      Animated.spring(barHeights[index], {
        toValue: target,
        tension: 15,
        friction: 5,
        useNativeDriver: false, // Height cannot use native driver
      }),
    );
    Animated.stagger(100, barAnimations).start();
  }, []);

  return (
    <LinearGradient
      colors={["#0A0F1A", "#05070D"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <Animated.ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideUpAnim }] }}
      >
        {/* HEADER */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Progress</Text>
          <TouchableOpacity activeOpacity={0.7} style={styles.shareBtn}>
            <Ionicons name="share-outline" size={20} color="#00E5FF" />
          </TouchableOpacity>
        </View>

        {/* TIME SEGMENT CONTROL */}
        <View style={styles.segmentContainer}>
          {TIMEFRAMES.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tab)}
                style={styles.segmentBtnWrapper}
              >
                {isActive ? (
                  <LinearGradient
                    colors={[
                      "rgba(0, 229, 255, 0.2)",
                      "rgba(0, 153, 255, 0.05)",
                    ]}
                    style={styles.segmentBtnActive}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                  >
                    <Text style={styles.segmentTextActive}>{tab}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.segmentBtnInactive}>
                    <Text style={styles.segmentTextInactive}>{tab}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* HERO METRIC: THE PERFORMANCE RING/CHART */}
        <View style={styles.heroChartCard}>
          <Animated.View
            style={[styles.glowBackground, { opacity: glowPulse }]}
          />

          <Text style={styles.chartTitle}>Activity Score</Text>
          <View style={styles.scoreRow}>
            <Text style={styles.scoreText}>92</Text>
            <Text style={styles.scoreSub}> /100</Text>
          </View>
          <Text style={styles.chartInsight}>+12% higher than last week</Text>

          {/* BEAUTIFUL MOCK BAR CHART */}
          <View style={styles.barChartContainer}>
            {days.map((day, i) => (
              <View key={i} style={styles.barColumn}>
                <View style={styles.barBackground}>
                  <Animated.View
                    style={[
                      styles.barFill,
                      {
                        height: barHeights[i].interpolate({
                          inputRange: [0, 100],
                          outputRange: ["0%", "100%"],
                        }),
                      },
                      targetHeights[i] === 100 && styles.barFillHighest, // Highlight the max bar
                    ]}
                  >
                    {targetHeights[i] === 100 && (
                      <LinearGradient
                        colors={["#00E5FF", "#0099FF"]}
                        style={StyleSheet.absoluteFill}
                      />
                    )}
                  </Animated.View>
                </View>
                <Text
                  style={[
                    styles.barDayText,
                    targetHeights[i] === 100 && { color: "#00E5FF" },
                  ]}
                >
                  {day}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* GRID STATS */}
        <View style={styles.statsGrid}>
          <StatCard title="Workouts" value="4" icon="barbell" isGlow />
          <StatCard title="Volume" value="12.5k" sub="lbs" icon="analytics" />
          <StatCard title="Active Time" value="5h 20m" icon="time" />
          <StatCard title="Strain" value="14.2" icon="fitness" />
        </View>

        {/* AI INSIGHT SECTION */}
        <LinearGradient
          colors={["rgba(255,255,255,0.04)", "rgba(255,255,255,0.01)"]}
          style={styles.aiInsightCard}
        >
          <View style={styles.aiHeader}>
            <LinearGradient
              colors={["#00E5FF", "#0055FF"]}
              style={styles.aiIconBg}
            >
              <MaterialCommunityIcons
                name="lightning-bolt"
                size={18}
                color="#05070D"
              />
            </LinearGradient>
            <Text style={styles.aiTitle}>Performance Insight</Text>
          </View>
          <Text style={styles.aiBody}>
            Your consistency is peaking. Your chest volume has increased by 15%
            over the past 4 weeks, placing you in the top 5% of users in your
            tier.
          </Text>
        </LinearGradient>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>
    </LinearGradient>
  );
}

// ----------------------------------------------------
// Reusable Glass Stat Card Component
// ----------------------------------------------------
const StatCard = ({
  title,
  value,
  sub,
  icon,
  isGlow,
}: {
  title: string;
  value: string;
  sub?: string;
  icon: any;
  isGlow?: boolean;
}) => (
  <View style={styles.statCardWrapper}>
    {isGlow && <View style={styles.statGlow} />}
    <LinearGradient
      colors={["rgba(255,255,255,0.03)", "rgba(255,255,255,0.01)"]}
      style={styles.statCard}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.statHeader}>
        <Ionicons name={icon} size={16} color="#8A99B8" />
        <Text style={styles.statTitle}>{title}</Text>
      </View>
      <View style={styles.statValueRow}>
        <Text style={[styles.statValue, isGlow && { color: "#00E5FF" }]}>
          {value}
        </Text>
        {sub && <Text style={styles.statSub}>{sub}</Text>}
      </View>
    </LinearGradient>
  </View>
);

// ----------------------------------------------------
// Premium Styling
// ----------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 24,
    minHeight: Dimensions.get("window").height,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    letterSpacing: -0.5,
  },
  shareBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  segmentContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 20,
    padding: 6,
    marginBottom: 35,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  segmentBtnWrapper: {
    flex: 1,
  },
  segmentBtnActive: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.3)",
    shadowColor: "#00E5FF",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  segmentBtnInactive: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 14,
  },
  segmentTextActive: {
    color: "#00E5FF",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  segmentTextInactive: {
    color: "#8A99B8",
    fontSize: 14,
    fontWeight: "600",
  },
  heroChartCard: {
    position: "relative",
    borderRadius: 32,
    padding: 28,
    backgroundColor: "#0F1524",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
    marginBottom: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
    elevation: 15,
  },
  glowBackground: {
    position: "absolute",
    top: -20,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(0, 229, 255, 0.08)", // Soft cyan glow
    filter: Platform.OS === "ios" ? "blur(20px)" : undefined, // Pure elite iOS glass feel
  },
  chartTitle: {
    color: "#8A99B8",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 6,
  },
  scoreText: {
    color: "#FFFFFF",
    fontSize: 56,
    fontWeight: "900",
    letterSpacing: -2,
    textShadowColor: "rgba(0,229,255,0.3)",
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 15,
  },
  scoreSub: {
    color: "#4A5B7D",
    fontSize: 20,
    fontWeight: "700",
  },
  chartInsight: {
    color: "#00E5FF",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 32,
  },
  barChartContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    height: 120, // Strict height for the bars to grow into
    alignItems: "flex-end",
  },
  barColumn: {
    alignItems: "center",
    width: 32,
  },
  barBackground: {
    width: 12,
    height: 90,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 6,
    justifyContent: "flex-end",
    marginBottom: 10,
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    backgroundColor: "#2A3654", // Inactive bar color
    borderRadius: 6,
  },
  barFillHighest: {
    backgroundColor: "transparent", // Gradient handles this via absolute fill
    shadowColor: "#00E5FF",
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  barDayText: {
    color: "#8A99B8",
    fontSize: 11,
    fontWeight: "700",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  statCardWrapper: {
    width: (width - 48 - 16) / 2, // Half width minus padding and gap
    marginBottom: 16,
    position: "relative",
  },
  statGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 229, 255, 0.1)",
    borderRadius: 24,
    transform: [{ scale: 1.05 }],
    filter: Platform.OS === "ios" ? "blur(10px)" : undefined,
  },
  statCard: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  statTitle: {
    color: "#8A99B8",
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 8,
  },
  statValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: -1,
  },
  statSub: {
    color: "#4A5B7D",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 4,
  },
  aiInsightCard: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.15)",
    shadowColor: "#00E5FF",
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  aiHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  aiIconBg: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  aiTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  aiBody: {
    color: "#B4C4D9",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },
});
