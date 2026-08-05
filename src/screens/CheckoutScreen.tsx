import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, radius, spacing, typography } from "@/theme";
import { addresses, paymentMethods } from "@/data/menu";
import { formatCurrency } from "@/utils/support";
import { Button } from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Checkout">;

export function CheckoutScreen({ navigation }: Props) {
  const { lines, totals, clearCart } = useCart();
  const [addressId, setAddressId] = useState(
    addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id
  );
  const [paymentId, setPaymentId] = useState(paymentMethods[0]?.id);
  const [placing, setPlacing] = useState(false);

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      const orderId = `CR-${Math.floor(1000 + Math.random() * 9000)}`;
      setPlacing(false);
      clearCart();
      navigation.replace("OrderSuccess", { orderId });
    }, 900);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          accessibilityLabel="Volver"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Confirmar pedido</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Dirección de entrega</Text>
        {addresses.map((address) => {
          const selected = address.id === addressId;
          return (
            <TouchableOpacity
              key={address.id}
              onPress={() => setAddressId(address.id)}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
            >
              <View style={styles.optionInfo}>
                <Text style={styles.optionLabel}>{address.label}</Text>
                <Text style={styles.optionDetail}>
                  {address.line1}
                  {address.line2 ? `, ${address.line2}` : ""}
                </Text>
              </View>
              <View style={[styles.radio, selected && styles.radioSelected]} />
            </TouchableOpacity>
          );
        })}

        <Text style={styles.sectionTitle}>Método de pago</Text>
        {paymentMethods.map((method) => {
          const selected = method.id === paymentId;
          return (
            <TouchableOpacity
              key={method.id}
              onPress={() => setPaymentId(method.id)}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
            >
              <View style={styles.optionInfo}>
                <Text style={styles.optionLabel}>{method.label}</Text>
              </View>
              <View style={[styles.radio, selected && styles.radioSelected]} />
            </TouchableOpacity>
          );
        })}

        <Text style={styles.sectionTitle}>Resumen ({lines.length} platillos)</Text>
        <View style={styles.summaryCard}>
          <SummaryRow label="Subtotal" value={totals.subtotal} />
          <SummaryRow label="Envío" value={totals.deliveryFee} />
          <SummaryRow label="Servicio" value={totals.serviceFee} />
          <SummaryRow label="Impuestos" value={totals.tax} />
          <View style={styles.divider} />
          <SummaryRow bold label="Total a pagar" value={totals.total} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          disabled={lines.length === 0}
          label={`Confirmar pedido · ${formatCurrency(totals.total)}`}
          loading={placing}
          onPress={handlePlaceOrder}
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
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: { fontSize: 26, color: colors.textPrimary, marginTop: -2 },
  title: { ...typography.h2, color: colors.textPrimary },
  scrollContent: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  optionCardSelected: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  optionInfo: { flex: 1 },
  optionLabel: { ...typography.bodyBold, color: colors.textPrimary },
  optionDetail: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  radio: {
    width: 20,
    height: 20,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.border,
  },
  radioSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.xs },
  summaryLabel: { ...typography.body, color: colors.textSecondary },
  summaryLabelBold: { ...typography.bodyBold, color: colors.textPrimary, fontSize: 16 },
  summaryValue: { ...typography.body, color: colors.textPrimary },
  summaryValueBold: { ...typography.bodyBold, color: colors.primary, fontSize: 16 },
  divider: { height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
});
