import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./styles.css";
import App from "./App.jsx";

// Défilement fluide (désactivé si l'utilisateur préfère réduire les animations).
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
  window.__lenis = lenis;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
