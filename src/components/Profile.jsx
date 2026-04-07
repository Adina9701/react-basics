import { ProfileCard } from "./ProfileCard";

export const Profile = () => {
  return (
    <ProfileCard
      name="Alice"
      age={25}
      greeting={
        <div>
          <strong>Hi, there!</strong>
        </div>
      }
    >
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Debitis ea,
        autem itaque animi laborum commodi nobis quos ex dignissimos quisquam
        praesentium sapiente atque quas minima reprehenderit consequatur fugiat
        magni officia.
      </p>
    </ProfileCard>
  );
};
