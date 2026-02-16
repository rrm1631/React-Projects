
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Footer from './components/Footer'
import Skills from './components/Skills'
import Project from './components/Project'
import Contact from './components/Contact'

function App() {


  return (
      <div className='min-h-screen text-white overflow-hidden'> 
        <Navbar/>
        <Hero/>
        <About/>
        <Skills/>
        <Project/>
        <Contact/>
        <Footer/>
      </div>
  )
}

export default App  
