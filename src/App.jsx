import React, { useState } from "react";
import Profile from "./Profile";

function App() {
  const [name, setName] = useState("Jane Doe");
  const [age, setAge] = useState(28);
  const [showProfile, setShowProfile] = useState(true);

  return (
    <div>
      <h1>Profile Viewer</h1>
      <button onClick={() => setShowProfile(!showProfile)}>
        Toggle Profile
      </button>
      {showProfile && <Profile name={name} age={age} />}
    </div>
  );
}

export default App;
