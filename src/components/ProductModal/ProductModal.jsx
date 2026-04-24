import { useState, useEffect } from 'react'
import { fetchMealDetail, FALLBACK_IMG } from '../../services/api'
import { useCart } from '../../context/CartContext'
import Loader from '../Loader/Loader'
import './ProductModal.css'

export default function ProductModal({ mealId, onClose }) {
  const [detail,  setDetail]  = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const { add, items } = useCart()

  useEffect(() => {
    if (!mealId) return
    setLoading(true)
    setDetail(null)
    fetchMealDetail(mealId)
      .then(setDetail)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [mealId])

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!mealId) return null
  const inCart = detail && items.some(i => i.id === detail.id)

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Cerrar">✕</button>

        {loading && <Loader text="Cargando detalle…" />}
        {error   && <p className="modal__error">Error: {error}</p>}

        {detail && (
          <>
            <div className="modal__img-wrap">
              <img
                src={detail.image}
                alt={detail.name}
                className="modal__img"
                onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG }}
              />
              <span className="modal__rating">⭐ {detail.rating}</span>
            </div>

            <div className="modal__body">
              <p className="modal__meta">{detail.category} · {detail.area}</p>
              <h2 className="modal__name">{detail.name}</h2>
              <p className="modal__price">${detail.price.toFixed(2)}</p>

              <p className="modal__desc">{detail.instructions}</p>

              <div className="modal__ingredients">
                <h4>Ingredientes principales</h4>
                <ul>
                  {detail.ingredients.slice(0, 8).map(ing => (
                    <li key={ing}>
                      <span className="modal__dot" />
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`btn btn-primary modal__cta ${inCart ? 'modal__cta--added' : ''}`}
                onClick={() => add(detail)}
              >
                {inCart ? '✓ En el carrito' : '+ Añadir al carrito'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
