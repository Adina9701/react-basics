export const EventHandling = (props) => {
  const { amount } = props;
  return (
    <>
      <div>
        <h5>Your Bill</h5>
        <h6>{amount}</h6>
      </div>
    </>
  );
};
