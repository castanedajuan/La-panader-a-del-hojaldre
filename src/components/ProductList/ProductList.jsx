import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

export default function ProductList({ products, onOpenDetail }) {
  if (products.length === 0) {
    return (
      <div className="product-list__empty">
        <span>🍽️</span>
        <p>No encontramos productos con ese criterio.</p>
      </div>
    )
  }

  return (
    <ul className="product-list">
      {products.map(p => (
        <li key={p.id}>
          <ProductCard product={p} onOpenDetail={onOpenDetail} />
        </li>
      ))}
    </ul>
  )
}
