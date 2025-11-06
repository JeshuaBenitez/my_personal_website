import NavbarTop from './components/layout/NavbarTop.jsx'
import Footer from './components/layout/Footer.jsx'
import SobreMi from './components/home/SobreMi.jsx'
import Proyectos from './components/home/Proyectos.jsx'
import BlogList from './components/blog/BlogList.jsx'
import Contacto from './components/home/Contacto.jsx'

export default function App(){
  return (
    <>
      <a id="top" />
      <NavbarTop />
      <main>
        <SobreMi />
        <Proyectos />
        <BlogList />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
