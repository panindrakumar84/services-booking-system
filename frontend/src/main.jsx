import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CustomerProvider } from "./context/CustomerContext";
import { ProviderContextProvider } from "./context/ProviderContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProviderContextProvider>
      <CustomerProvider>
        <App />
      </CustomerProvider>
    </ProviderContextProvider>
  </StrictMode>,
);
