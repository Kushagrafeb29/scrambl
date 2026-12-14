import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import { IS_CRAZYGAMES } from './utils/buildTarget'
import { initCrazyGames } from './utils/crazygames'
import './crazygames.css'

// CrazyGames: no URL routing inside their iframe, and first-time players land straight in Level 1
const firstVisit = IS_CRAZYGAMES && localStorage.getItem('scrambl_level') === null
const Router = IS_CRAZYGAMES ? MemoryRouter : BrowserRouter
const routerProps = IS_CRAZYGAMES ? { initialEntries: [firstVisit ? '/play' : '/'] } : {}
if (IS_CRAZYGAMES) document.body.classList.add('cg')

const start = () => createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router {...routerProps}>
      <AuthProvider>
        <HelmetProvider>
          <App />
        </HelmetProvider>
      </AuthProvider>
    </Router>
  </StrictMode>,
)

if (IS_CRAZYGAMES) initCrazyGames().then(start)
else start()
