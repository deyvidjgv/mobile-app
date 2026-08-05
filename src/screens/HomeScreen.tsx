import React, { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { colors, radius, spacing, typography } from "@/theme";
import { categories, featuredProductIds, products } from "@/data/menu";
import { CategoryPill } from "@/components/CategoryPill";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { PromoBanner } from "@/components/PromoBanner";
import { useCart } from "@/context/CartContext";
import { MainTabParamList, RootStackParamList } from "@/navigation/types";

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "Home">,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const [query, setQuery] = useState("");
  const { addToCart } = useCart();

  const featured = useMemo(
    () => featuredProductIds.map((id) => products.find((p) => p.id === id)!).filter(Boolean),
    []
  );

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Entregar en</Text>
            <Text style={styles.address}>482 Maple Street 📍</Text>
          </View>
          <TouchableOpacity
            accessibilityLabel="Perfil"
            onPress={() => navigation.navigate("Profile")}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>🙂</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔎</Text>
          <TextInput
            onChangeText={setQuery}
            placeholder="Busca burgers, pizza, tacos..."
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            value={query}
          />
        </View>

        {results.length > 0 ? (
          <View style={styles.resultsBlock}>
            <SectionHeader title={`Resultados (${results.length})`} />
            {results.map((product) => (
              <TouchableOpacity
                key={product.id}
                onPress={() => navigation.navigate("ProductDetail", { productId: product.id })}
                style={styles.resultRow}
              >
                <Text style={styles.resultEmoji}>{product.emoji}</Text>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName}>{product.name}</Text>
                  <Text style={styles.resultDesc} numberOfLines={1}>
                    {product.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <>
            <PromoBanner
              emoji="🚀"
              subtitle="Usa el código RAPIDO50 en tu primer pedido"
              title="50% de descuento en delivery"
            />

            <View style={styles.categoriesBlock}>
              <SectionHeader title="Categorías" />
              <FlatList
                data={categories}
                horizontal
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <CategoryPill
                    category={item}
                    onPress={() => navigation.navigate("Menu", { categoryId: item.id })}
                  />
                )}
                showsHorizontalScrollIndicator={false}
              />
            </View>

            <View style={styles.featuredBlock}>
              <SectionHeader
                actionLabel="Ver todo"
                onAction={() => navigation.navigate("Menu")}
                title="Populares ahora"
              />
              <FlatList
                data={featured}
                horizontal
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <ProductCard
                    onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
                    onQuickAdd={() => addToCart(item, 1)}
                    product={item}
                  />
                )}
                showsHorizontalScrollIndicator={false}
              />
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  greeting: { ...typography.caption, color: colors.textSecondary },
  address: { ...typography.h3, color: colors.textPrimary, marginTop: 2 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 20 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 48,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: { marginRight: spacing.sm },
  searchInput: { flex: 1, ...typography.body, color: colors.textPrimary },
  categoriesBlock: { marginBottom: spacing.xl },
  featuredBlock: { marginBottom: spacing.lg },
  resultsBlock: { marginTop: spacing.sm },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  resultEmoji: { fontSize: 28, marginRight: spacing.md },
  resultInfo: { flex: 1 },
  resultName: { ...typography.bodyBold, color: colors.textPrimary },
  resultDesc: { ...typography.caption, color: colors.textSecondary },
});
