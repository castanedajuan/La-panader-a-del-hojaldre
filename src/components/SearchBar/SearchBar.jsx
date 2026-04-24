import './SearchBar.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="searchbar">
      <span className="searchbar__icon">🔍</span>
      <input
        type="text"
        className="searchbar__input"
        placeholder="Buscar productos…"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Buscar productos"
      />
      {value && (
        <button className="searchbar__clear" onClick={() => onChange('')} aria-label="Limpiar búsqueda">
          ✕
        </button>
      )}
    </div>
  )
}
