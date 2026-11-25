import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { ExtensionProvider } from './context/ExtensionContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ExtensionProvider>
        <App />
      </ExtensionProvider>
    </ThemeProvider>
  </StrictMode>,
)
