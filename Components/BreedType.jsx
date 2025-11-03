import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";

import { useContext } from "react";
import { S } from "../App";
const BreedType = () => {
  const { breeds, setBreeds } = useContext(S);

  return (
    <>
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={{
            color: "white",
            width: "full",
            justifyContent: "flex-end",
            flexDirection: "row",
            marginRight: 10,
            marginVertical: 10,
          }}
          onPress={() => {
            setBreeds([]);
          }}
        >
          <View
            style={{
              justifyContent: "center",
              width: 70,
              backgroundColor: "red",
              height: 40,
              borderRadius: 10,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: "white",
              }}
            >
              Clear
            </Text>
          </View>
        </TouchableOpacity>
        <View style={{ borderWidth: 0.25 }}></View>
        {breeds.length == 0 && (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={{ fontSize: 18, fontWeight: 600, color: "red" }}>
              No Breeds are selected
            </Text>
          </View>
        )}
        {breeds && (
          <FlatList
            data={breeds}
            renderItem={({ item }) => {
              return (
                <>
                  <View
                    style={{
                      height: 250,
                      width: "full",
                      backgroundColor: "pink",
                      marginVertical: 10,
                      marginHorizontal: 10,
                      borderRadius: 10,
                    }}
                  >
                    <View
                      style={{
                        flex: 1,
                        marginVertical: 10,
                        marginHorizontal: 10,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 3,
                        }}
                      >
                        <Text style={{ fontSize: 18, fontWeight: 800 }}>
                          Name:
                        </Text>
                        <Text>{item.attributes.name}</Text>
                      </View>
                      <View style={{}}>
                        <Text
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                          }}
                        >
                          Description:
                        </Text>
                        <Text>{item.attributes.description}</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 3,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                          }}
                        >
                          LifeSpan:
                        </Text>
                        <Text>{item.attributes.life.max}</Text>
                      </View>
                    </View>
                  </View>
                </>
              );
            }}
            keyExtractor={(item, index) => item.id + index}
          />
        )}
      </View>
    </>
  );
};

export default BreedType;
