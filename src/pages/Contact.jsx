import { useState } from 'react'
import './Contact.css'

const INITIAL = { name: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const [form,     setForm]     = useState(INITIAL)
  const [errors,   setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())                          e.name    = 'El nombre es requerido'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    if (!form.subject.trim())                       e.subject = 'El asunto es requerido'
    if (form.message.trim().length < 20)            e.message = 'Mínimo 20 caracteres'
    return e
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n })
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
    setForm(INITIAL)
  }

  return (
    <section className="contact">
      <div className="contact__banner">
        <div className="container">
          <h1 className="contact__title">Contáctanos</h1>
          <p className="contact__subtitle">Estamos para atenderte</p>
        </div>
      </div>

      <div className="container contact__body">
        {/* Info cards */}
        <div className="contact__info">
          <h2 className="contact__info-title">Información de contacto</h2>

          {[
            { icon: '👤', label: 'Responsable',  value: 'Juan Esteban Castañeda Lopez' },
            { icon: '📞', label: 'Teléfono',      value: '320 745 8154' },
            { icon: '✉',  label: 'Email',         value: 'emanuelcamilo0914@gmail.com' },
            { icon: '📍', label: 'Dirección',     value: 'Calle del Hojaldre 42, Medellín' },
            { icon: '🕐', label: 'Horario',       value: 'Lun – Sáb: 6:00 AM – 7:00 PM' },
          ].map(item => (
            <div key={item.label} className="contact__info-item">
              <span className="contact__info-icon">{item.icon}</span>
              <div>
                <p className="contact__info-label">{item.label}</p>
                <p className="contact__info-value">{item.value}</p>
              </div>
            </div>
          ))}

          <div className="contact__map">
            <iframe
              title="Ubicación panadería"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253682.45317793168!2d-75.72164885!3d6.2441378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8468b17d5a01e3b1%3A0x4d1c81a2e4b6c5c1!2sMedell%C3%ADn%2C%20Antioquia!5e0!3m2!1ses!2sco!4v1714000000000"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Formulario */}
        <div className="contact__form-wrap">
          {submitted ? (
            <div className="contact__success">
              <span>✅</span>
              <h3>¡Mensaje enviado!</h3>
              <p>Gracias por contactarnos. Te responderemos a la brevedad posible.</p>
              <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <h2 className="contact__form-title">Envíanos un mensaje</h2>

              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="name">Nombre completo *</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="Tu nombre"
                    value={form.name} onChange={handleChange}
                    className={errors.name ? 'contact__input--error' : ''}
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>

                <div className="contact__field">
                  <label htmlFor="email">Correo electrónico *</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="tu@correo.com"
                    value={form.email} onChange={handleChange}
                    className={errors.email ? 'contact__input--error' : ''}
                  />
                  {errors.email && <span className="contact__error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    id="phone" name="phone" type="tel"
                    placeholder="3XX XXX XXXX"
                    value={form.phone} onChange={handleChange}
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="subject">Asunto *</label>
                  <input
                    id="subject" name="subject" type="text"
                    placeholder="¿En qué te podemos ayudar?"
                    value={form.subject} onChange={handleChange}
                    className={errors.subject ? 'contact__input--error' : ''}
                  />
                  {errors.subject && <span className="contact__error">{errors.subject}</span>}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="message">Mensaje *</label>
                <textarea
                  id="message" name="message" rows={5}
                  placeholder="Escribe tu mensaje aquí…"
                  value={form.message} onChange={handleChange}
                  className={errors.message ? 'contact__input--error' : ''}
                />
                {errors.message && <span className="contact__error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary contact__submit">
                Enviar mensaje →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
