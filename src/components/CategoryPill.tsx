import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors, radius, spacing, typography } from "@/theme";
import { Category } from "@/types";

interface CategoryPillProps {
  category: Category;
  active?: boolean;
  onPress?: () => void;
}

export function CategoryPill({ category, active, onPress }: CategoryPillProps) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.pill, active && styles.pillActive]}
    >
      <Text style={styles.emoji}>{category.emoji}</Text>
      <Text style={[styles.label, active && styles.labelActive]}>{category.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    marginRight: spacing.sm,
  },
  pillActive: { backgroundColor: colors.primary },
  emoji: { fontSize: 16 },
  label: { ...typography.bodyBold, fontSize: 13, color: colors.textSecondary },
  labelActive: { color: colors.textOnPrimary },
});
