export const Test = () => {
  const name = "Faraz";
  const message = "ily!!!!";
  const isMean = true;
  const hugs = () => {
    if (isMean) return "No Hugs for you";
    return "Hugs for you!!";
  };

  return (
    <>
      <h3>Hi, {name}!</h3>
      <h6>Can you not be mean to me when I'm studying?</h6>
      <p>{message}</p>
      <button>{hugs()}</button>
    </>
  );
};
