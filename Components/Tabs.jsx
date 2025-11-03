import { View, Text, SafeAreaView } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Settings from "./Settings";
import HomeScreen from "./HomeScreen";

const Tab = createBottomTabNavigator();
const Tabs = () => {
  return (
    <>
      <Tab.Navigator>
        <Tab.Screen
          name="home"
          component={HomeScreen}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <>
                <Ionicons name="home" size={32} color="grey" />
              </>
            ),
          }}
        />
        <Tab.Screen
          name="Setting"
          component={Settings}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <>
                <Ionicons name="settings" size={32} color="grey" />
              </>
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
};

export default Tabs;
