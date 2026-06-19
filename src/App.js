import React from "react";
import "./App.css";
import profilePic from "./images/placeholder.avif"; 

function App() {

  const personName = "vismaya";
  const description =
    "A passionate web developer who loves building modern and responsive applications.";

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="profile-card text-center">
    
        <img
          src={profilePic}
          alt="Internal Profile"
          className="profile-img"
        />

        <h2>{personName}</h2>

        <p>{description}</p>

        <hr />

        <img
          src="https://img.freepik.com/premium-vector/flat-design-enterpreneur-business-woman_990404-7747.jpg"
          alt="External Profile"
          className="profile-img"
        />

      </div>
    </div>
  );
}

export default App;