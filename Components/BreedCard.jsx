import { View, Text, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const BreedCard = ({ route }) => {
  const { item, name, life, description } = route.params;

  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            marginBottom: 15,
            width: "full",
            borderWidth: 0.25,

            marginVertical: 15,
            borderRadius: 10,
            marginHorizontal: 10,

            boxShadow: "0px 4px 10px rgba(0,0,0,0.5)",
          }}
        >
          <Image
            style={{
              height: 400,
              width: "100%",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
            }}
            source={{
              uri: "https://images.dog.ceo/breeds/shihtzu/n02086240_1779.jpg",
            }}
          />
          <View style={{ marginHorizontal: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: 700, fontSize: 20 }}>Name:</Text>
              <Text style={{ fontSize: 18 }}>{name}</Text>
            </View>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: 700, fontSize: 20 }}>LifeSpan:</Text>
              <Text style={{ fontSize: 18 }}>{life}years</Text>
            </View>
            <View>
              <Text style={{ fontWeight: 700, fontSize: 20 }}>
                Description:
              </Text>
              <Text style={{ fontSize: 16 }}>{description}</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

export default BreedCard;
