import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { StoreProvider } from './lib/store.jsx'
import { CharacterSprite } from './components/Characters.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <BrowserRouter>
        <CharacterSprite />
        <App />
      </BrowserRouter>
    </StoreProvider>
  </StrictMode>,
)
