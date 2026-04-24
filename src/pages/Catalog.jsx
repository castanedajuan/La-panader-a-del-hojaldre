import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import SearchBar from '../components/SearchBar/SearchBar'
import CategoryFilter from '../components/CategoryFilter/CategoryFilter'
import ProductList from '../components/ProductList/ProductList'
import ProductModal from '../components/ProductModal/ProductModal'
import Loader from '../components/Loader/Loader'
import './Catalog.css'

export default function Catalog() {
  const { products, loading, error, category, setCategory, query, setQuery } = useProducts()
  const [selectedId, setSelectedId] = useState(null)

  const handleCategoryChange = (cat) => {
    setQuery('')
    setCategory(cat)
  }

  return (
    <section className="catalog">
      <div className="catalog__banner">
        <div className="container">
          <h1 className="catalog__title">Nuestro Catálogo</h1>
          <p className="catalog__subtitle">Explora toda nuestra selección artesanal</p>
        </div>
      </div>

      <div className="container catalog__body">
        <div className="catalog__controls">
          <SearchBar value={query} onChange={setQuery} />
          {!query && (
            <CategoryFilter active={category} onChange={handleCategoryChange} />
          )}
        </div>

        {error && (
          <div className="catalog__error">
            ⚠ {error} — <button onClick={() => setQuery(query)}>Reintentar</button>
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <>
            <p className="catalog__count">
              {products.length} {products.length === 1 ? 'producto' : 'productos'} encontrados
            </p>
            <ProductList products={products} onOpenDetail={setSelectedId} />
          </>
        )}
      </div>

      <ProductModal mealId={selectedId} onClose={() => setSelectedId(null)} />
    </section>
  )
}
