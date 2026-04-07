import { createContext } from "react";

export const BioConetxt = createContext();
export const BioProvider = ({ children }) => {
  const myName = "John";
  const myAge = 25;
  return (
    <BioConetxt.Provider value={{myName, myAge}}>
      {children}
    </BioConetxt.Provider>
  );
};
