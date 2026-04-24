import './Loader.css'

export default function Loader({ text = 'Cargando productos…' }) {
  return (
    <div className="loader">
      <div className="loader__spinner" />
      <p className="loader__text">{text}</p>
    </div>
  )
}
