import LoginPage from "../Components/Login";
import SignUp from "../Components/SignUp";
import { useState } from "react";
import Tabs from "../Components/Tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Profile from "../Components/Profile";
import BreedType from "../Components/BreedType";
import { useContext } from "react";
import { S } from "../App";
import BreedCard from "../Components/BreedCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
const stack = createNativeStackNavigator();
const RootScreen = () => {
  const { forms } = useContext(S);
  const [tokens, setToken] = useState("");

  async function abc() {
    const token = await AsyncStorage.getItem("token");
    setToken(token);
  }
  abc();

  return (
    <NavigationContainer>
      <stack.Navigator initialRouteName={tokens ? "tabs" : "LoginPage"}>
        <stack.Screen
          name="LoginPage"
          component={LoginPage}
          options={{ headerShown: false }}
        />
        <stack.Screen
          name="tabs"
          component={Tabs}
          options={{ headerShown: false }}
        />
        <stack.Screen name="Signup" component={SignUp} />

        <stack.Screen name="Profile" component={Profile} />
        <stack.Screen name="BreedType" component={BreedType} />
        <stack.Screen name="Breedcard" component={BreedCard} />
      </stack.Navigator>
    </NavigationContainer>
  );
};
export default RootScreen;
