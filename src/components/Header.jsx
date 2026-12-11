import { useState } from 'react'

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="bg-slate-950 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                <a href="#" className="text-2xl font-bold tracking-wide">PULSE<span className="text-blue-400">.</span></a>
                {/* Menú para PC */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#producto" className="hover:text-blue-400 transition">Producto</a>
                    <a href="#caracteristicas" className="hover:text-blue-400 transition">Características</a>
                    <a href="#opiniones" className="hover:text-blue-400 transition">Opiniones</a>
                </nav>
                {/* Botón para abrir las secciones en móvil */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-2xl hover:text-blue-400 focus:outline-none"
                    aria-label="Abrir o cerrar menú"
                    aria-expanded={menuOpen}
                >{menuOpen ? '✕' : '☰'}</button>
            </div>
            {/* Menú desplegable para móvil */}
            {menuOpen && (
                <nav className="md:hidden flex flex-col gap-4 px-6 pb-5">
                    <a href="#producto" onClick={() => setMenuOpen(false)}>Producto</a>
                    <a href="#caracteristicas" onClick={() => setMenuOpen(false)}>Características</a>
                    <a href="#opiniones" onClick={() => setMenuOpen(false)}>Opiniones</a>
                </nav>
            )}
        </header>
    )
}

export default Header;