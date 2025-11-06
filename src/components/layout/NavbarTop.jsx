export default function NavbarTop(){
    return (
      <nav className="navbar navbar-expand-lg navbar-dark"
           style={{background: 'linear-gradient(90deg, var(--morado), var(--azul))'}}>
        <div className="container">
          <a className="navbar-brand fw-bold" href="#top">Jeshua</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                  data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Abrir menú">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#sobre-mi">Sobre mí</a></li>
              <li className="nav-item"><a className="nav-link" href="#proyectos">Proyectos</a></li>
              <li className="nav-item"><a className="nav-link" href="#blog">Blog</a></li>
              <li className="nav-item"><a className="nav-link" href="#contacto">Contacto</a></li>
            </ul>
          </div>
        </div>
      </nav>
    )
  }
  