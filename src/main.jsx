import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

/**
 * main.jsx — Application entry point
 *
 * This is the file that Vite (or any bundler) uses as the root.
 * `createRoot` is React 18's concurrent rendering API — it replaces the
 * older `ReactDOM.render()`. StrictMode wraps the app in development to
 * surface potential issues (double-invoking effects, deprecated API usage).
 * It has zero impact in production builds.
 *
 * The `document.getElementById('root')` targets the <div id="root"> in
 * index.html — that's the single DOM node React controls.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
