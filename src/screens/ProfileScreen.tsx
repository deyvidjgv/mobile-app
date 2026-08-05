import React from "react";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing, typography } from "@/theme";
import { addresses, paymentMethods } from "@/data/menu";

const MENU_ITEMS = [
  { icon: "📦", label: "Historial de pedidos" },
  { icon: "📍", label: "Mis direcciones" },
  { icon: "💳", label: "Métodos de pago" },
  { icon: "🎁", label: "Promociones" },
  { icon: "⚙️", label: "Configuración" },
  { icon: "❓", label: "Ayuda y soporte" },
];

export function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🙂</Text>
        </View>
        <View>
          <Text style={styles.name}>Alex Rivera</Text>
          <Text style={styles.email}>alex.rivera@email.com</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <Stat label="Pedidos" value="24" />
        <Stat label="Direcciones" value={String(addresses.length)} />
        <Stat label="Tarjetas" value={String(paymentMethods.length - 1)} />
      </View>

      <View style={styles.menu}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuRow}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  header: { flexDirection: "row", alignItems: "center", marginBottom: spacing.xl },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  avatarText: { fontSize: 30 },
  name: { ...typography.h2, color: colors.textPrimary },
  email: { ...typography.body, color: colors.textSecondary, marginTop: 2 },
  statsRow: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  stat: { flex: 1, alignItems: "center" },
  statValue: { ...typography.h2, color: colors.primary },
  statLabel: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  menu: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: "hidden" },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  menuIcon: { fontSize: 20, marginRight: spacing.md },
  menuLabel: { ...typography.bodyLg, color: colors.textPrimary, flex: 1 },
  chevron: { fontSize: 20, color: colors.textMuted },
  logout: { alignItems: "center", marginTop: spacing.xl, paddingVertical: spacing.md },
  logoutText: { ...typography.bodyBold, color: colors.danger },
});
