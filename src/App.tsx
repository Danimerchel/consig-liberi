import styles from './App.module.scss'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import HeroPrime from './section/HeroPrime/HeroPrime'
import BanksPartners from './section/BanksPartners/BanksPartners'
import ReviewsSection from './section/ReviewsSection/ReviewsSection'
import FaqSection from './section/FaqSection/FaqSection'
import LocationSection from './section/LocationSection/LocationSection'

function App() {
  return (
    <main className={`page ${styles.appScope}`}>
      <section className="first-screen">
        <Header />
        <HeroPrime />
      </section>
      <BanksPartners />
      <ReviewsSection />
      <FaqSection />
      <LocationSection />
      <Footer />
    </main>
  )
}

export default App
