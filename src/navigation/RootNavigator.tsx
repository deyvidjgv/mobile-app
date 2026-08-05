import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { colors, radius, typography } from "@/theme";
import { useCart } from "@/context/CartContext";
import { MainTabParamList, RootStackParamList } from "./types";

import { HomeScreen } from "@/screens/HomeScreen";
import { CategoryScreen } from "@/screens/CategoryScreen";
import { CartScreen } from "@/screens/CartScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { OnboardingScreen } from "@/screens/OnboardingScreen";
import { ProductDetailScreen } from "@/screens/ProductDetailScreen";
import { CheckoutScreen } from "@/screens/CheckoutScreen";
import { OrderTrackingScreen } from "@/screens/OrderTrackingScreen";
import { OrderSuccessScreen } from "@/screens/OrderSuccessScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, string> = {
  Home: "🏠",
  Menu: "🍔",
  Cart: "🛒",
  Profile: "🙂",
};

const TAB_LABELS: Record<keyof MainTabParamList, string> = {
  Home: "Inicio",
  Menu: "Menú",
  Cart: "Carrito",
  Profile: "Perfil",
};

function TabIcon({ routeName, focused }: { routeName: keyof MainTabParamList; focused: boolean }) {
  const { itemCount } = useCart();
  return (
    <View style={styles.iconWrapper}>
      <Text style={[styles.icon, focused && styles.iconFocused]}>{TAB_ICONS[routeName]}</Text>
      {routeName === "Cart" && itemCount > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{itemCount > 9 ? "9+" : itemCount}</Text>
        </View>
      ) : null}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ focused }) => (
          <TabIcon focused={focused} routeName={route.name as keyof MainTabParamList} />
        ),
        tabBarLabel: TAB_LABELS[route.name as keyof MainTabParamList],
      })}
    >
      <Tab.Screen component={HomeScreen} name="Home" />
      <Tab.Screen component={CategoryScreen} name="Menu" />
      <Tab.Screen component={CartScreen} name="Cart" />
      <Tab.Screen component={ProfileScreen} name="Profile" />
    </Tab.Navigator>
  );
}

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    primary: colors.primary,
    card: colors.surface,
    border: colors.border,
    text: colors.textPrimary,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen component={OnboardingScreen} name="Onboarding" />
        <Stack.Screen component={MainTabs} name="MainTabs" />
        <Stack.Screen
          component={ProductDetailScreen}
          name="ProductDetail"
          options={{ presentation: "modal" }}
        />
        <Stack.Screen component={CheckoutScreen} name="Checkout" />
        <Stack.Screen component={OrderTrackingScreen} name="OrderTracking" />
        <Stack.Screen component={OrderSuccessScreen} name="OrderSuccess" />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 64,
    paddingTop: 8,
    borderTopColor: colors.divider,
    backgroundColor: colors.surface,
  },
  tabLabel: { ...typography.caption, fontSize: 11 },
  iconWrapper: { alignItems: "center", justifyContent: "center" },
  icon: { fontSize: 20, opacity: 0.6 },
  iconFocused: { opacity: 1 },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: { color: colors.textOnPrimary, fontSize: 9, fontWeight: "700" },
});
