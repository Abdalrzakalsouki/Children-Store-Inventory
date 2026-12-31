import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../assets/fonts/fonts.css'
import '../styles/tokens.css'
import '../styles/base.css'
import { Gallery } from './Gallery.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
)
