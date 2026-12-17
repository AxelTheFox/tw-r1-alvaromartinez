import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 px-4 sm:px-6 py-10 max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm tracking-widest uppercase">PULSE COLLECTION</span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">Pulse Watch Pro</h1>
          <p className="text-slate-500 mt-3">Tecnología, diseño y bienestar en tu muñeca.</p>
        </header>
        <section id='producto' className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          <Gallery />
          <ProductInfo />
        </section>
        <Specs />
        <Reviews />
      </main>
    </>
  )
}

export default App