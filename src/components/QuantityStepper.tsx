import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing, typography } from "@/theme";

interface QuantityStepperProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
}

export function QuantityStepper({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
}: QuantityStepperProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        accessibilityLabel="Decrease quantity"
        accessibilityRole="button"
        disabled={quantity <= min}
        onPress={onDecrease}
        style={[styles.button, quantity <= min && styles.buttonDisabled]}
      >
        <Text style={styles.buttonText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.quantity}>{quantity}</Text>
      <TouchableOpacity
        accessibilityLabel="Increase quantity"
        accessibilityRole="button"
        onPress={onIncrease}
        style={styles.button}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xs,
  },
  button: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: { opacity: 0.35 },
  buttonText: { fontSize: 18, fontWeight: "700", color: colors.primary },
  quantity: {
    ...typography.bodyBold,
    minWidth: 24,
    textAlign: "center",
    color: colors.textPrimary,
  },
});
