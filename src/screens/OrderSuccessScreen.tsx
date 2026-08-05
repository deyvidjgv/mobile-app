import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, spacing, typography } from "@/theme";
import { Button } from "@/components/Button";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "OrderSuccess">;

export function OrderSuccessScreen({ navigation, route }: Props) {
  const { orderId } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>¡Pedido confirmado!</Text>
        <Text style={styles.subtitle}>
          Tu pedido <Text style={styles.orderId}>#{orderId}</Text> fue recibido y ya se está
          preparando.
        </Text>

        <Button
          label="Seguir mi pedido"
          onPress={() => navigation.replace("OrderTracking", { orderId })}
          style={styles.primaryButton}
        />
        <Button
          label="Volver al inicio"
          onPress={() => navigation.navigate("MainTabs", { screen: "Home" })}
          variant="ghost"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xxl,
  },
  emoji: { fontSize: 72, marginBottom: spacing.lg },
  title: { ...typography.h1, color: colors.textPrimary, textAlign: "center" },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.sm,
    marginBottom: spacing.xxl,
  },
  orderId: { color: colors.primary, fontWeight: "700" },
  primaryButton: { marginBottom: spacing.sm },
});
