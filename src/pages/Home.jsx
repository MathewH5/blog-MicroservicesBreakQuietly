import avatar from "../assets/avatar.png"
import "./Home.css"

const base = import.meta.env.BASE_URL
const article = {
  title: "Microserviços quebram em silêncio",
  description: "Como pequenas mudanças de contrato podem derrubar sistemas distribuídos — e por que evoluir APIs exige mais do que um deploy bem-sucedido.",
  href: base + "microservices-break-quietly/",
  image: base + "images/microservices-break-quietly.jpg",
  updated: "15 de março de 2026",
  tags: ["Arquitetura", "Microsserviços", "Sistemas distribuídos"],
}

export default function Home() {
  return (
    <div className="engineering-home">
      <a className="eh-skip" href="#artigos">Ir para os artigos</a>
      <header className="eh-header" id="inicio">
        <div className="eh-shell eh-header-inner">
          <a className="eh-brand" href={base}>
            <span className="eh-monogram" aria-hidden="true">MH<span>.</span></span>
            <span className="eh-brand-name">Matheos Hanna <small>Blog técnico</small></span>
          </a>
          <nav aria-label="Navegação principal" className="eh-nav">
            <a href="#artigos">Artigos</a>
            <a href="#sobre">Sobre</a>
            <a href="https://github.com/MathewH5" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main className="eh-shell">
        <section className="eh-intro" aria-labelledby="intro-title">
          <div className="eh-hero-copy">
            <div className="eh-eyebrow"><span aria-hidden="true" /> Engenharia de software</div>
            <h1 id="intro-title">Além do<br /> código<span>.</span></h1>
            <p>Reflexões sobre arquitetura, desenvolvimento backend e sistemas distribuídos. Um espaço para entender como a tecnologia funciona — e por que as decisões técnicas importam.</p>
            <a className="eh-text-link" href="#artigos">Explorar artigos <span aria-hidden="true">↓</span></a>
          </div>
          <aside className="eh-profile" aria-label="Sobre o autor">
            <img src={avatar} alt="Matheos Hanna" width="80" height="80" />
            <div>
              <span className="eh-kicker">Escrito por</span>
              <strong>Matheos Hanna</strong>
              <p>Engenharia de Software<br />Tecnologia e Negócios</p>
              <a href="#sobre">Conheça o autor <span aria-hidden="true">↗</span></a>
            </div>
          </aside>
        </section>

        <section id="artigos" aria-labelledby="articles-title" className="eh-articles">
          <div className="eh-section-heading">
            <h2 id="articles-title">Artigos</h2>
            <p>Conhecimento técnico, com contexto e profundidade.</p>
          </div>
          <article className="eh-feature">
            <a className="eh-cover" href={article.href} aria-label={`Ler ${article.title}`}>
              <img src={article.image} alt="" width="1199" height="675" />
            </a>
            <div className="eh-feature-copy">
              <div className="eh-tags">{article.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <h3><a href={article.href}>{article.title}</a></h3>
              <p>{article.description}</p>
              <time dateTime="2026-03-15">Atualizado em {article.updated}</time>
              <a className="eh-read" href={article.href}>Ler artigo <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </section>

        <section id="sobre" className="eh-about" aria-labelledby="about-title">
          <div>
            <div className="eh-eyebrow"><span aria-hidden="true" /> Sobre o autor</div>
            <h2 id="about-title">Prazer, sou Mathew.</h2>
          </div>
          <div>
            <p>Sou formado em Ciência da Computação e atuo com engenharia de software, especialmente no desenvolvimento backend, arquitetura de sistemas e soluções em nuvem.</p>
            <p>Criei este espaço para compartilhar aprendizados, explorar desafios reais de engenharia e refletir sobre a conexão entre tecnologia e negócios.</p>
            <a className="eh-text-link" href="https://github.com/MathewH5" target="_blank" rel="noreferrer">Meus projetos no GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="eh-footer">
        <div className="eh-shell eh-footer-inner">
          <span>Matheos Hanna <span className="eh-muted">· Blog técnico</span></span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>
    </div>
  )
}
