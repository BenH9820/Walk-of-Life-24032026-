// Suppress reCAPTCHA errors globally (reCAPTCHA is disabled)
window.addEventListener('error', (event) => {
  if (event.message?.includes('reCAPTCHA') || event.message?.includes('grecaptcha')) {
    event.preventDefault();
    console.warn('reCAPTCHA error suppressed - reCAPTCHA is disabled');
    return false;
  }
});

// Suppress unhandled promise rejections from reCAPTCHA
window.addEventListener('unhandledrejection', (event) => {
  if (event.reason?.message?.includes('reCAPTCHA') || event.reason?.message?.includes('Invalid site key')) {
    event.preventDefault();
    console.warn('reCAPTCHA promise rejection suppressed');
    return false;
  }
});

import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
