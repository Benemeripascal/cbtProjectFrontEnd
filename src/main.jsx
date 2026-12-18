import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ContextApi from "./Context/ContextApi.jsx";
import { Context_login } from "./Context/LoginContent.jsx";
import Subject_context from "./Context/Subject_context.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
    <Context_login>
      <ContextApi>
        <Subject_context>
          <App />
        </Subject_context>
      </ContextApi>
    </Context_login>
  // </StrictMode>,
);
