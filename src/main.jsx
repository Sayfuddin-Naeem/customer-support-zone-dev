import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import 'react-toastify/dist/ReactToastify.css';
import './index.css'
import App from './App.jsx'
// Import the Font Awesome library setup
import "./assets/icons/fontawesome";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
