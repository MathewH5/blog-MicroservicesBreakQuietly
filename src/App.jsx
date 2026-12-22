import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import MicroservicesBreakQuietly from "./articles/microservices-break-quietly/page"

const base = import.meta.env.BASE_URL

function ArticlePage() {
  return (
    <>
      <nav className="article-return" aria-label="Navegação do artigo">
        <a href={base}>← Voltar aos artigos</a>
      </nav>
      <MicroservicesBreakQuietly />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={base.replace(/\/$/, "") || "/"}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/microservices-break-quietly" element={<ArticlePage />} />
      </Routes>
    </BrowserRouter>
  )
}
