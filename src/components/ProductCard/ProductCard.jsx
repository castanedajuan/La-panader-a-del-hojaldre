import { useCart } from '../../context/CartContext'
import { FALLBACK_IMG } from '../../services/api'
import './ProductCard.css'

export default function ProductCard({ product, onOpenDetail }) {
  const { add, items } = useCart()
  const inCart = items.some(i => i.id === product.id)

  return (
    <article className="product-card" onClick={() => onOpenDetail(product.id)}>
      <div className="product-card__img-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="product-card__img"
          onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG }}
        />
        <span className="product-card__rating">⭐ {product.rating}</span>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price.toFixed(2)}</p>

        <button
          className={`product-card__btn ${inCart ? 'product-card__btn--added' : ''}`}
          onClick={e => { e.stopPropagation(); add(product) }}
          aria-label={`Añadir ${product.name} al carrito`}
        >
          {inCart ? '✓ En el carrito' : '+ Añadir al carrito'}
        </button>
      </div>
    </article>
  )
}
