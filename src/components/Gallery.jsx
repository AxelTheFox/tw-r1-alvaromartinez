import { useState } from 'react'

function Gallery() {
    const images = [
        { src: '/images/negro.jpg', alt: 'Pulse Watch Series 10 negro', color: 'Negro' },
        { src: '/images/plata.jpg', alt: 'Pulse Watch Series 10 plata', color: 'Plata' },
        { src: '/images/azul.jpg', alt: 'Pulse Watch Series 10 azul', color: 'Azul'}
    ]
    const [selectedImage, setSelectedImage] = useState(0)
    return (
        <section className="w-full">
            {/* Imagen principal */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
                <img src={images[selectedImage].src} alt={images[selectedImage].alt} className="w-full h-80 sm:h-96 object-contain rounded-xl" />
            </div>

            {/* Miniaturas */}
            <div className="flex justify-center gap-4 mt-5">
                {images.map((image, index) => (
                    <button
                        key={image.color}
                        onClick={() => setSelectedImage(index)}
                        className={`w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-xl border-2 p-2 transition
                        hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            selectedImage === index
                                ? 'border-blue-500'
                                : 'border-slate-200'
                        }`}
                        aria-label={`Ver Pulse Watch color ${image.color}`}
                        aria-pressed={selectedImage === index}
                    >
                        <img src={image.src} alt="" className="w-full h-full object-contain" />
                    </button>
                ))}
            </div>
            <p className="text-center text-sm text-slate-500 mt-3"> Color seleccionado: {images[selectedImage].color}</p>
        </section>
    )
}

export default Gallery