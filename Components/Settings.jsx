import { View, Text, TouchableOpacity, Modal } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext, useState } from "react";
import { S } from "../App";
import { Image } from "react-native";
import { url } from "../data";
import { useEffect } from "react";
import Profile from "./Profile";
import BreedType from "./BreedType";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./HomeScreen";

const Tab = createMaterialTopTabNavigator();
const Settings = () => {
  const { profileName, images, setProfileName, setImages } = useContext(S);

  const navigation = useNavigation();
  const [model, setModel] = useState(false);

  const getName = async () => {
    const response = await AsyncStorage.getItem("fullname");

    setProfileName(response);
  };
  useEffect(() => {
    getName();
  }, []);
  return (
    <>
      {/* <View style={{ flex: 1, backgroundColor: "#8e6f6f9f", paddingTop: 50 }}>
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
      </View> */}
      <View style={{ flex: 1, marginTop: 30 }}>
        <Tab.Navigator>
          <Tab.Screen name="Profile" component={Profile} />
          <Tab.Screen name="BreedType" component={BreedType} />
          <Tab.Screen
            name="Logout"
            component={() => {
              return (
                <View style={{ flex: 1, backgroundColor: "#aed0bfff" }}>
                  <View style={{ marginTop: 15 }}>
                    <Modal
                      visible={model}
                      transparent={true}
                      style={{ height: "100px" }}
                      animationType="slide"
                    >
                      <View
                        style={{
                          flex: 1,
                          justifyContent: "flex-end",
                        }}
                      >
                        <View
                          style={{
                            height: 250,
                            width: "auto",
                            borderWidth: 1,
                            borderBottomWidth: 0,
                            borderRadius: 10,

                            backgroundColor: "#d0f0e7ff",

                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <View style={{ height: "50%" }}>
                            <Text style={{ fontSize: 18 }}>
                              Are u sure u want to Logout
                            </Text>
                          </View>
                          <View style={{ flexDirection: "row", gap: 4 }}>
                            <TouchableOpacity
                              onPress={() => {
                                setModel(false);
                              }}
                              style={{
                                padding: 10,
                                borderRadius: 10,
                                marginTop: 5,
                                borderWidth: 1,
                                backgroundColor: "#f1800fff",
                              }}
                            >
                              <Text style={{ color: "#fff" }}>Not Now</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              onPress={() => {
                                setImages("");
                                navigation.replace("LoginPage");
                              }}
                              style={{
                                padding: 10,
                                borderRadius: 10,
                                marginTop: 5,
                                borderWidth: 1,
                                backgroundColor: "#0f62f1ff",
                              }}
                            >
                              <Text style={{ color: "#fff" }}>Logout</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </Modal>
                    <TouchableOpacity>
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
                        <Text
                          style={{
                            fontSize: 18,
                            fontWeight: 500,
                            color: "white",
                          }}
                        >
                          {profileName}
                        </Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setModel(true)}>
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
                </View>
              );
            }}
          />
        </Tab.Navigator>
      </View>
    </>
  );
};
export default Settings;
