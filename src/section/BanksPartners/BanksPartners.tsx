import styles from './BanksPartners.module.scss'

const banks = [
  { name: 'AMIGOZ', className: 'bank-amigoz' },
  { name: 'banrisul', className: 'bank-banrisul' },
  { name: 'bmg', className: 'bank-bmg' },
  { name: 'BRB', className: 'bank-brb' },
  { name: 'C6 BANK', className: 'bank-c6' },
  { name: 'Banco Daycoval', className: 'bank-daycoval' },
  { name: 'digio', className: 'bank-digio' },
  { name: 'FACTA', className: 'bank-facta' },
  { name: 'PicPay', className: 'bank-picpay' },
  { name: 'Safra', className: 'bank-safra' },
  { name: 'Santander', className: 'bank-santander' },
  { name: 'v8 digital', className: 'bank-v8' },
]

function BanksPartners() {
  return (
    <section
      className={`partners ${styles.moduleScope}`}
      aria-label="Secao bancos parceiros"
    >
      <p className="partners-badge">Parcerias que geram confianca</p>

      <h2>
        Escolha entre os nossos bancos parceiros
        <span>
          e encontre a <strong>melhor opcao</strong> para voce
        </span>
      </h2>

      <div className="partners-grid">
        {banks.map((bank) => (
          <article key={bank.name} className="partner-card" aria-label={bank.name}>
            <span className={bank.className}>{bank.name}</span>
          </article>
        ))}
      </div>

      <div className="partners-cta">
        <div className="partners-cta-copy">
          <p>Solucoes financeiras com as melhores instituicoes do mercado</p>
          <span>Compare, simule e escolha com seguranca.</span>
        </div>
        <button type="button">SIMULE AGORA</button>
      </div>
    </section>
  )
}

export default BanksPartners
