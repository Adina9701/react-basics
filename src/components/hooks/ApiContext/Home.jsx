import { useContext } from "react";
import { BioConetxt } from ".";

export const Home = () => {
  const {myName, myAge} = useContext(BioConetxt);
  return (
    <>
      <h6>hi context api {myName} - {myAge} </h6>
    </>
  );
};
