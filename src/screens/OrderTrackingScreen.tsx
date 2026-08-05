import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, radius, spacing, typography } from "@/theme";
import { Button } from "@/components/Button";
import { OrderStatus } from "@/types";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "OrderTracking">;

const STEPS: { id: OrderStatus; label: string; emoji: string }[] = [
  { id: "confirmed", label: "Pedido confirmado", emoji: "✅" },
  { id: "preparing", label: "Preparando tu comida", emoji: "👨‍🍳" },
  { id: "on_the_way", label: "En camino", emoji: "🛵" },
  { id: "delivered", label: "Entregado", emoji: "🏠" },
];

export function OrderTrackingScreen({ navigation, route }: Props) {
  const { orderId } = route.params;
  const [stepIndex, setStepIndex] = useState(1);

  useEffect(() => {
    if (stepIndex >= STEPS.length - 1) return;
    const timer = setTimeout(() => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1)), 3500);
    return () => clearTimeout(timer);
  }, [stepIndex]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Pedido #{orderId}</Text>
        <Text style={styles.subtitle}>Tiempo estimado: 25-35 min</Text>
      </View>

      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapEmoji}>🗺️🛵</Text>
      </View>

      <View style={styles.timeline}>
        {STEPS.map((step, index) => {
          const isDone = index <= stepIndex;
          return (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepIndicatorColumn}>
                <View style={[styles.stepDot, isDone && styles.stepDotActive]}>
                  <Text style={styles.stepEmoji}>{step.emoji}</Text>
                </View>
                {index < STEPS.length - 1 ? (
                  <View style={[styles.stepLine, isDone && styles.stepLineActive]} />
                ) : null}
              </View>
              <Text style={[styles.stepLabel, isDone && styles.stepLabelActive]}>
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Button
          label="Volver al inicio"
          onPress={() => navigation.navigate("MainTabs", { screen: "Home" })}
          variant="outline"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary, marginTop: 2 },
  mapPlaceholder: {
    height: 160,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  mapEmoji: { fontSize: 40 },
  timeline: { paddingHorizontal: spacing.lg, flex: 1 },
  stepRow: { flexDirection: "row" },
  stepIndicatorColumn: { alignItems: "center", marginRight: spacing.md },
  stepDot: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotActive: { backgroundColor: colors.primaryLight },
  stepEmoji: { fontSize: 18 },
  stepLine: { width: 2, flex: 1, minHeight: 24, backgroundColor: colors.divider },
  stepLineActive: { backgroundColor: colors.primary },
  stepLabel: {
    ...typography.bodyLg,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  stepLabelActive: { color: colors.textPrimary, fontWeight: "700" },
  footer: { padding: spacing.lg },
});
