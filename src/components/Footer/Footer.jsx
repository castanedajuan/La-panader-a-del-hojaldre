import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">🥐</span>
          <div>
            <p className="footer__name">La Panadería del Hojaldre</p>
            <p className="footer__slogan">Horneado con amor desde 2010</p>
          </div>
        </div>

        <nav className="footer__nav">
          <p className="footer__nav-title">Navegación</p>
          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>

        <div className="footer__contact">
          <p className="footer__nav-title">Contacto</p>
          <p>📍 Calle del Hojaldre 42, Medellín</p>
          <p>📞 320 745 8154</p>
          <p>✉ emanuelcamilo0914@gmail.com</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} La Panadería del Hojaldre · Juan Esteban Castañeda Lopez</p>
      </div>
    </footer>
  )
}
