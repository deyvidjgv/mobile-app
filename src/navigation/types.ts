import { NavigatorScreenParams } from "@react-navigation/native";
import { Product } from "@/types";

export type MainTabParamList = {
  Home: undefined;
  Menu: { categoryId?: string } | undefined;
  Cart: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  ProductDetail: { productId: string };
  Checkout: undefined;
  OrderTracking: { orderId: string };
  OrderSuccess: { orderId: string };
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type { Product };
