import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing, typography } from "@/theme";
import { CartLine } from "@/types";
import { formatCurrency } from "@/utils/support";
import { QuantityStepper } from "./QuantityStepper";

interface CartItemRowProps {
  line: CartLine;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItemRow({ line, onIncrease, onDecrease, onRemove }: CartItemRowProps) {
  const { product, quantity } = line;

  return (
    <View style={styles.row}>
      <View style={styles.thumb}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>

        <View style={styles.footer}>
          <QuantityStepper quantity={quantity} onIncrease={onIncrease} onDecrease={onDecrease} />
          <TouchableOpacity accessibilityRole="button" onPress={onRemove}>
            <Text style={styles.remove}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.lineTotal}>{formatCurrency(product.price * quantity)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  emoji: { fontSize: 26 },
  info: { flex: 1 },
  name: { ...typography.bodyBold, color: colors.textPrimary },
  price: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  remove: { ...typography.caption, color: colors.danger },
  lineTotal: {
    ...typography.bodyBold,
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
});
