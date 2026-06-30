import styles from './HeroPrime.module.scss'

function HeroPrime() {
  return (
    <section
      className={`hero-prime ${styles.moduleScope}`}
      aria-label="Apresentacao da Liberi"
    >
      <div className="hero-content">
        <p className="hero-badge">
          <img src="/star.png" alt="" aria-hidden="true" />
          <span>10 anos de história</span>
        </p>

        <h1>
          <span className="title-line">Transformamos sua</span>
          <span className="title-line text-green">necessidade em</span>
          <span className="title-line text-orange">solução financeira</span>
        </h1>

        <span className="hero-divider" aria-hidden="true" />

        <p className="hero-description">
          A Liberi Soluções Financeiras nasceu com o propósito de transformar
          necessidades em oportunidades inteligentes.
        </p>

        <div className="hero-points">
          <article>
            <img src="/transparencia.png" alt="Transparência" />
            <p>
              Transparência, segurança
              <br />
              e credibilidade em cada
              <br />
              etapa.
            </p>
          </article>
          <article>
            <img src="/solucoes.png" alt="Soluções personalizadas" />
            <p>
              Soluções personalizadas
              <br />
              para cada perfil
              <br />
              e objetivo.
            </p>
          </article>
          <article>
            <img src="/atendimento.png" alt="Atendimento humanizado" />
            <p>
              Atendimento humanizado
              <br />
              e foco na confiança que
              <br />
              construímos juntos.
            </p>
          </article>
        </div>

        <div className="hero-highlight" role="note" aria-label="Destaque">
          <div className="hero-highlight-icon">
            <img src="/trofeu.png" alt="Troféu" />
          </div>
          <div className="hero-highlight-content">
            <strong>
              Mais de 10 anos de experiência no mercado e centenas de clientes
              satisfeitos.
            </strong>
            <p>
              Nosso compromisso é com o futuro e a tranquilidade de cada
              cliente.
            </p>
          </div>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <img className="hero-photo" src="/foto1.png" alt="" />
      </div>
    </section>
  )
}

export default HeroPrime
