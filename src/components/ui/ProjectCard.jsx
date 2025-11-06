export default function ProjectCard({ titulo, desc, img, tech = [], link = '#' }){
    return (
      <div className="card h-100 shadow-sm card-border-lila">
        <img src={img} alt={`Vista previa del ${titulo}`} className="card-img-top" />
        <div className="card-body">
          <h5 className="card-title">{titulo}</h5>
          <p className="card-text">{desc}</p>
          <div className="mb-3 d-flex flex-wrap gap-2">
            {tech.map((t,i)=> <span className="badge badge-tech" key={i}>{t}</span>)}
          </div>
          <a className="btn btn-outline-primary link-icon" href={link} target="_blank" rel="noreferrer">
            <i className="bi bi-box-arrow-up-right"></i> Ver proyecto
          </a>
        </div>
      </div>
    )
  }
  