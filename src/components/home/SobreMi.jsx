import SectionTitle from '../ui/SectionTitle.jsx'
import fotoPerfil from '../../assets/Foto_de_perfil.jpg'

export default function SobreMi(){
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <SectionTitle>Sobre mí</SectionTitle>
        <div className="row align-items-center g-4">
          <div className="col-md-4">
            <img
              src={fotoPerfil}
              alt="Retrato o ilustración de Jeshua"
              className="img-fluid rounded-3 border"
            />
          </div>
          <div className="col-md-8">
            <p>
              Hola, soy <strong>Jeshua</strong>, estudiante de Ingeniería de Software en la UV.
              Aquí comparto mis proyectos y notas de aprendizaje (blog) mientras practico diseño accesible con React + Bootstrap.
            </p>
            <div>
              <a className="btn btn-primary" href="https://github.com/JeshuaBenitez" target="_blank" rel="noreferrer">
                <i className="bi bi-github"></i> GitHub
              </a>
              <a className="btn btn-outline-primary" href="https://www.linkedin.com/in/jeshua-benitez-69b734272/" target="_blank" rel="noreferrer">
                <i className="bi bi-linkedin"></i> LinkedIn
              </a>
              <a className="btn btn-outline-primary" href="https://www.instagram.com/_jeshua_benitez_/" target="_blank" rel="noreferrer">
                <i className="bi bi-instagram"></i> Instagram
              </a>
              <a className="btn btn-outline-primary" href="https://web.facebook.com/Jeshua.Beni/" target="_blank" rel="noreferrer">
                <i className="bi bi-facebook"></i> Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
