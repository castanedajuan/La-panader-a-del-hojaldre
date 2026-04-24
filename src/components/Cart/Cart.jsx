import { useCart } from '../../context/CartContext'
import './Cart.css'

export default function Cart({ isOpen, onClose }) {
  const { items, totalItems, totalPrice, remove, increment, decrement, clear } = useCart()

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={onClose} />}

      <aside className={`cart ${isOpen ? 'cart--open' : ''}`} aria-label="Carrito de compras">
        <div className="cart__header">
          <h2 className="cart__title">🛒 Carrito ({totalItems})</h2>
          <button className="cart__close" onClick={onClose} aria-label="Cerrar carrito">✕</button>
        </div>

        {items.length === 0 ? (
          <div className="cart__empty">
            <span>🥐</span>
            <p>Tu carrito está vacío</p>
            <small>Agrega productos desde el catálogo</small>
          </div>
        ) : (
          <>
            <ul className="cart__list">
              {items.map(item => (
                <li key={item.id} className="cart__item">
                  <img src={item.image} alt={item.name} className="cart__item-img" />
                  <div className="cart__item-info">
                    <p className="cart__item-name">{item.name}</p>
                    <p className="cart__item-price">${(item.price * item.qty).toFixed(2)}</p>
                    <div className="cart__item-qty">
                      <button onClick={() => decrement(item.id)} aria-label="Disminuir">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increment(item.id)} aria-label="Aumentar">+</button>
                    </div>
                  </div>
                  <button
                    className="cart__item-remove"
                    onClick={() => remove(item.id)}
                    aria-label={`Eliminar ${item.name}`}
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart__footer">
              <div className="cart__total">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <button className="btn btn-primary cart__checkout">
                Finalizar pedido
              </button>
              <button className="cart__clear" onClick={clear}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
