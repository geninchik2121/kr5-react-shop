import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
// Dev server supports clean URL paths. GitHub Pages is static, so production uses hash routes.
const Router = import.meta.env.PROD ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
);
