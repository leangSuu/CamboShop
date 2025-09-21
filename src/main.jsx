import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { BrowserRouter } from 'react-router-dom'
import AppRouter from './Routes/AppRouter.jsx'
import Nav from './components/Nav.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Nav />
      <AppRouter />
    </BrowserRouter>
  </StrictMode>,
)
