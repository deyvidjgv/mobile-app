import React from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, spacing, typography } from "@/theme";
import { useCart } from "@/context/CartContext";
import { CartItemRow } from "@/components/CartItemRow";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/Button";
import { formatCurrency } from "@/utils/support";
import { MainTabParamList, RootStackParamList } from "@/navigation/types";

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "Cart">,
  NativeStackScreenProps<RootStackParamList>
>;

export function CartScreen({ navigation }: Props) {
  const { lines, updateQuantity, removeFromCart, totals } = useCart();

  if (lines.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.title}>Tu carrito</Text>
        <EmptyState
          actionLabel="Ver menú"
          emoji="🛒"
          onAction={() => navigation.navigate("Menu")}
          subtitle="Agrega tus platillos favoritos para empezar tu pedido."
          title="Tu carrito está vacío"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Tu carrito</Text>

      <FlatList
        contentContainerStyle={styles.list}
        data={lines}
        keyExtractor={(line) => line.product.id}
        renderItem={({ item }) => (
          <CartItemRow
            line={item}
            onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
            onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
            onRemove={() => removeFromCart(item.product.id)}
          />
        )}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.summary}>
        <SummaryRow label="Subtotal" value={totals.subtotal} />
        <SummaryRow label="Envío" value={totals.deliveryFee} />
        <SummaryRow label="Servicio" value={totals.serviceFee} />
        <SummaryRow label="Impuestos" value={totals.tax} />
        <View style={styles.divider} />
        <SummaryRow bold label="Total" value={totals.total} />

        <Button
          label="Ir a pagar"
          onPress={() => navigation.navigate("Checkout")}
          style={styles.checkoutButton}
        />
      </View>
    </SafeAreaView>
  );
}

function SummaryRow({ label, value, bold }: { label: string; value: number; bold?: boolean }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, bold && styles.summaryLabelBold]}>{label}</Text>
      <Text style={[styles.summaryValue, bold && styles.summaryValueBold]}>
        {formatCurrency(value)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  list: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  summary: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.surface,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.xs,
  },
  summaryLabel: { ...typography.body, color: colors.textSecondary },
  summaryLabelBold: { ...typography.bodyBold, color: colors.textPrimary, fontSize: 16 },
  summaryValue: { ...typography.body, color: colors.textPrimary },
  summaryValueBold: { ...typography.bodyBold, color: colors.primary, fontSize: 16 },
  divider: { height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm },
  checkoutButton: { marginTop: spacing.md },
});
