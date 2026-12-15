import { useState } from 'react'

function ProductInfo() {
    const [selectedSize, setSelectedSize] = useState('46 mm')

    const sizes = ['42 mm', '46 mm']

    return (
        <section className="flex flex-col gap-5">
            <div>
                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">PRODUCTO DESTACADO</span>
                <h2 className="text-3xl font-bold text-slate-900 mt-4">Pulse Watch Series 10</h2>
                <div className="flex items-center gap-2 mt-3">
                    <span className="text-yellow-400 text-xl">★★★★★</span>
                    <span className="text-sm text-slate-500">4,8/5 · Valoración de clientes</span>
                </div>
            </div>
            <p className="text-3xl font-bold text-slate-900">449,00 €</p>
            <p className="text-slate-600 leading-relaxed">Descubre el Pulse Watch Series 10, con un diseño más fino,
            una pantalla Retina siempre activa y funciones avanzadas para controlar tu actividad física y tu salud.</p>
            {/* Selector de tamaño */}
            <div>
                <h3 className="font-semibold text-slate-800 mb-3">Tamaño</h3>
                <div className="flex gap-3">
                    {sizes.map((size) => (
                        <button key={size} onClick={() => setSelectedSize(size)}
                            className={`px-5 py-2 rounded-lg border transition hover:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                                selectedSize === size
                                    ? 'bg-blue-600 text-white border-blue-600'
                                    : 'bg-white text-slate-700 border-slate-300'
                            }`}
                            aria-pressed={selectedSize === size}
                        >{size}</button>
                    ))}
                </div>
            </div>

            <button className="bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 transition">Añadir al carrito</button>
            <p className="text-sm text-slate-500">Envío gratuito · Devoluciones disponibles</p>
        </section>
    )
}

export default ProductInfo
