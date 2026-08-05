import React, { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, radius, spacing, typography } from "@/theme";
import { categories, products } from "@/data/menu";
import { CategoryId, Product } from "@/types";
import { formatCurrency } from "@/utils/support";
import { useCart } from "@/context/CartContext";
import { EmptyState } from "@/components/EmptyState";
import { MainTabParamList, RootStackParamList } from "@/navigation/types";

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "Menu">,
  NativeStackScreenProps<RootStackParamList>
>;

export function CategoryScreen({ navigation, route }: Props) {
  const [activeCategory, setActiveCategory] = useState<CategoryId | undefined>(
    route.params?.categoryId as CategoryId | undefined
  );
  const { addToCart } = useCart();

  const filtered = useMemo(
    () => (activeCategory ? products.filter((p) => p.categoryId === activeCategory) : products),
    [activeCategory]
  );

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
      style={styles.row}
    >
      <View style={styles.thumb}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text numberOfLines={2} style={styles.description}>
          {item.description}
        </Text>
        <Text style={styles.price}>{formatCurrency(item.price)}</Text>
      </View>
      <TouchableOpacity
        accessibilityLabel={`Añadir ${item.name}`}
        onPress={() => addToCart(item, 1)}
        style={styles.addButton}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Menú</Text>

      <FlatList
        contentContainerStyle={styles.chipsRow}
        data={categories}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const active = activeCategory === item.id;
          return (
            <TouchableOpacity
              onPress={() => setActiveCategory(active ? undefined : item.id)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={styles.chipEmoji}>{item.emoji}</Text>
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        }}
        showsHorizontalScrollIndicator={false}
        style={styles.chipsList}
      />

      <FlatList
        contentContainerStyle={styles.list}
        data={filtered}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <EmptyState subtitle="Prueba otra categoría" title="No hay platillos aquí todavía" />
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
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
  chipsList: { flexGrow: 0, marginTop: spacing.md },
  chipsRow: { paddingHorizontal: spacing.lg },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    marginRight: spacing.sm,
  },
  chipActive: { backgroundColor: colors.primary },
  chipEmoji: { fontSize: 14 },
  chipLabel: { ...typography.bodyBold, fontSize: 12, color: colors.textSecondary },
  chipLabelActive: { color: colors.textOnPrimary },
  list: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  emoji: { fontSize: 30 },
  info: { flex: 1 },
  name: { ...typography.bodyBold, color: colors.textPrimary },
  description: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  price: { ...typography.bodyBold, color: colors.primary, marginTop: spacing.xs },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.sm,
  },
  addButtonText: { color: colors.textOnPrimary, fontSize: 18, fontWeight: "700", marginTop: -2 },
});
