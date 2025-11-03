import { FlatList, Text, View } from "react-native";

import { useEffect, useState } from "react";

import { Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import axios from "axios";
import { S } from "../App";
const HomeScreen = () => {
  const navigation = useNavigation();

  const { breeds, setBreeds } = useContext(S);
  const [data, setData] = useState([]);

  async function dogBreeds() {
    const response = await axios.get("https://dogapi.dog/api/v2/breeds");

    setData(response.data.data.slice(0, 10));
  }

  useEffect(() => {
    dogBreeds();
  }, []);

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

              return (
                <TouchableOpacity
                  onPress={() => {
                    setBreeds((prev) => [...prev, item]);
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
                    <ImgComp url={url} />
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

export default HomeScreen;
