import { Redirect } from "expo-router";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useUser } from "@/context/UserContext";
import { View, ActivityIndicator } from "react-native";
import { Colors } from "@/constants/colors";

export default function IndexPage() {
  const { user, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading } = useUser();

  if (authLoading || (user && profileLoading)) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator color={Colors.accent} size="large" />
      </View>
    );
  }

  if (!user) return <Redirect href="/(auth)/welcome" />;
  if (false) return <Redirect href="/(onboarding)/step1" />;
  return <Redirect href="/(tabs)" />;
}
