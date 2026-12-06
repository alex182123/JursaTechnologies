import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Punto de entrada: monta la app de React dentro de <div id="root"> en index.html.
// StrictMode solo afecta en desarrollo (detecta errores comunes); no cambia el sitio publicado.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
