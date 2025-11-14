import { FlatList, Text, View, Platform } from "react-native";

import { useEffect, useState } from "react";

import { Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import axios from "axios";
import { S } from "../App";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const HomeScreen = () => {
  const navigation = useNavigation();

  const { breeds, setBreeds } = useContext(S);
  const [data, setData] = useState([]);

  useEffect(() => {
    registerForPushNotificationsAsync().then((token) => console.log(token));

    if (Platform.OS === "android") {
      Notifications.getNotificationChannelsAsync().then((value) => value);
    }
    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        notification;
      }
    );

    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        response;
      });

    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
  }, []);
  async function dogBreeds() {
    const response = await axios.get("https://dogapi.dog/api/v2/breeds");

    setData(response.data.data.slice(0, 10));
  }

  useEffect(() => {
    dogBreeds();
  }, []);

  async function schedulePushNotification({ name, description }) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: name + " " + "'s card is clicked",
        body: description.slice(0, 40),
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: null,
      },
    });
  }

  return (
    <>
      <View style={{ backgroundColor: "#858080ff", flex: 1, paddingTop: 50 }}>
        <View style={{}}>
          <Text
            style={{
              textAlign: "center",
              fontSize: 20,
              fontWeight: 600,
              color: "white",
            }}
          >
            Home Screen
          </Text>
        </View>
        {data.length == 0 && (
          <View
            style={{
              flex: 1,
              backgroundColor: "#00000",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: 500, color: "#ffffff" }}>
              LOADING....
            </Text>
          </View>
        )}

        {data && (
          <FlatList
            data={data}
            renderItem={({ item }) => {
              const name = item.attributes.name;
              const life = item.attributes.life.max;
              const description = item.attributes.description;

              const urlName =
                "https://dog.ceo/api/breeds/image/random" +
                "/" +
                item.attributes.name;
              let url = urlName.replaceAll(" ", "");

              function ImgComp({ url }) {
                const [name, setName] = useState("");
                useEffect(() => {
                  async function getDetails() {
                    const response = await axios.get(url);
                    const imageId = response.data.message[0];
                    setName(imageId);
                  }
                  {
                    url && getDetails();
                  }
                }, [url]);

                return (
                  <Image
                    style={{
                      height: 200,
                      width: "100%",
                      borderTopLeftRadius: 10,
                      borderTopRightRadius: 10,
                    }}
                    source={{
                      uri: name,
                    }}
                  />
                );
              }
              console.log(name);
              return (
                <TouchableOpacity
                  onPress={() => {
                    setBreeds((prev) => [...prev, item]);
                    schedulePushNotification({ name, description });
                  }}
                  onLongPress={({ item }) => {
                    navigation.navigate("Breedcard", {
                      name: name,
                      description: description,
                      life: life,
                    });
                  }}
                >
                  <View
                    style={{
                      flex: 1,
                      height: 430,
                      width: "full",
                      borderWidth: 0.25,

                      marginVertical: 15,
                      borderRadius: 10,
                      marginHorizontal: 10,

                      boxShadow: "0px 4px 10px rgba(0,0,0,0.5)",
                    }}
                  >
                    <Image
                      source={{
                        uri: "https://images.dog.ceo/breeds/shihtzu/n02086240_1779.jpg",
                      }}
                      style={{
                        height: 200,
                        width: "100%",
                        borderTopLeftRadius: 10,
                        borderTopRightRadius: 10,
                      }}
                    />
                    <View style={{ marginHorizontal: 5 }}>
                      <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontWeight: 700 }}>Name:</Text>
                        <Text>{item.attributes.name}</Text>
                      </View>
                      <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontWeight: 700 }}>LifeSpan:</Text>
                        <Text>{item.attributes.life.max}years</Text>
                      </View>
                      <View>
                        <Text style={{ fontWeight: 700 }}>Description:</Text>
                        <Text style={{ fontSize: 15 }}>
                          {item.attributes.description}
                        </Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>
    </>
  );
};

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("myNotificationChannel", {
      name: "A channel is needed for the permissions prompt to appear",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }

    try {
      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ??
        Constants?.easConfig?.projectId;
      if (!projectId) {
        throw new Error("Project ID not found");
      }
      token = (
        await Notifications.getExpoPushTokenAsync({
          projectId,
        })
      ).data;
      // console.log(token);
    } catch (e) {
      token = `${e}`;
    }
  } else {
    alert("Must use physical device for Push Notifications");
  }

  return token;
}

export default HomeScreen;
