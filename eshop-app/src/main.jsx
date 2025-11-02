import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./App.css";
import { Provider } from 'react-redux'
import { store } from './store'
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap/dist/js/bootstrap.js"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"
import "../node_modules/@fortawesome/fontawesome-free/css/all.css"
import "../node_modules/@fortawesome/fontawesome-free/js/all.js"


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
    
  </StrictMode>,
)
