import React, { useState, useEffect, useCallback } from "react";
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
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
import { Colors } from "@/constants/colors";
import { useUser } from "@/context/UserContext";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Exercise, WorkoutLog } from "@/lib/types";
import {
  getWorkoutLogByDate,
  saveWorkoutLog,
  updateWorkoutLog,
} from "@/lib/firestoreService";
import { getWorkoutDayForDate } from "@/lib/workoutGenerator";
import { formatDisplayDate, isToday, isFuture } from "@/lib/dateUtils";

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

function ExerciseRow({
  exercise,
  index,
  onToggle,
  onUpdateWeight,
  editable,
}: {
  exercise: Exercise;
  index: number;
  onToggle: (id: string) => void;
  onUpdateWeight: (id: string, weight: string) => void;
  editable: boolean;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleToggle = () => {
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle(exercise.id);
  };

  return (
    <Animated.View style={animStyle}>
      <Card
        style={[
          styles.exerciseCard,
          exercise.completed && styles.exerciseCardDone,
        ]}
      >
        <View style={styles.exerciseRow}>
          <Pressable
            style={[
              styles.checkbox,
              exercise.completed && styles.checkboxDone,
            ]}
            onPress={editable ? handleToggle : undefined}
          >
            {exercise.completed ? (
              <Ionicons name="checkmark" size={16} color={Colors.background} />
            ) : null}
          </Pressable>

          <View style={styles.exerciseInfo}>
            <Text
              style={[
                styles.exerciseName,
                exercise.completed && styles.exerciseNameDone,
              ]}
            >
              {exercise.name}
            </Text>
            <Text style={styles.exerciseMeta}>
              {exercise.sets} sets × {exercise.reps}
            </Text>
          </View>

          {editable ? (
            <View style={styles.weightInput}>
              <TextInput
                style={styles.weightField}
                value={exercise.weight?.toString() || ""}
                onChangeText={(t) => onUpdateWeight(exercise.id, t)}
                placeholder="kg"
                placeholderTextColor={Colors.textMuted}
                keyboardType="numeric"
                maxLength={5}
                selectionColor={Colors.accent}
              />
            </View>
          ) : exercise.weight ? (
            <View style={styles.weightBadge}>
              <Text style={styles.weightBadgeText}>{exercise.weight}kg</Text>
            </View>
          ) : null}
        </View>
      </Card>
    </Animated.View>
  );
}

export default function WorkoutDetailScreen() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const { user } = useAuth();
  const { workoutPlan } = useUser();

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [existingLog, setExistingLog] = useState<WorkoutLog | null>(null);
  const [saving, setSaving] = useState(false);
  const [startTime] = useState(Date.now());

  const dateObj = new Date(date + "T00:00:00");
  const dayWorkout = workoutPlan ? getWorkoutDayForDate(workoutPlan.days, dateObj) : null;
  const isPast = !isToday(date) && !isFuture(date);
  const isFutureDate = isFuture(date);
  const editable = !isFutureDate && !existingLog;

  useEffect(() => {
    loadLog();
  }, [date, user]);

  const loadLog = async () => {
    if (!user || !date) return;
    const log = await getWorkoutLogByDate(user.uid, date);
    if (log) {
      setExistingLog(log);
      setExercises(log.exercises);
    } else if (dayWorkout) {
      setExercises(dayWorkout.exercises.map((e) => ({ ...e, completed: false })));
    }
  };

  const toggleExercise = (id: string) => {
    setExercises((prev) =>
      prev.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e))
    );
  };

  const updateWeight = (id: string, weight: string) => {
    const w = parseFloat(weight);
    setExercises((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, weight: isNaN(w) ? undefined : w } : e
      )
    );
  };

  const completedCount = exercises.filter((e) => e.completed).length;
  const allDone = completedCount === exercises.length && exercises.length > 0;

  const handleSave = async () => {
    if (!user || !dayWorkout) return;
    setSaving(true);
    try {
      const duration = Math.round((Date.now() - startTime) / 60000);
      const log: WorkoutLog = {
        id: existingLog?.id || generateId(),
        userId: user.uid,
        date,
        dayId: dayWorkout.id,
        dayName: dayWorkout.name,
        exercises,
        completedAt: Date.now(),
        durationMinutes: duration,
      };
      await saveWorkoutLog(log);
      setExistingLog(log);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (!dayWorkout) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: topPad }]}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.text} />
        </Pressable>
        <Ionicons name="moon-outline" size={64} color={Colors.textMuted} />
        <Text style={styles.restTitle}>Rest Day</Text>
        <Text style={styles.restSub}>No workout scheduled for this day</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.text} />
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={styles.dayName}>{dayWorkout.name}</Text>
          <Text style={styles.dateText}>
            {isToday(date) ? "Today" : formatDisplayDate(date)}
          </Text>
        </View>
        {existingLog ? (
          <View style={styles.completedBadge}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.accentGreen} />
          </View>
        ) : null}
      </View>

      {/* Progress bar */}
      {editable && exercises.length > 0 ? (
        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${(completedCount / exercises.length) * 100}%` as any },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {completedCount}/{exercises.length}
          </Text>
        </View>
      ) : null}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: bottomPad + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.muscleRow}>
          {dayWorkout.muscleGroups.map((m) => (
            <View key={m} style={styles.muscleBadge}>
              <Text style={styles.muscleBadgeText}>{m}</Text>
            </View>
          ))}
        </View>

        {editable ? (
          <Text style={styles.hint}>
            Tap the circle to mark each exercise complete. Add weight (optional).
          </Text>
        ) : null}

        {exercises.map((ex, i) => (
          <ExerciseRow
            key={ex.id}
            exercise={ex}
            index={i}
            onToggle={toggleExercise}
            onUpdateWeight={updateWeight}
            editable={editable}
          />
        ))}
      </ScrollView>

      {editable ? (
        <View style={[styles.footer, { paddingBottom: bottomPad + 8 }]}>
          <Button
            title={allDone ? "Complete Workout" : `Save Progress (${completedCount}/${exercises.length})`}
            onPress={handleSave}
            loading={saving}
            fullWidth
            style={[styles.saveBtn, allDone && styles.saveBtnAll]}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { alignItems: "center", justifyContent: "center", gap: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surfaceCard,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  headerInfo: { flex: 1 },
  dayName: {
    fontSize: 20,
    fontWeight: "800",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
  },
  dateText: {
    fontSize: 13,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
  },
  completedBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(0,214,143,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.accent,
    fontFamily: "Inter_600SemiBold",
  },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 8 },
  muscleRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  muscleBadge: {
    backgroundColor: "rgba(0,229,255,0.08)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Colors.accent + "25",
  },
  muscleBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.accent,
    fontFamily: "Inter_600SemiBold",
    textTransform: "capitalize",
  },
  hint: {
    fontSize: 13,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
    marginBottom: 16,
    lineHeight: 19,
  },
  exerciseCard: { marginBottom: 8, padding: 14 },
  exerciseCardDone: {
    borderColor: Colors.accentGreen + "40",
    backgroundColor: "rgba(0,214,143,0.04)",
  },
  exerciseRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    borderColor: Colors.accentGreen,
    backgroundColor: Colors.accentGreen,
  },
  exerciseInfo: { flex: 1 },
  exerciseName: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  exerciseNameDone: { color: Colors.textMuted },
  exerciseMeta: {
    fontSize: 12,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  weightInput: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    width: 60,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  weightField: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.accent,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
    width: "100%",
    height: "100%",
  },
  weightBadge: {
    backgroundColor: "rgba(0,229,255,0.08)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  weightBadgeText: {
    fontSize: 12,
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
  saveBtn: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.accent + "40",
  },
  saveBtnAll: {
    backgroundColor: Colors.accentGreen,
    borderColor: Colors.accentGreen,
  },
  restTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.textSecondary,
    fontFamily: "Inter_700Bold",
  },
  restSub: {
    fontSize: 14,
    color: Colors.textMuted,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
});
