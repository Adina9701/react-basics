export const Counter = ({ handleClick, counter }) => {
  return (
    <>
      <h4>More number of kisses for f.</h4>
      <button
        onClick={() => {
          handleClick("increment");
        }}
      >
        +
      </button>
      {counter}
      <button
        onClick={() => {
          handleClick("decrement");
        }}
      >
        -
      </button>
    </>
  );
};
