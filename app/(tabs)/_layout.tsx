import { PlatformPressable } from "@react-navigation/elements";
import { Tabs } from "expo-router";
import { Image } from "react-native";

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#4facfe",
        tabBarStyle: {
          backgroundColor: "white",
          height: 70,
          paddingTop: 10,
          paddingBottom: 10,
          width: "auto",
          touchAction: "none",
        },
        tabBarLabelStyle: {
          fontFamily: "Roboto-Medium",
          fontSize: 12,
          marginTop: 5,
        },
        tabBarButton: (props) => <PlatformPressable pressColor="transparent" {...props} />
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarLabel: "Inicio",
          tabBarIcon: () => (
            <Image
              source={require("../../modules/shared/images/house.png")}
              style={{ width: 30, height: 30, marginHorizontal: "auto" }}
            />
          ),
          tabBarActiveBackgroundColor: "#f0f8ff",
        }}
      />
      <Tabs.Screen
        name="analysis"
        options={{
          headerShown: false,
          title: "Analysis",
          tabBarLabel: "Analisis",
          tabBarIcon: () => (
            <Image
              source={require("../../modules/shared/images/evaluation.png")}
              style={{ width: 30, height: 30 }}
            />
          ),
          tabBarActiveBackgroundColor: "#f0f8ff",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: "Profile",
          tabBarLabel: "Perfil",
          tabBarIcon: () => (
            <Image
              source={require("../../modules/shared/images/user.png")}
              style={{ width: 30, height: 30 }}
            />
          ),
          tabBarActiveBackgroundColor: "#f0f8ff",
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
