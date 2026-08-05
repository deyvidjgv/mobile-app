import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, shadow, spacing, typography } from "@/theme";
import { Product } from "@/types";
import { formatCurrency } from "@/utils/support";

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
  onQuickAdd?: () => void;
}

export function ProductCard({ product, onPress, onQuickAdd }: ProductCardProps) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.thumb}>
        <Text style={styles.emoji}>{product.emoji}</Text>
        {product.tags?.[0] ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{product.tags[0]}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.rating}>⭐ {product.rating.toFixed(1)}</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.time}>{product.prepTimeMinutes} min</Text>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          <TouchableOpacity
            accessibilityLabel={`Add ${product.name} to cart`}
            accessibilityRole="button"
            activeOpacity={0.8}
            onPress={onQuickAdd}
            style={styles.addButton}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 168,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginRight: spacing.md,
    overflow: "hidden",
    ...shadow.card,
  },
  thumb: {
    height: 96,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 40 },
  tag: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  tagText: { ...typography.caption, fontSize: 10, color: colors.textPrimary },
  info: { padding: spacing.md },
  name: { ...typography.bodyBold, color: colors.textPrimary },
  description: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    height: 32,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xs,
    gap: 4,
  },
  rating: { ...typography.caption, color: colors.textSecondary },
  dot: { color: colors.textMuted },
  time: { ...typography.caption, color: colors.textSecondary },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  price: { ...typography.bodyBold, color: colors.primary, fontSize: 15 },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: colors.textOnPrimary,
    fontSize: 18,
    fontWeight: "700",
    marginTop: -2,
  },
});
