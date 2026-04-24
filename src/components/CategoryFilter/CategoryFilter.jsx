import { BAKERY_CATEGORIES } from '../../services/api'
import './CategoryFilter.css'

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="cat-filter" role="tablist" aria-label="Filtrar por categoría">
      {BAKERY_CATEGORIES.map(cat => (
        <button
          key={cat.id}
          role="tab"
          aria-selected={active === cat.id}
          className={`cat-filter__btn ${active === cat.id ? 'cat-filter__btn--active' : ''}`}
          onClick={() => onChange(cat.id)}
        >
          <span>{cat.emoji}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  )
}
