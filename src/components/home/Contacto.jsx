import { useState } from 'react'
import SectionTitle from '../ui/SectionTitle.jsx'

export default function Contacto(){
  const [validated, setValidated] = useState(false)

  const onSubmit = (e)=>{
    const form = e.currentTarget
    if (!form.checkValidity()){
      e.preventDefault()
      e.stopPropagation()
    }
    setValidated(true)
  }

  return (
    <section id="contacto" className="section">
      <div className="container">
        <SectionTitle>Contacto</SectionTitle>
        <div className="row g-4">
          <div className="col-lg-7">
            <form className={validated ? 'was-validated' : ''} onSubmit={onSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label"><i className="bi bi-person"></i> Nombre</label>
                <input id="nombre" className="form-control" placeholder="Tu nombre" required/>
                <div className="invalid-feedback">Por favor, escribe tu nombre.</div>
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label"><i className="bi bi-envelope"></i> Correo</label>
                <input id="email" type="email" className="form-control" placeholder="tucorreo@uv.mx" required/>
                <div className="invalid-feedback">Ingresa un correo válido.</div>
              </div>

              <div className="mb-3">
                <label htmlFor="mensaje" className="form-label"><i className="bi bi-chat-dots"></i> Mensaje</label>
                <textarea id="mensaje" rows={4} className="form-control" placeholder="¿En qué te puedo ayudar?" required/>
                <div className="invalid-feedback">Escribe un mensaje.</div>
              </div>

              <button type="submit" className="btn btn-primary">Enviar</button>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="p-4 bg-white rounded-3 border h-100">
              <h5>También puedes encontrarme</h5>
              <p className="mb-1"><i className="bi bi-geo-alt"></i> Veracruz, MX</p>
              <p className="mb-1"><i className="bi bi-envelope"></i> jeshua@example.com</p>
              <p className="mb-0"><i className="bi bi-link-45deg"></i> Portafolio / CV</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
