import styles from './HeroPrime.module.scss'

function HeroPrime() {
  return (
    <section
      className={`hero-prime ${styles.moduleScope}`}
      aria-label="Apresentacao da Liberi"
    >
      <div className="hero-content">
        <p className="hero-badge">10 anos de historia</p>

        <h1>
          Transformamos sua <span className="text-green">necessidade em</span>{' '}
          <span className="text-orange">solucao financeira.</span>
        </h1>

        <p className="hero-description">
          A Liberi Solucoes Financeiras nasceu com o proposito de transformar
          necessidades em oportunidades inteligentes.
        </p>

        <div className="hero-points">
          <article>
            <h3>Transparencia</h3>
            <p>Seguranca e credibilidade em cada etapa.</p>
          </article>
          <article>
            <h3>Solucoes personalizadas</h3>
            <p>Propostas para cada perfil e objetivo.</p>
          </article>
          <article>
            <h3>Atendimento humanizado</h3>
            <p>Foco total na confianca que construimos juntos.</p>
          </article>
        </div>

        <div className="hero-highlight" role="note" aria-label="Destaque">
          <strong>
            Mais de 10 anos de experiencia no mercado e centenas de clientes
            satisfeitos.
          </strong>
          <p>
            Nosso compromisso e com o futuro e a tranquilidade de cada cliente.
          </p>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <img className="hero-photo" src="/foto1.png" alt="" />
      </div>
    </section>
  )
}

export default HeroPrime
