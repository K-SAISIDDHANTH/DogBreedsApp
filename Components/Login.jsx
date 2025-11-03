import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
} from "react-native";
import { useContext, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { S } from "../App";
const LoginPage = () => {
  const navigation = useNavigation();
  const { setForms, forms } = useContext(S);
  const [inputData, setInputData] = useState({
    email: "",
    password: "",
  });
  const [validaate, setValidaate] = useState(false);
  const [login, setLogin] = useState(false);
  const handleSubmit = (text, input) => {
    setInputData((prevState) => ({ ...prevState, [input]: text }));
  };

  const validate = async () => {
    const email = await AsyncStorage.getItem("email");
    const password = await AsyncStorage.getItem("password");

    if (email == inputData.email && password == inputData.password) {
      setLogin(true);
      if (login) {
        setForms((prevState) => ({ ...prevState, token: "helloWorld" }));

        async function abc() {
          await AsyncStorage.setItem("token", "helloworld");

          const response = await AsyncStorage.getItem("token");
        }
        abc();
      }
    } else {
      setValidaate(true);
    }
  };
  return (
    <>
      {validaate &&
        Alert.alert(
          "Incorrect Login credentials",
          "Please check your details",
          [
            {
              text: "ok",
              onPress: () => {
                setValidaate((c) => !c);
              },
            },
          ]
        )}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <View
          style={{
            flex: 1,

            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              borderWidth: 1,
              height: 400,
              width: 360,
              borderRadius: 15,
            }}
          >
            <Text
              style={{
                height: "10%",
                textAlign: "center",
                fontSize: 20,
                elevation: 1,
                marginTop: 10,
                fontWeight: 600,
              }}
            >
              Login
            </Text>
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                gap: 5,
              }}
            >
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 1,
                  justifyContent: "space-between",
                }}
              >
                <Text>Email:</Text>
                <TextInput
                  style={{
                    width: 200,
                    height: 50,
                    borderWidth: 0.25,
                    borderRadius: 10,
                    marginRight: 5,
                  }}
                  onChangeText={(text) => {
                    handleSubmit(text, "email");
                  }}
                  placeholder="Enter Email"
                />
              </View>
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 1,
                  marginTop: 10,
                  justifyContent: "space-between",
                }}
              >
                <Text>Password:</Text>
                <TextInput
                  style={{
                    width: 200,
                    height: 50,
                    borderWidth: 0.25,
                    borderRadius: 10,
                    justifyContent: "space-between",
                    marginRight: 5,
                  }}
                  secureTextEntry
                  onChangeText={(text) => {
                    handleSubmit(text, "password");
                  }}
                  placeholder="Enter Password"
                />
              </View>
              {validaate && (
                <View>
                  <Text style={{ color: "red", textAlign: "center" }}>
                    please enter the values correctly
                  </Text>
                </View>
              )}
              <TouchableOpacity
                style={{ marginTop: 5 }}
                onPress={() => {
                  if (login) {
                    navigation.replace("tabs");
                  }
                  validate();
                }}
              >
                <View
                  style={{
                    justifyContent: "center",

                    marginTop: 10,
                    backgroundColor: "#4490e7ff",
                    borderRadius: 10,
                    marginHorizontal: 10,
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      textAlign: "center",
                      padding: 10,
                    }}
                  >
                    Login
                  </Text>
                </View>
              </TouchableOpacity>
              <View
                style={{
                  marinTop: 10,
                  justifyContent: "center",
                  flexDirection: "row",
                }}
              >
                <Text>Don't have an account ?</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
                  <Text style={{ color: "red" }}>SignUp</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};
export default LoginPage;
