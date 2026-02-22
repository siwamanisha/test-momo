import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
// import CartProvider from "./context/CartProvider";
import { Auth0Provider } from "@auth0/auth0-react";
import CartProvider from "./context/CartProvider";

createRoot(document.getElementById("root")).render(
  <Auth0Provider
    domain="dev-ci18pt25uuroctye.us.auth0.com"
    clientId="hGEV3myMEBTtI8LLNzpMjrXFayKwTdUv"
    authorizationParams={{
      redirect_uri: window.location.origin,
    }}
  >
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </Auth0Provider>,
);
