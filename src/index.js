import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from "react-router-dom";
import { FALLBACK_IMG } from "./data/images";

/* If any online image fails to load, show the Blue Star placeholder
   instead of a broken-image icon (works for every <img> on the site). */
document.addEventListener(
  "error",
  (e) => {
    const el = e.target;
    if (el && el.tagName === "IMG" && el.src !== FALLBACK_IMG && !el.dataset.fallbackApplied) {
      el.dataset.fallbackApplied = "1";
      el.src = FALLBACK_IMG;
    }
  },
  true
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
