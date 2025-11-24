// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { ClerkProvider } from "@clerk/clerk-react";

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  // In production we want to fail fast. In development, log a warning so the app can run without the key.
  if (import.meta.env.MODE === 'production') {
    throw new Error('Missing Publishable Key — set VITE_CLERK_PUBLISHABLE_KEY in your environment');
  } else {
    console.warn('VITE_CLERK_PUBLISHABLE_KEY is not set — Clerk will be disabled in development.');
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ClerkProvider>
  </React.StrictMode>
);
