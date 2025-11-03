import { Children, createContext, useState } from "react";

const ContextAuth = createContext();

const Authentication = ({ Children }) => {
  const [statee, setState] = useState("abc");
  return (
    <ContextAuth.Provider value={{ statee }}>{Children}</ContextAuth.Provider>
  );
};

export default Authentication;
