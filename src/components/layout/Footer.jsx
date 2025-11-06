export default function Footer(){
    return (
      <footer className="py-4 border-top bg-white">
        <div className="container d-flex justify-content-between align-items-center">
          <small>© {new Date().getFullYear()} Jeshua</small>
          <a href="#top" className="link-icon">
            <i className="bi bi-arrow-up-circle"></i> Volver arriba
          </a>
        </div>
      </footer>
    )
  }
  