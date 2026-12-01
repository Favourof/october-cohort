import { ThemeContext } from "@/context/ThemeContext/ThemeContext";
import { CiLight, CiDark } from "react-icons/ci";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext/AuthContext";

export const Navbar = () => {
  const { isAuthenticated, logOut } = useContext(AuthContext);
    const {theme, ToggleTheme} =useContext(ThemeContext) 
  return (
    <div>
      <ul
        className="text-primary bg-secondary"
        style={{
          width: "60%",
          display: "flex",
          justifyContent: "space-between",
          borderRadius: "16px",
          padding: "10px",
          margin: "auto",
          listStyleType: "none",
          cursor: "pointer",
        }}
      >
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/about"}>About</Link>
        </li>
        <li>
          <Link to={"/contact"}>Contact</Link>
        </li>
        {isAuthenticated ? (
          <ul style={{display: "inherit", gap: "20px"}}>
            <li>
              <Link to={"/dashboard"}>Dashboard</Link>
            </li>
            <li>
              <button onClick={logOut}>Logout</button>
            </li>
          </ul>
        ) : (
          <ul style={{display: "inherit", gap: "20px"}}>
            <li>
              <Link to={"/register"}>Register</Link>
            </li>
            <li>
              <Link to={"/login"}>login</Link>
            </li>
          </ul>
        )}

        <li onClick={ToggleTheme}>{theme === "light" ? <CiLight /> : <CiDark />}</li>
      </ul>
    </div>
  );
};
