import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, Text, Image, TouchableOpacity, TextInput } from "react-native";
import { useState, useEffect, useContext } from "react";
import Imagecomp from "./ImagePicker";
import { url } from "../data";
import ImagePickers from "./ImagePicker";
import { S } from "../App";

const Profile = () => {
  const { images, profileName, setProfileName } = useContext(S);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const ValidationFunction = async () => {
    const response = await AsyncStorage.getItem("fullname");
    const emails = await AsyncStorage.getItem("email");
    setEmail(emails);
    setName(response);
  };

  const asynProfileName = async () => {
    const response = await AsyncStorage.setItem("fullname", name);
    setName(response);
  };
  useEffect(() => {
    ValidationFunction();
  }, []);
  return (
    <>
      <View style={{ flex: 1 }}>
        <View
          style={{
            borderWidth: 0.25,
            height: 400,
            width: "auto",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.5)",
            marginTop: 15,
            marginHorizontal: 10,
            borderRadius: 10,
          }}
        >
          <View style={{ alignItems: "center", marginTop: 10 }}>
            {images ? (
              <Image
                source={{
                  uri: images,
                }}
                style={{
                  height: 200,
                  width: 200,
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
                  height: 200,
                  width: 200,
                  borderRadius: 200,
                  position: "relative",
                }}
              />
            )}
            <Imagecomp />
          </View>
          <View style={{ marginLeft: 10 }}>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginTop: 10,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: 600 }}>Name:</Text>
              <TextInput
                value={name}
                style={{
                  height: 40,
                  width: 150,
                  borderWidth: 0.25,
                  fontSize: 15,
                  padding: 5,
                  marginHorizontal: 5,
                  borderRadius: 10,
                }}
                onChangeText={(e) => {
                  setName(e);
                }}
              />
              <TouchableOpacity
                onPress={() => {
                  setProfileName(name);

                  asynProfileName;
                }}
              >
                <Text
                  style={{ borderWidth: 0.25, padding: 5, borderRadius: 5 }}
                >
                  Done!
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 1,
                marginTop: 10,
                alignItems: "center",
                gap: 10,
              }}
            >
              <Text style={{ fontSize: 20, fontWeight: 600 }}>Email:</Text>
              <Text style={{ fontSize: 15 }}>{email}</Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default Profile;
