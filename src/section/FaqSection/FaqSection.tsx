import { useState } from 'react'
import styles from './FaqSection.module.scss'

type FaqItem = {
  question: string
  answer: string
}

const faqItems: FaqItem[] = [
  {
    question: 'Quais sao os tipos de credito disponiveis?',
    answer:
      'Trabalhamos com credito consignado, saque aniversario FGTS e opcoes para CLT, sempre com analise personalizada.',
  },
  {
    question: 'Qual a diferenca entre credito consignado, credito CLT e saque FGTS?',
    answer:
      'Cada modalidade possui regras de juros, prazo e garantia diferentes. Nosso time indica a melhor opcao para o seu perfil.',
  },
  {
    question: 'Quem pode contratar?',
    answer:
      'Atendemos aposentados, pensionistas, servidores publicos e trabalhadores CLT, conforme criterios de cada produto.',
  },
  {
    question: 'Quais documentos sao necessarios para a contratacao?',
    answer:
      'Normalmente solicitamos documento com foto, CPF, comprovante de residencia e dados bancarios para analise.',
  },
  {
    question: 'Como funciona o processo de contratacao?',
    answer:
      'Voce simula, recebe a proposta, envia os documentos e acompanha a aprovacao com suporte do inicio ao fim.',
  },
  {
    question: 'Posso simular sem compromisso?',
    answer:
      'Sim. A simulacao e gratuita e sem obrigacao de contratar.',
  },
  {
    question: 'Tem cobranca antecipada?',
    answer:
      'Nao. Nenhuma taxa deve ser paga antes da liberacao do credito.',
  },
  {
    question: 'Posso contratar mesmo ja tendo outro emprestimo?',
    answer:
      'Em muitos casos, sim. A disponibilidade depende da sua margem e da analise de credito.',
  },
  {
    question: 'Preciso ter nome limpo para contratar?',
    answer:
      'Depende da modalidade. Em alguns produtos, e possivel contratar mesmo com restricao.',
  },
  {
    question: 'Qual e o prazo para o dinheiro cair na conta apos a contratacao?',
    answer:
      'Apos aprovacao final, a liberacao costuma ocorrer em ate 24 horas uteis, variando por banco parceiro.',
  },
]

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <section className={`faq ${styles.moduleScope}`} aria-label="Duvidas frequentes">
      <p className="faq-badge">Duvidas Frequentes</p>

      <h2>
        Duvidas <span>Frequentes</span>
      </h2>

      <p className="faq-subtitle">
        Tire suas duvidas sobre nossos tipos de credito e quem pode contratar.
      </p>

      <div className="faq-list">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index

          return (
            <article
              key={item.question}
              className={`faq-item ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span className="faq-icon" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{item.question}</span>
                <span className="faq-chevron" aria-hidden="true">
                  {isOpen ? '-' : '+'}
                </span>
              </button>

              {isOpen ? <p className="faq-answer">{item.answer}</p> : null}
            </article>
          )
        })}
      </div>

      <div className="faq-cta">
        <div className="faq-cta-icon" aria-hidden="true">
          WA
        </div>
        <div className="faq-cta-copy">
          <p>Ainda ficou com duvidas?</p>
          <span>Fale com um especialista pelo WhatsApp</span>
        </div>
        <button type="button" className="faq-cta-button">
          FALAR PELO WHATSAPP
        </button>
      </div>
    </section>
  )
}

export default FaqSection
