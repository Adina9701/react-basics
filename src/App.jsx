import { useState } from "react";
import { Buttons } from "./components/buttons";
import { EventHandling } from "./components/EventHandling";
import { State } from "./components/hooks/State";
import { Form } from "./components/hooks/Form";
import { Home } from "./components/hooks/ApiContext/Home";
import { BioProvider } from "./components/hooks/ApiContext";
// import { Profile } from "./components/Profile";

export const App = () => {
  const [amount, setAmount] = useState("");
  return (
    <>
     <BioProvider>
      <Home  />
     </BioProvider>
    </>
  );
};
