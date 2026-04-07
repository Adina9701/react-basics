export const ProfileCard = (props) => {

   
  const { name, age, greeting } = props;
  return (
    <>
      <div>
        <h3>Name: {name}</h3>
        <h6>Age:{age}</h6>
        <h6>{greeting}</h6>
        <div>{props.children}</div>
      </div>
    </>
  );
};
