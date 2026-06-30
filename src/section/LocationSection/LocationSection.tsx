import styles from './LocationSection.module.scss'

const contacts = [
  {
    title: 'Endereco',
    value: 'Rua Joao Rossi, 378 - Guarulhos/SP - CEP 07020-080',
    icon: 'P',
  },
  {
    title: 'Telefone',
    value: '(11) 96449-0207',
    icon: 'T',
  },
  {
    title: 'E-mail',
    value: 'credito@liberisolucoesfinanceiras.com.br',
    icon: '@',
  },
  {
    title: 'Horario de atendimento',
    value: 'Segunda a Sexta: 08h as 18h | Sabado: 08h as 12h',
    icon: 'H',
  },
]

function LocationSection() {
  return (
    <section
      className={`location ${styles.moduleScope}`}
      aria-label="Secao de localizacao"
    >
      <p className="location-badge">Onde me encontrar</p>

      <h2>
        Estamos aqui para <span>te ajudar</span>
        <br />
        fale com a gente!
      </h2>

      <p className="location-subtitle">
        Visite nosso escritorio ou entre em contato pelos nossos canais de
        atendimento. Sera um prazer te receber!
      </p>

      <div className="location-content">
        <aside className="location-card">
          {contacts.map((item) => (
            <article key={item.title} className="contact-item">
              <span className="contact-icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.value}</p>
              </div>
            </article>
          ))}

          <button type="button" className="location-whatsapp">
            FALAR PELO WHATSAPP
          </button>
        </aside>

        <div className="location-map-area">
          <div className="map-frame" aria-hidden="true">
            <div className="map-grid" />
            <div className="map-road road-a" />
            <div className="map-road road-b" />
            <div className="map-pin" />
            <div className="map-label">
              <strong>Liberi Solucoes Financeiras</strong>
              <p>Rua Joao Rossi, 378 - Guarulhos/SP</p>
            </div>
          </div>

          <div className="location-note">
            <span className="leaf" aria-hidden="true">
              L
            </span>
            <div>
              <strong>Facil acesso e estacionamento no local.</strong>
              <p>Conforto e praticidade para te atender melhor!</p>
            </div>
            <span className="car" aria-hidden="true">
              C
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationSection
