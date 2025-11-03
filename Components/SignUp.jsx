import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext, useState } from "react";
import { S } from "../App";
import { useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";

const SignUp = () => {
  const navigation = useNavigation();
  const { forms, setForms } = useContext(S);
  const [loginAlert, setLoginAlert] = useState(false);

  const [alert, setAlert] = useState(false);

  const handleSubmit = (text, input) => {
    setForms((prevState) => ({ ...prevState, [input]: text }));
  };
  //validation
  const validation = () => {
    if (
      forms.email == " " ||
      forms.fullname == " " ||
      forms.password == " " ||
      forms.confirmpassword == " "
    ) {
      setAlert(true);
    } else {
      const storeData = async () => {
        try {
          if (
            forms.password != forms.confirmpassword ||
            !forms.email.includes("@") ||
            forms.password.length < 6 ||
            forms.email == " " ||
            forms.fullname == " " ||
            forms.password == " " ||
            forms.confirmpassword == " "
          ) {
            setAlert(true);
            return;
          }
          setLoginAlert(true);
          await AsyncStorage.setItem("email", forms.email);
          await AsyncStorage.setItem("password", forms.password);
          await AsyncStorage.setItem("fullname", forms.fullname);
        } catch (err) {
          console.log("err" + err);
        }
        const email = await AsyncStorage.getItem("password");
      };
      storeData();
    }
  };

  return (
    <>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        {alert &&
          Alert.alert("Enter the Input correctly", "invalid Input", [
            { text: "ok", onPress: () => setAlert((c) => !c) },
          ])}
        {loginAlert &&
          Alert.alert(
            "Your Account is created",
            "Please go to the login screen",
            [
              {
                text: "ok",
                onPress: () => {
                  setLoginAlert((c) => !c);
                  navigation.replace("LoginPage");
                },
              },
            ]
          )}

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
              Sign Up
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
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Text>FullName:</Text>
                <TextInput
                  style={{
                    width: 200,
                    height: 50,
                    borderWidth: 0.25,
                    borderRadius: 10,
                    marginRight: 5,
                  }}
                  onChangeText={(text) => {
                    handleSubmit(text, "fullname");
                  }}
                  placeholder="Enter Fullname"
                />
              </View>
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                  marginTop: 5,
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
                  placeholder="Enter the Email Id"
                />
              </View>
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                  marginTop: 10,
                }}
              >
                <Text>Password:</Text>
                <TextInput
                  style={{
                    width: 200,
                    height: 50,
                    borderWidth: 0.25,
                    borderRadius: 10,
                    marginRight: 5,
                  }}
                  onChangeText={(text) => {
                    handleSubmit(text, "password");
                  }}
                  secureTextEntry
                  KeyboardAvoidingView
                  placeholder="Enter Password"
                />
              </View>
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                  marginTop: 10,
                }}
              >
                <Text>ConfirmPassword:</Text>
                <TextInput
                  style={{
                    width: 200,
                    height: 50,
                    borderWidth: 0.25,
                    borderRadius: 10,
                    marginRight: 5,
                  }}
                  secureTextEntry
                  onChangeText={(text) => {
                    handleSubmit(text, "confirmpassword");
                  }}
                  placeholder="Enter Confirm password"
                />
              </View>

              <TouchableOpacity
                style={{ marginTop: 5 }}
                onPress={() => {
                  validation();
                }}
              >
                <View
                  style={{
                    justifyContent: "center",

                    marginTop: 10,
                    backgroundColor: "#1a79e6ff",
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
                    Sign Up
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};
export default SignUp;
