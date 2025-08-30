import AccountBalance from "@/modules/home/components/AccountBalance";
import HeaderHome from "@/modules/home/components/HeaderHome";
import LatestTransactions from "@/modules/home/components/LatestTransactions";
import TotalBalance from "@/modules/home/components/TotalBalance";
import { View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GoogleSignin } from "@react-native-google-signin/google-signin";

GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_WEB_ID,
  scopes: ["profile", "email"],
  offlineAccess: true,
  forceCodeForRefreshToken: false,
});

const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();

  return (
    <ScrollView
      className="bg-white-primary"
      contentContainerStyle={{ paddingBottom: safeArea.bottom }}
    >
      <HeaderHome />
      <View className="mx-5">
        <TotalBalance />
        <AccountBalance />
        <LatestTransactions />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
