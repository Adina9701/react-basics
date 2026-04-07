import { useState } from "react";

export const Buttons = (props) => {
  const [input, setInput] = useState("");
  const { setAmount } = props;
  const handleClick = () => {
    setAmount(input);
  };
  return (
    <>
      <div>
        <h6>Enter you amount</h6>
        <input
          type="number"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />

        <button onClick={handleClick}>Continue</button>
      </div>
    </>
  );
};
