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
import { products } from "@/data/menu";
import { formatCurrency } from "@/utils/support";
import { QuantityStepper } from "@/components/QuantityStepper";
import { Button } from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "ProductDetail">;

export function ProductDetailScreen({ navigation, route }: Props) {
  const { productId } = route.params;
  const product = products.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.notFound}>Platillo no encontrado.</Text>
      </SafeAreaView>
    );
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            accessibilityLabel="Volver"
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>{product.emoji}</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaItem}>⭐ {product.rating.toFixed(1)}</Text>
            <Text style={styles.metaItem}>⏱ {product.prepTimeMinutes} min</Text>
            <Text style={styles.metaItem}>🔥 {product.calories} cal</Text>
          </View>

          {product.tags && product.tags.length > 0 ? (
            <View style={styles.badgeRow}>
              {product.tags.map((tag) => (
                <View key={tag} style={styles.badge}>
                  <Text style={styles.badgeText}>{tag}</Text>
                </View>
              ))}
              {product.spicy ? (
                <View style={[styles.badge, styles.badgeSpicy]}>
                  <Text style={styles.badgeText}>🌶 Picante</Text>
                </View>
              ) : null}
              {product.vegetarian ? (
                <View style={[styles.badge, styles.badgeVeg]}>
                  <Text style={styles.badgeText}>🌱 Vegetariano</Text>
                </View>
              ) : null}
            </View>
          ) : null}

          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.quantityRow}>
            <Text style={styles.sectionTitle}>Cantidad</Text>
            <QuantityStepper
              onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
              onIncrease={() => setQuantity((q) => q + 1)}
              quantity={quantity}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={`Añadir al carrito · ${formatCurrency(product.price * quantity)}`}
          onPress={handleAdd}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: spacing.xxl },
  headerRow: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: { fontSize: 26, color: colors.textPrimary, marginTop: -2 },
  hero: {
    height: 220,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.md,
  },
  heroEmoji: { fontSize: 96 },
  body: { padding: spacing.lg },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  name: { ...typography.h1, color: colors.textPrimary, flex: 1, marginRight: spacing.md },
  price: { ...typography.h2, color: colors.primary },
  metaRow: { flexDirection: "row", gap: spacing.md, marginTop: spacing.sm },
  metaItem: { ...typography.body, color: colors.textSecondary },
  badgeRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.md },
  badge: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  badgeSpicy: { backgroundColor: colors.primaryLight },
  badgeVeg: { backgroundColor: "#E4F5EA" },
  badgeText: { ...typography.caption, color: colors.textPrimary },
  sectionTitle: { ...typography.h3, color: colors.textPrimary, marginTop: spacing.xl },
  description: { ...typography.body, color: colors.textSecondary, marginTop: spacing.xs },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.xl,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  notFound: { ...typography.body, textAlign: "center", marginTop: spacing.xxxl },
});
