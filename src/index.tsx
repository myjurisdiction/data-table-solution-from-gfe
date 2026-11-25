import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./app";

// @ts-ignore CSS is loaded at runtime; TypeScript has no declaration for this import.
import "./styles.css";

const root = createRoot(document.getElementById("root")!);
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
