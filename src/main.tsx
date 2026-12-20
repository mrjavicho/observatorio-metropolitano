import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600.css";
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
