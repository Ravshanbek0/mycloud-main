import { StrictMode, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./i18n";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Tanlangan til fayli yuklanguncha (bir marta) */}
    <Suspense fallback={<div className="min-h-screen bg-ink" />}>
      <App />
    </Suspense>
  </StrictMode>
);
