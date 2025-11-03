import { View, Text, TouchableOpacity } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext } from "react";
import { S } from "../App";
import { Image } from "react-native";
import { url } from "../data";
import { useEffect } from "react";
const Settings = () => {
  const { profileName, images, setProfileName, setImages } = useContext(S);

  const navigation = useNavigation();

  const getName = async () => {
    const response = await AsyncStorage.getItem("fullname");

    setProfileName(response);
  };
  useEffect(() => {
    getName();
  }, []);
  return (
    <>
      <View style={{ flex: 1, backgroundColor: "#8e6f6f9f", paddingTop: 50 }}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Profile");
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginLeft: 10,
              marginBottom: 10,
            }}
          >
            {images ? (
              <Image
                source={{
                  uri: images,
                }}
                style={{
                  height: 30,
                  width: 30,
                  borderRadius: 200,
                  position: "relative",
                }}
              />
            ) : (
              <Image
                source={{
                  uri: url,
                }}
                style={{
                  height: 60,
                  width: 60,
                  borderRadius: 200,
                  position: "relative",
                }}
              />
            )}
            <Text style={{ fontSize: 18, fontWeight: 500, color: "white" }}>
              {profileName}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("BreedType");
          }}
        >
          <Text
            style={{
              borderWidth: 0.25,
              fontSize: 20,
              paddingVertical: 15,
              color: "white",
            }}
          >
            BreedType
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Are u sure u want to exit", "Click the ok to Logout", [
              { text: "cancel" },
              {
                text: "ok",
                onPress: async () => {
                  setImages("");
                  navigation.replace("LoginPage");
                },
              },
            ])
          }
        >
          <Text
            style={{
              borderWidth: 0.25,
              fontSize: 20,
              paddingVertical: 15,
              color: "white",
            }}
          >
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};
export default Settings;
