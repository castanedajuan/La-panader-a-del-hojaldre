import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import Cart from '../Cart/Cart'
import './Navbar.css'

export default function Navbar() {
  const { totalItems } = useCart()
  const [cartOpen,   setCartOpen]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <NavLink to="/" className="navbar__brand">
            <span className="navbar__logo">🥐</span>
            <div>
              <span className="navbar__name">La Panadería</span>
              <span className="navbar__tagline">del Hojaldre</span>
            </div>
          </NavLink>

          <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
            <NavLink to="/"         className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setMenuOpen(false)}>Inicio</NavLink>
            <NavLink to="/catalogo" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setMenuOpen(false)}>Catálogo</NavLink>
            <NavLink to="/contacto" className={({ isActive }) => isActive ? 'active' : ''} onClick={() => setMenuOpen(false)}>Contacto</NavLink>
          </nav>

          <div className="navbar__actions">
            <button className="navbar__cart-btn" onClick={() => setCartOpen(true)} aria-label="Abrir carrito">
              🛒
              {totalItems > 0 && <span className="navbar__badge">{totalItems}</span>}
            </button>
            <button
              className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Menú"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
