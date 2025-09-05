
import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
        display:"flex",
        justifyContent:"space-around",
        padding: "1rem",
       
      }}
    >
      <h1>Weather Dashboard</h1>
      <button 
      style={{background:theme === "light" ? "white" : "black",
      color:theme === "light" ? "black" : "white",
      border:"none"


      }} onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"}
      </button>
    </div>
  );
};

export default Navbar;

