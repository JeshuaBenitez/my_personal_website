import SectionTitle from '../ui/SectionTitle.jsx'
import TagBadge from '../ui/TagBadge.jsx'
import { POSTS } from '../../data/posts.js'


export default function BlogList(){
  return (
    <section id="blog" className="section">
      <div className="container">
        <SectionTitle>Blog</SectionTitle>

        <div className="list-group">
          {POSTS.map(post => (
            <a key={post.slug} href={`#post-${post.slug}`}
               className="list-group-item list-group-item-action d-flex justify-content-between align-items-start">
              <div className="me-3">
                <h5 className="mb-1">{post.titulo}</h5>
                <small className="text-muted">
                  {new Date(post.fecha).toLocaleDateString('es-MX')}
                </small>
                <p className="mb-1 mt-1">{post.resumen}</p>
                <div className="d-flex flex-wrap gap-2">
                  {post.tags.map(tag => <TagBadge key={tag}>{tag}</TagBadge>)}
                </div>
              </div>
              <i className="bi bi-chevron-right"></i>
            </a>
          ))}
        </div>

        <div className="mt-4">
          {POSTS.map(post => (
            <article id={`post-${post.slug}`} key={post.slug} className="bg-white border rounded-3 p-4 mb-3">
              <h3 className="h4 mb-1">{post.titulo}</h3>
              <small className="text-muted d-block mb-3">
                {new Date(post.fecha).toLocaleDateString('es-MX')}
              </small>
              <p>
                {/* contenido de ejemplo; luego migramos a rutas con React Router */}
                Este es un ejemplo de entrada. Sustituye por tu contenido real.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
