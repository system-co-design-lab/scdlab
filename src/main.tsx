import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

const redirectedPath = new URLSearchParams(window.location.search).get("p");
if (
  redirectedPath &&
  /^\/(admin|people|publications|research|projects|courses|members|gallery|schedule)(\/|$)/.test(
    redirectedPath,
  )
) {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  window.history.replaceState(null, "", `${basePath}${redirectedPath}`);
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
);
