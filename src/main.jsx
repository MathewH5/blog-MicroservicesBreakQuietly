import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"
import "./index.css"

const base = import.meta.env.BASE_URL

// Mantém os links antigos com hash funcionando após a migração.
function redirectLegacyArticle() {
  if (/^#\/microservices-break-quietly\/?$/.test(window.location.hash)) {
    window.location.replace(base + "microservices-break-quietly/" + window.location.search)
    return true
  }
  return false
}

window.addEventListener("hashchange", redirectLegacyArticle)
if (!redirectLegacyArticle()) {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}
