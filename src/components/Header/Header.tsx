import styles from './Header.module.scss'

function Header() {
  return (
    <header
      className={`site-header ${styles.moduleScope}`}
      aria-label="Cabecalho principal"
    >
      <a className="brand" href="#" aria-label="Liberi Solucoes Financeiras">
        <img className="brand-logo" src="/logo-liberi.png" alt="Liberi" />
      </a>

      <nav className="site-nav" aria-label="Navegacao principal">
        <a href="#">Bancos parceiros</a>
        <a href="#">Avaliações</a>
        <a href="#">Dúvidas Frequentes</a>
      </nav>

      <a className="header-contact" href="#">
        Fale conosco
      </a>
    </header>
  )
}

export default Header
