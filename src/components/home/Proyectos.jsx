import SectionTitle from '../ui/SectionTitle.jsx'
import ProjectCard from '../ui/ProjectCard.jsx'
import { PROJECTS } from '../../data/proyects.js' // ojo: tu archivo se llama "proyects.js"

export default function Proyectos(){
  return (
    <section id="proyectos" className="section bg-white">
      <div className="container">
        <SectionTitle>Proyectos</SectionTitle>
        <div className="row g-4">
          {PROJECTS.map((p, i)=> (
            <div className="col-md-6" key={i}>
              <ProjectCard {...p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
