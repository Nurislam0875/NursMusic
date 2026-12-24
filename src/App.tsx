import Benefits from './components/Benefits'
import Categories from './components/Categories'
import FeaturedProducts from './components/FeaturedProducts'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <Benefits />
      </main>
      <Footer />
    </div>
  )
}

export default App