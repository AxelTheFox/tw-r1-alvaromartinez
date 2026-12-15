function Specs() {
    const specifications = [
        { name: 'Modelo', value: 'Pulse Watch Series 10' },
        { name: 'Tamaños', value: '42 mm y 46 mm' },
        { name: 'Pantalla', value: 'AMOLED de alta resolución' },
        { name: 'Procesador', value: 'Snapdragon Wear Elite' },
        { name: 'Conectividad', value: 'Wi-Fi, Bluetooth, GPS y NFC para pagos' },
        { name: 'Resistencia al agua', value: 'Hasta 50 metros' },
        { name: 'Autonomía', value: 'Hasta 72 horas' },
        { name: 'Sistema Operativo', value: 'WearOS 7.1' }
    ]

    return (
        <section id="caracteristicas" className="mt-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Características técnicas</h2>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {specifications.map((spec, index) => (
                    <div key={spec.name} className={`flex justify-between gap-4 px-6 py-4 ${ index !== specifications.length - 1
                            ? 'border-b border-slate-100'
                            : ''
                    }`}>
                        <span className="font-medium text-slate-600">{spec.name}</span>
                        <span className="text-slate-900 text-right">{spec.value}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Specs;