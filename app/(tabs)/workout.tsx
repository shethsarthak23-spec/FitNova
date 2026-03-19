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
import { Ionicons, Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

// Mock Data for the Weekly Calendar
const WEEK_DAYS = [
  { day: "THU", date: "12" },
  { day: "FRI", date: "13" },
  { day: "SAT", date: "14" },
  { day: "SUN", date: "15", isToday: true },
  { day: "MON", date: "16" },
  { day: "TUE", date: "17" },
  { day: "WED", date: "18" },
];

export default function WorkoutScreen() {
  const [selectedDate, setSelectedDate] = useState("15");

  // Floating animation for the Moon hero asset
  const floatAnim = useRef(new Animated.Value(0)).current;

  // Pulse animation for the "Today" start button glow
  const pulseAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    // Elegant levitation animation for the center moon icon
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -12, // Move up slightly
          duration: 3500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0, // Settle back down
          duration: 3500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Pulse the button opacity/scale gently
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1, // Full opacity/brightness
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.6, // Dim down
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={["#0A0F1A", "#05070D"]} // Deep space premium dark background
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
        {/* HEADER */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Workout</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <LinearGradient
              colors={["rgba(0, 229, 255, 0.15)", "rgba(0, 153, 255, 0.02)"]}
              style={styles.editPlanButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Feather
                name="edit"
                size={12}
                color="#00E5FF"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.editPlanText}>Edit Plan</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* HORIZONTAL CALENDAR PICKER */}
        <View style={styles.calendarContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.calendarScroll}
          >
            {WEEK_DAYS.map((item, index) => {
              const isSelected = selectedDate === item.date;
              return (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.8}
                  onPress={() => setSelectedDate(item.date)}
                  style={styles.dateCardWrapper}
                >
                  <LinearGradient
                    colors={
                      isSelected
                        ? ["#00E5FF", "#0099FF"]
                        : ["rgba(255,255,255,0.04)", "rgba(255,255,255,0.01)"]
                    }
                    style={[
                      styles.dateCard,
                      isSelected && styles.dateCardActive,
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        isSelected && styles.dayTextActive,
                      ]}
                    >
                      {item.day}
                    </Text>
                    <Text
                      style={[
                        styles.dateText,
                        isSelected && styles.dateTextActive,
                      ]}
                    >
                      {item.date}
                    </Text>

                    {/* Tiny glowing dot if the unselected day is physically "Today" */}
                    {item.isToday && !isSelected && (
                      <View style={styles.todayIndicator} />
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* TODAY SECTION HEADER */}
        <View style={styles.todayHeaderRow}>
          <Text style={styles.todayTitle}>Today</Text>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.startButtonWrapper}
          >
            <Animated.View style={{ opacity: pulseAnim }}>
              <View style={styles.startBadgeGlow} />
            </Animated.View>
            <LinearGradient
              colors={["#00E5FF", "#00BFFF"]}
              style={styles.startButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.startButtonText}>Start</Text>
              <Ionicons name="arrow-forward" size={16} color="#05070D" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* REST DAY HERO SECTION */}
        {/* We use flex layout to center this in the remaining screen space */}
        <View style={styles.heroContainer}>
          <Animated.View
            style={[
              styles.moonContainer,
              { transform: [{ translateY: floatAnim }] },
            ]}
          >
            <Ionicons name="moon-outline" size={80} color="#8A99B8" />
            <View style={styles.moonGlow} />
          </Animated.View>

          <Text style={styles.restDayTitle}>Rest Day</Text>
          <Text style={styles.restDaySubtitle}>
            Recovery is part of the journey. Rest up!
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

// ----------------------------------------------------
// Premium Styling
// ----------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingBottom: 40,
    minHeight: height, // Ensures the layout stretches down perfectly
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 35,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.5,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", // Gives that elegant editorial look seen in luxury brands
  },
  editPlanButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.4)",
  },
  editPlanText: {
    color: "#00E5FF",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  calendarContainer: {
    marginBottom: 45,
  },
  calendarScroll: {
    paddingHorizontal: 20, // Add scroll edge padding
    gap: 12,
  },
  dateCardWrapper: {
    shadowColor: "#00E5FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0,
    shadowRadius: 10,
  },
  dateCard: {
    width: 66,
    height: 90,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.04)",
    marginHorizontal: 4,
  },
  dateCardActive: {
    borderColor: "#00E5FF",
    shadowOpacity: 0.4,
    elevation: 8,
    transform: [{ scale: 1.02 }], // Slight pop effect
  },
  dayText: {
    color: "#8A99B8",
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 6,
    letterSpacing: 1.5,
  },
  dayTextActive: {
    color: "#05070D", // Dark text on bright background
  },
  dateText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
  },
  dateTextActive: {
    color: "#05070D", // Dark text on bright background
  },
  todayIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#00E5FF",
    position: "absolute",
    bottom: 10,
    shadowColor: "#00E5FF",
    shadowRadius: 4,
    shadowOpacity: 0.8,
  },
  todayHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 60, // Deep spacing before the central hero content
  },
  todayTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  startButtonWrapper: {
    position: "relative",
    shadowColor: "#00E5FF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
    borderRadius: 16,
  },
  startBadgeGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#00E5FF",
    borderRadius: 16,
    transform: [{ scale: 1.2 }],
    opacity: 0.3,
    filter: Platform.OS === "ios" ? "blur(8px)" : undefined,
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 16,
  },
  startButtonText: {
    color: "#05070D",
    fontSize: 14,
    fontWeight: "900",
    marginRight: 6,
  },
  heroContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 100, // Offset for typical bottom tab bars
  },
  moonContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    position: "relative",
    width: 140,
    height: 140,
  },
  moonGlow: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#8A99B8",
    opacity: 0.15,
    transform: [{ scale: 2 }], // Expands the glow softly
  },
  restDayTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  restDaySubtitle: {
    color: "#8A99B8",
    fontSize: 14,
    fontWeight: "500",
    letterSpacing: 0.5,
  },
});
