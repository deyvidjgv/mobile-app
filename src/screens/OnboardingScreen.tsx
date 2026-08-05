import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, spacing, typography } from "@/theme";
import { Button } from "@/components/Button";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding">;

export function OnboardingScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.emoji}>🍔🍕🌮</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Comida Rápida</Text>
        <Text style={styles.subtitle}>
          Tu comida favorita, entregada rápido y caliente. Explora burgers, pizza,
          tacos y mucho más.
        </Text>

        <Button
          label="Empezar a pedir"
          onPress={() => navigation.replace("MainTabs", { screen: "Home" })}
          style={styles.cta}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 72, letterSpacing: 8 },
  content: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  title: { ...typography.display, color: colors.textPrimary },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  cta: { marginTop: spacing.sm },
});
