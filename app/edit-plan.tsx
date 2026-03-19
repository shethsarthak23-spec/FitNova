import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  TextInput,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Colors } from "@/constants/colors";
import { useUser } from "@/context/UserContext";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { WorkoutDay, Exercise, WorkoutPlan } from "@/lib/types";
import { generateWorkoutPlan } from "@/lib/workoutGenerator";

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

export default function EditPlanScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const { user } = useAuth();
  const { workoutPlan, profile, updateWorkoutPlan } = useUser();

  const [days, setDays] = useState<WorkoutDay[]>([]);
  const [expandedDay, setExpandedDay] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (workoutPlan?.days) {
      setDays(workoutPlan.days.map((d) => ({
        ...d,
        exercises: d.exercises.map((e) => ({ ...e })),
      })));
    }
  }, [workoutPlan]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const updatedPlan: WorkoutPlan = {
        id: workoutPlan?.id || generateId(),
        userId: user.uid,
        days,
        updatedAt: Date.now(),
      };
      await updateWorkoutPlan(updatedPlan);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleRegenerate = () => {
    if (!profile) return;
    const newDays = generateWorkoutPlan(
      profile.workoutDaysPerWeek,
      profile.fitnessGoal,
      profile.experienceLevel,
      profile.workoutLocation
    );
    setDays(newDays);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const updateDayName = (dayId: string, name: string) => {
    setDays((prev) => prev.map((d) => (d.id === dayId ? { ...d, name } : d)));
  };

  const updateExerciseName = (dayId: string, exId: string, name: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? { ...d, exercises: d.exercises.map((e) => (e.id === exId ? { ...e, name } : e)) }
          : d
      )
    );
  };

  const updateExerciseSets = (dayId: string, exId: string, sets: string) => {
    const n = parseInt(sets);
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? {
              ...d,
              exercises: d.exercises.map((e) =>
                e.id === exId ? { ...e, sets: isNaN(n) ? e.sets : Math.max(1, n) } : e
              ),
            }
          : d
      )
    );
  };

  const updateExerciseReps = (dayId: string, exId: string, reps: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? { ...d, exercises: d.exercises.map((e) => (e.id === exId ? { ...e, reps } : e)) }
          : d
      )
    );
  };

  const removeExercise = (dayId: string, exId: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? { ...d, exercises: d.exercises.filter((e) => e.id !== exId) }
          : d
      )
    );
  };

  const addExercise = (dayId: string) => {
    const newEx: Exercise = {
      id: generateId(),
      name: "New Exercise",
      sets: 3,
      reps: "10-12",
      completed: false,
    };
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId ? { ...d, exercises: [...d.exercises, newEx] } : d
      )
    );
  };

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.closeBtn} onPress={() => router.back()}>
          <Ionicons name="close" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Plan</Text>
        <Pressable onPress={handleRegenerate} style={styles.regenBtn}>
          <Ionicons name="refresh-outline" size={18} color={Colors.accentSecondary} />
          <Text style={styles.regenText}>Regenerate</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 100 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {days.map((day, dayIdx) => (
          <Card key={day.id} style={styles.dayCard}>
            <Pressable
              style={styles.dayHeader}
              onPress={() => setExpandedDay(expandedDay === day.id ? null : day.id)}
            >
              <View style={styles.dayNum}>
                <Text style={styles.dayNumText}>D{dayIdx + 1}</Text>
              </View>
              <TextInput
                style={styles.dayNameInput}
                value={day.name}
                onChangeText={(t) => updateDayName(day.id, t)}
                placeholder="Day name"
                placeholderTextColor={Colors.textMuted}
                selectionColor={Colors.accent}
                onPressIn={(e) => e.stopPropagation?.()}
              />
              <View style={styles.dayMeta}>
                <Text style={styles.dayMetaText}>{day.exercises.length} ex</Text>
                <Ionicons
                  name={expandedDay === day.id ? "chevron-up" : "chevron-down"}
                  size={18}
                  color={Colors.textMuted}
                />
              </View>
            </Pressable>

            {expandedDay === day.id ? (
              <View style={styles.exerciseList}>
                {day.exercises.map((ex, exIdx) => (
                  <View key={ex.id} style={styles.exerciseItem}>
                    <View style={styles.exNum}>
                      <Text style={styles.exNumText}>{exIdx + 1}</Text>
                    </View>
                    <View style={styles.exFields}>
                      <TextInput
                        style={styles.exNameInput}
                        value={ex.name}
                        onChangeText={(t) => updateExerciseName(day.id, ex.id, t)}
                        placeholder="Exercise name"
                        placeholderTextColor={Colors.textMuted}
                        selectionColor={Colors.accent}
                      />
                      <View style={styles.exMetaRow}>
                        <View style={styles.exMetaField}>
                          <Text style={styles.exMetaLabel}>Sets</Text>
                          <TextInput
                            style={styles.exMetaInput}
                            value={ex.sets.toString()}
                            onChangeText={(t) => updateExerciseSets(day.id, ex.id, t)}
                            keyboardType="numeric"
                            maxLength={2}
                            selectionColor={Colors.accent}
                          />
                        </View>
                        <View style={styles.exMetaField}>
                          <Text style={styles.exMetaLabel}>Reps</Text>
                          <TextInput
                            style={styles.exMetaInput}
                            value={ex.reps}
                            onChangeText={(t) => updateExerciseReps(day.id, ex.id, t)}
                            placeholder="10-12"
                            placeholderTextColor={Colors.textMuted}
                            maxLength={10}
                            selectionColor={Colors.accent}
                          />
                        </View>
                      </View>
                    </View>
                    <Pressable
                      style={styles.removeBtn}
                      onPress={() => removeExercise(day.id, ex.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color={Colors.danger} />
                    </Pressable>
                  </View>
                ))}

                <Pressable
                  style={styles.addExBtn}
                  onPress={() => addExercise(day.id)}
                >
                  <Ionicons name="add-circle-outline" size={18} color={Colors.accent} />
                  <Text style={styles.addExText}>Add Exercise</Text>
                </Pressable>
              </View>
            ) : null}
          </Card>
        ))}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: bottomPad + 8 }]}>
        <Button
          title="Save Plan"
          onPress={handleSave}
          loading={saving}
          fullWidth
          style={{ paddingVertical: 18 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surfaceCard,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: "800",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
  },
  regenBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(123,97,255,0.1)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.accentSecondary + "40",
  },
  regenText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.accentSecondary,
    fontFamily: "Inter_600SemiBold",
  },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 4 },
  dayCard: { marginBottom: 12, padding: 0, overflow: "hidden" },
  dayHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
  },
  dayNum: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(0,229,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  dayNumText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.accent,
    fontFamily: "Inter_700Bold",
  },
  dayNameInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
    padding: 0,
  },
  dayMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  dayMetaText: {
    fontSize: 12,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  exerciseList: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: 14,
    paddingBottom: 14,
    gap: 12,
    paddingTop: 12,
  },
  exerciseItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exNum: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: "rgba(0,229,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  exNumText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.accent,
    fontFamily: "Inter_700Bold",
  },
  exFields: { flex: 1, gap: 8 },
  exNameInput: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
    padding: 0,
  },
  exMetaRow: { flexDirection: "row", gap: 12 },
  exMetaField: { flexDirection: "row", alignItems: "center", gap: 6 },
  exMetaLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  exMetaInput: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.accent,
    fontFamily: "Inter_600SemiBold",
    backgroundColor: Colors.surfaceCard,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 44,
    textAlign: "center",
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addExBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.accent + "30",
    borderStyle: "dashed",
    justifyContent: "center",
  },
  addExText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.accent,
    fontFamily: "Inter_600SemiBold",
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
});
