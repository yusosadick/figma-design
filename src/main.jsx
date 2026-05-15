import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import { RootErrorBoundary } from "./app/RootErrorBoundary.jsx";
import "./styles/index.css";

const rootEl = document.getElementById("root");
if (!rootEl) {
  document.body.innerHTML =
  "<p style=\"padding:16px;font-family:system-ui\">Missing #root element.</p>";
} else {
  createRoot(rootEl).render(
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  );
}