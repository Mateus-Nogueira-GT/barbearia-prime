import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { business } from './data/business.js'

document.title = `${business.name} | ${business.city.split(',')[0]}`
document.querySelector('meta[name="description"]')?.setAttribute('content', business.seoDescription)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
