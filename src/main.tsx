import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// A tab opened before a deploy asks for page files that no longer exist: reload once.
window.addEventListener("vite:preloadError", (event) => {
  const key = "bv-reloaded-at";
  if (Date.now() - Number(sessionStorage.getItem(key) || 0) < 30_000) return;
  sessionStorage.setItem(key, String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
