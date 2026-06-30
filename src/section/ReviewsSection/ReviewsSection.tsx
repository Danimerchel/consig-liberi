import styles from './ReviewsSection.module.scss'

type ReviewCard = {
  id: number
  title: string
  subtitle: string
  messageA: string
  messageB: string
}

const reviews: ReviewCard[] = [
  {
    id: 1,
    title: 'Atendimento rapido e eficiente',
    subtitle: 'Pagamento confirmado com sucesso!',
    messageA: 'Oi bom dia, obrigada por tudo',
    messageB: 'Muito obrigada pela confianca em nosso trabalho',
  },
  {
    id: 2,
    title: 'Proposta clara e objetiva',
    subtitle: 'Tudo resolvido com transparencia!',
    messageA: 'Oi boa tarde, como esta a proposta?',
    messageB: 'Ja foi pago, da uma olhada na conta',
  },
  {
    id: 3,
    title: 'Resultados que fazem a diferenca',
    subtitle: 'Mais tranquilidade e realizacao!',
    messageA: 'Perfeito, caiu certinho, obrigada!',
    messageB: 'Muito obrigada, fiquei muito feliz',
  },
]

function ReviewsSection() {
  return (
    <section
      className={`reviews ${styles.moduleScope}`}
      aria-label="Secao de avaliacoes"
    >
      <p className="reviews-badge">Avaliacoes</p>

      <h2>
        A confianca de quem ja
        <span>
          transformou <strong>sua vida financeira</strong>
        </span>
      </h2>

      <p className="reviews-subtitle">O que dizem os nossos clientes:</p>

      <button className="reviews-arrow left" type="button" aria-label="Anterior">
        &lt;
      </button>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.id}>
            <div className="quote-badge">"</div>

            <div className="chat-surface" aria-hidden="true">
              <p>{review.messageA}</p>
              <p>{review.messageB}</p>
            </div>

            <div className="review-copy">
              <h3>{review.title}</h3>
              <p>{review.subtitle}</p>
            </div>
          </article>
        ))}
      </div>

      <button className="reviews-arrow right" type="button" aria-label="Proximo">
        &gt;
      </button>

      <div className="reviews-dots" aria-hidden="true">
        <span className="active" />
        <span />
        <span />
        <span />
        <span />
      </div>

      <button className="reviews-cta" type="button">
        FACA UMA AVALIACAO
      </button>

      <p className="reviews-note">
        Sua opiniao ajuda outras pessoas a realizarem seus sonhos!
      </p>
    </section>
  )
}

export default ReviewsSection
