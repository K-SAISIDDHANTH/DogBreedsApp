import RootScreen from "./Screens/RootScreen";
import { createContext, useContext } from "react";
import { useState } from "react";
export const S = createContext();

export default function App() {
  const [images, setImages] = useState();
  const [profileName, setProfileName] = useState("");
  const [forms, setForms] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmpassword: "",
    token: "",
  });
  const [breeds, setBreeds] = useState([]);
  const name = "";

  return (
    <>
      {/* <Authentication> */}
      <S.Provider
        value={{
          breeds,
          setBreeds,
          forms,
          setForms,
          images,
          setImages,
          setProfileName,
          profileName,
          name,
        }}
      >
        <RootScreen />
      </S.Provider>
    </>
  );
}
