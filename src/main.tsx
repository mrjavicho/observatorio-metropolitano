import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/archivo/700.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import { App } from "./App";
import "./styles.css";

const raiz = document.getElementById("root");
if (!raiz) {
  throw new Error("No está el nodo raíz");
}

createRoot(raiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
