import { View, Text, TouchableOpacity } from "react-native";
import { launchCameraAsync } from "expo-image-picker";
import { useContext, useState } from "react";
import { S } from "../App";
import Ionicons from "@expo/vector-icons/Ionicons";
const Imagecomp = () => {
  const { setImages, images } = useContext(S);
  const [isImage, setIsImage] = useState(false);

  const imagepicker = async () => {
    const images = await launchCameraAsync({
      allowsEditing: true,
      quality: 0.5,
    });
    setImages(images.assets[0].uri);
  };

  return (
    <View>
      <TouchableOpacity
        onPress={imagepicker}
        style={{ position: "absolute", bottom: 0, left: 75 }}
      >
        <Ionicons
          name="pencil"
          size={28}
          color="grey"
          style={{ borderWidth: 0.25, padding: 5, borderRadius: 10 }}
        />
      </TouchableOpacity>
    </View>
  );
};
export default Imagecomp;
