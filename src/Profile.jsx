import React from "react";

function Profile({ name, age }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

Profile.defaultProps = {
  age: "Not specified",
};

export default Profile;
