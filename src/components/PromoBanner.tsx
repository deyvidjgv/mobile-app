import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "@/theme";

interface PromoBannerProps {
  title: string;
  subtitle: string;
  emoji?: string;
}

export function PromoBanner({ title, subtitle, emoji = "🎉" }: PromoBannerProps) {
  return (
    <View style={styles.banner}>
      <View style={styles.textBlock}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <Text style={styles.emoji}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  textBlock: { flex: 1, paddingRight: spacing.md },
  title: { ...typography.h3, color: colors.textOnPrimary },
  subtitle: {
    ...typography.body,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginTop: 4,
  },
  emoji: { fontSize: 40 },
});
