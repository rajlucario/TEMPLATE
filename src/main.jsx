import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

console.log("Main.jsx is loading..."); // Debug log to confirm script execution

// This finds <div id="root"> in your index.html
const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Failed to find the root element. Check your index.html to ensure <div id='root'></div> exists.");
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}