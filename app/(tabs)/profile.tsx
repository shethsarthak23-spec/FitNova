import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons, Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

// ------------------------------------------------------------------
// Creative Enhancement: Mock Badges Data for a more engaging profile
// ------------------------------------------------------------------
const ACHIEVEMENTS = [
  {
    id: "1",
    title: "7 Day Streak",
    icon: "flame",
    colors: ["#FF453A", "#FF9F0A"],
  },
  {
    id: "2",
    title: "Top 5% Lifter",
    icon: "trophy",
    colors: ["#FFD60A", "#FF9F0A"],
  },
  {
    id: "3",
    title: "10K Volume",
    icon: "barbell",
    colors: ["#00E5FF", "#0055FF"],
  },
  {
    id: "4",
    title: "Early Bird",
    icon: "partly-sunny",
    colors: ["#BF5AF2", "#5E5CE6"],
  },
];

export default function ProfileScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(20)).current;
  const ringScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Elegant reveal animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Breathing effect for the avatar prestige ring
    Animated.loop(
      Animated.sequence([
        Animated.timing(ringScale, {
          toValue: 1.08,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(ringScale, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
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
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <LinearGradient
              colors={["rgba(255,255,255,0.08)", "rgba(255,255,255,0.02)"]}
              style={styles.settingsBtn}
            >
              <Ionicons name="settings-outline" size={20} color="#8A99B8" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* HERO SECTION: AVATAR & INFO */}
        <View style={styles.heroSection}>
          <View style={styles.avatarContainer}>
            {/* Glowing Aura Ring */}
            <Animated.View
              style={[styles.avatarGlow, { transform: [{ scale: ringScale }] }]}
            />
            <LinearGradient
              colors={["#00E5FF", "#0055FF"]}
              style={styles.avatarRingBorder}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.avatarInner}>
                <MaterialCommunityIcons
                  name="weight-lifter"
                  size={48}
                  color="#00E5FF"
                />
              </View>
            </LinearGradient>

            {/* Prestige Badge */}
            <LinearGradient
              colors={["#161E33", "#0F1524"]}
              style={styles.prestigeBadge}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <MaterialCommunityIcons
                name="crown"
                size={12}
                color="#FFD700"
                style={{ marginRight: 4 }}
              />
              <Text style={styles.prestigeText}>ELITE</Text>
            </LinearGradient>
          </View>

          <Text style={styles.userName}>Champion</Text>
          <Text style={styles.userEmail}>navalkarsarthak22@gmail.com</Text>
          <Text style={styles.userJoined}>Member since 2024</Text>
        </View>

        {/* CREATIVE ADDITION: ACHIEVEMENTS / TROPHY CABINET */}
        <View style={styles.achievementsSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>TROPHY CABINET</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.badgesScrollBtn}
          >
            {ACHIEVEMENTS.map((badge) => (
              <View key={badge.id} style={styles.badgeWrapper}>
                <LinearGradient
                  colors={badge.colors}
                  style={styles.badgeIconBg}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Ionicons
                    name={badge.icon as any}
                    size={24}
                    color="#FFFFFF"
                  />
                </LinearGradient>
                <Text style={styles.badgeTitle}>{badge.title}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* MENUS */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>PLAN</Text>
          <MenuButton
            icon="edit"
            label="Edit Workout Plan"
            iconWrapperColors={[
              "rgba(0, 229, 255, 0.2)",
              "rgba(0, 153, 255, 0.05)",
            ]}
            iconColor="#00E5FF"
            isFirst
            isLast
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>ACCOUNT</Text>
          <MenuButton
            icon="user"
            label="Edit Profile"
            iconWrapperColors={[
              "rgba(191, 90, 242, 0.2)",
              "rgba(94, 92, 230, 0.05)",
            ]}
            iconColor="#BF5AF2"
            isFirst
          />
          <MenuButton
            icon="shield"
            label="Privacy & Security"
            iconWrapperColors={[
              "rgba(255, 159, 10, 0.2)",
              "rgba(255, 69, 58, 0.05)",
            ]}
            iconColor="#FF9F0A"
          />
          <MenuButton
            icon="bell"
            label="Notifications"
            iconWrapperColors={[
              "rgba(48, 209, 88, 0.2)",
              "rgba(25, 137, 52, 0.05)",
            ]}
            iconColor="#30D158"
            isLast
          />
        </View>

        {/* SIGN OUT */}
        <TouchableOpacity activeOpacity={0.8} style={styles.signOutWrapper}>
          <LinearGradient
            colors={["rgba(255, 69, 58, 0.08)", "rgba(255, 69, 58, 0.01)"]}
            style={styles.signOutBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Feather
              name="log-out"
              size={18}
              color="#FF453A"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.signOutText}>Sign Out</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* APP VERSION */}
        <Text style={styles.versionText}>FITNOVA SYSTEM v1.0.0</Text>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>
    </LinearGradient>
  );
}

// ----------------------------------------------------
// Reusable Menu Button Component
// ----------------------------------------------------
const MenuButton = ({
  icon,
  label,
  iconWrapperColors,
  iconColor,
  isFirst,
  isLast,
}: any) => (
  <TouchableOpacity activeOpacity={0.7} style={styles.menuItemWrapper}>
    <LinearGradient
      colors={["rgba(255,255,255,0.03)", "rgba(255,255,255,0.01)"]}
      style={[
        styles.menuItem,
        isFirst && styles.menuItemFirst,
        isLast && styles.menuItemLast,
      ]}
    >
      <View style={styles.menuItemLeft}>
        <LinearGradient
          colors={iconWrapperColors}
          style={styles.menuIconBox}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Feather name={icon} size={16} color={iconColor} />
        </LinearGradient>
        <Text style={styles.menuItemLabel}>{label}</Text>
      </View>
      <Feather name="chevron-right" size={20} color="#4A5B7D" />
    </LinearGradient>
  </TouchableOpacity>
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
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    letterSpacing: -0.5,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  heroSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  avatarContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    width: 140,
    height: 140,
  },
  avatarGlow: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(0, 229, 255, 0.15)",
    filter: Platform.OS === "ios" ? "blur(20px)" : undefined,
  },
  avatarRingBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 3,
    shadowColor: "#00E5FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  avatarInner: {
    flex: 1,
    backgroundColor: "#0F1626",
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#05070D",
  },
  prestigeBadge: {
    position: "absolute",
    bottom: -8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 215, 0, 0.5)",
    shadowColor: "#FFD700",
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  prestigeText: {
    color: "#FFD700",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  userName: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  userEmail: {
    color: "#8A99B8",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
  },
  userJoined: {
    color: "#4A5B7D",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    color: "#4A5B7D",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 12,
    marginLeft: 4,
  },
  seeAllText: {
    color: "#00E5FF",
    fontSize: 12,
    fontWeight: "700",
  },
  achievementsSection: {
    marginBottom: 40,
  },
  badgesScrollBtn: {
    paddingBottom: 20,
  },
  badgeWrapper: {
    alignItems: "center",
    marginRight: 20,
    width: 72,
  },
  badgeIconBg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  badgeTitle: {
    color: "#8A99B8",
    fontSize: 10,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 14,
  },
  menuSection: {
    marginBottom: 32,
  },
  menuItemWrapper: {
    marginBottom: 2,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "rgba(255, 255, 255, 0.02)",
  },
  menuItemFirst: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  menuItemLast: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  menuItemLabel: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  signOutWrapper: {
    marginTop: 10,
    marginBottom: 24,
  },
  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 69, 58, 0.3)",
  },
  signOutText: {
    color: "#FF453A",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  versionText: {
    textAlign: "center",
    color: "#4A5B7D",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
});
