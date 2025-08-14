import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.tsx";
import { store } from "./store.ts";
import { Toaster } from "./components/ui/sonner";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
    <Provider store={store}>
      <Toaster position="top-center" />
      <App />
    </Provider>
    </BrowserRouter>
  </StrictMode>
);
