import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/app.css";
import { App } from "./App";
import { initSite } from "./client";

function DevRoot() {
  useEffect(() => initSite(), []);
  return <App />;
}

createRoot(document.getElementById("root")!).render(<StrictMode><DevRoot /></StrictMode>);
