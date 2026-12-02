import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import Route from "@/route";
import ErrorBoundary from "@/components/ErrorBoundary";
import "@/styles/global.less";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ErrorBoundary>
      <Route />
    </ErrorBoundary>
  </BrowserRouter>
);