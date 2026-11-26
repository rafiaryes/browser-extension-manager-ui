import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'primeicons/primeicons.css'
import 'primereact/resources/themes/lara-dark-blue/theme.css'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { ExtensionProvider } from './context/ExtensionContext'
import { PrimeReactProvider } from 'primereact/api'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider>
      <ThemeProvider>
        <ExtensionProvider>
          <App />
        </ExtensionProvider>
      </ThemeProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
