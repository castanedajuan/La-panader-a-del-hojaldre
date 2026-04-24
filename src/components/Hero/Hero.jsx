import { Link } from 'react-router-dom'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="container hero__content">
        <p className="hero__eyebrow">Artesanal · Horneado a diario</p>
        <h1 className="hero__title">
          El sabor auténtico<br />del hojaldre perfecto
        </h1>
        <p className="hero__desc">
          Elaboramos cada pieza con ingredientes seleccionados y técnicas
          tradicionales de repostería europea. Descubre nuestra colección.
        </p>
        <div className="hero__ctas">
          <Link to="/catalogo" className="btn btn-primary">Ver catálogo</Link>
          <Link to="/contacto" className="btn btn-secondary hero__btn-outline">Contáctanos</Link>
        </div>
      </div>

      <div className="hero__badges">
        {[
          { icon: '🌾', label: 'Ingredientes naturales' },
          { icon: '🔥', label: 'Horneado fresco' },
          { icon: '🚚', label: 'Entrega a domicilio' },
        ].map(b => (
          <div key={b.label} className="hero__badge">
            <span>{b.icon}</span>
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
