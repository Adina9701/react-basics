import { useState } from "react";

export const State = () => {
  const [users, setUsers] = useState([
    { name: "John", age: 30 },
    { name: "Alica", age: 25 },
    { name: "Ron", age: 18 },
    ,
  ]);
  return (
    <>
      <h6>users</h6>
      <ul>
        {users.map((curEl) => {
          return (
            <li>
              {curEl.name}- {curEl.age} yrs old
            </li>
          );
        })}
      </ul>
    </>
  );
};
