import styles from './Footer.module.scss'

const usefulLinks = [
  'Bancos parceiros',
  'Avaliacoes',
  'Duvidas Frequentes',
  'Simule agora',
  'Fale conosco',
  'Politica de Privacidade',
]

const socials = ['f', 'ig', 't', 'g', 'in', 'yt']

function Footer() {
  return (
    <footer
      className={`site-footer ${styles.moduleScope}`}
      aria-label="Rodape do site"
    >
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/logo-liberi.png" alt="Liberi Solucoes Financeiras" />
          <p>
            Ha 10 anos transformando necessidades em solucoes financeiras
            inteligentes, com transparencia, seguranca e atendimento humanizado.
          </p>
          <strong>Seu objetivo, nossa prioridade.</strong>
        </div>

        <div className="footer-contact">
          <h3>Fale conosco</h3>
          <ul>
            <li>
              <span className="icon">C</span>
              <span>(11) 96449-0207</span>
            </li>
            <li>
              <span className="icon">@</span>
              <span>credito@liberisolucoesfinanceiras.com.br</span>
            </li>
            <li>
              <span className="icon">P</span>
              <span>Rua Joao Rossi, 378 - Guarulhos/SP</span>
            </li>
          </ul>
        </div>

        <div className="footer-social">
          <h3>Acesse nossas redes sociais</h3>
          <div className="social-grid">
            {socials.map((social) => (
              <a key={social} href="#" aria-label={`Rede social ${social}`}>
                {social}
              </a>
            ))}
          </div>

          <div className="safety-card">
            <span className="icon">S</span>
            <div>
              <p>Atendimento seguro e confiavel</p>
              <small>
                Seus dados protegidos com total privacidade e seguranca.
              </small>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-middle">
        <div className="address-card">
          <span className="icon">L</span>
          <div>
            <p>Endereco</p>
            <small>Rua Joao Rossi, 378 - Guarulhos/SP</small>
          </div>
        </div>

        <div className="links-card">
          <h4>Links uteis</h4>
          <ul>
            {usefulLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="help-card">
          <h4>Precisando de ajuda?</h4>
          <p>
            Fale com um especialista agora mesmo e encontre a melhor solucao para
            voce.
          </p>
          <button type="button">FALAR PELO WHATSAPP</button>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          2025 Liberi Solucoes Financeiras - CNPJ: 34.727.427/0001-08
        </span>
        <small>Desenvolvido por Daniela Marochi Camazano</small>
      </div>
    </footer>
  )
}

export default Footer
