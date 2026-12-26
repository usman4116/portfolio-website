import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { getPage } from './data/site.js'
import './style.css'

const root = document.getElementById('root')
const page = getPage(location.pathname)
if (page) {
  const app = <App page={page} />
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
