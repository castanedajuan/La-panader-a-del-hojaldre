import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero/Hero'
import ProductCard from '../components/ProductCard/ProductCard'
import ProductModal from '../components/ProductModal/ProductModal'
import Loader from '../components/Loader/Loader'
import { fetchByCategory } from '../services/api'

const FEATURES = [
  { icon: '🌾', title: 'Ingredientes naturales',  desc: 'Sin conservantes. Harina de trigo seleccionada y mantequilla pura.' },
  { icon: '👨‍🍳', title: 'Maestros pasteleros',    desc: 'Equipo formado en escuelas de repostería tradicional europea.' },
  { icon: '🔥', title: 'Horneado fresco diario',  desc: 'Producción desde las 4 AM para garantizar frescura total.' },
  { icon: '📦', title: 'Empaque artesanal',        desc: 'Cada pieza se empaca con cuidado para mantener su textura.' },
]

export default function Home() {
  const [featured,  setFeatured]  = useState([])
  const [loading,   setLoading]   = useState(true)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    fetchByCategory('hojaldre')
      .then(data => setFeatured(data.slice(0, 4)))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Hero />

      {/* Por qué elegirnos */}
      <section style={{ background: 'var(--color-bg-alt)', padding: '5rem 0' }}>
        <div className="container">
          <h2 className="section-title">¿Por qué elegirnos?</h2>
          <p className="section-subtitle">Cada detalle importa en nuestra panadería</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{
                background: 'var(--color-card)',
                borderRadius: 'var(--radius-md)',
                padding: '2rem 1.5rem',
                textAlign: 'center',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-sm)',
              }}>
                <span style={{ fontSize: '2.5rem' }}>{f.icon}</span>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-secondary)', margin: '0.75rem 0 0.5rem', fontSize: '1.1rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <h2 className="section-title">Productos destacados</h2>
          <p className="section-subtitle">Nuestros hojaldres artesanales — el alma de la panadería</p>

          {loading ? <Loader /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '1.5rem' }}>
              {featured.map(p => (
                <ProductCard key={p.id} product={p} onOpenDetail={setSelectedId} />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/catalogo" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.8rem 2rem' }}>
              Ver todo el catálogo →
            </Link>
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section style={{
        background: 'linear-gradient(135deg, var(--color-secondary), var(--color-primary-dark))',
        padding: '4rem 1.25rem',
        textAlign: 'center',
        color: '#fff',
      }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem,4vw,2.2rem)', marginBottom: '1rem' }}>
          ¿Tienes un evento especial?
        </h2>
        <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: '2rem', fontSize: '1.05rem' }}>
          Diseñamos pasteles y tortas personalizados para bodas, cumpleaños y celebraciones.
        </p>
        <Link to="/contacto" className="btn" style={{ background: 'var(--color-accent)', color: 'var(--color-secondary)', fontWeight: 700, fontSize: '1rem', padding: '0.85rem 2rem' }}>
          Solicitar pedido especial
        </Link>
      </section>

      <ProductModal mealId={selectedId} onClose={() => setSelectedId(null)} />
    </>
  )
}
