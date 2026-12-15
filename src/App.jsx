import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 px-4 sm:px-6 py-10">
        <div className="max-w-2xl mx-auto">
          <span className="text-blue-600 font-semibold text-sm tracking-widest uppercase">PULSE COLLECTION</span>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Pulse Watch Pro</h1>
          <p className="text-slate-500 mb-8">Tecnología, diseño y salud en tu muñeca.</p>
          <div className="max-w-2xl">
            <Gallery />
            <ProductInfo />
            <Specs />
            <Reviews />
          </div>
        </div>
      </main>
    </>
  )
}

export default App