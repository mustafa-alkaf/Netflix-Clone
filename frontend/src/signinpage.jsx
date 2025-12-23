import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Signin from "./component/Login.jsx";
import "./index.css";  

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Signin />
  </StrictMode>
);
