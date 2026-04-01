import Navbar from './Components/Navbar/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import Skills from './Pages/Skills';
import Resume from './Pages/Resume';
import Certificates from './Pages/Certificates';
import "./App";
function App() {
  return (
    <>
    
     <div className="animated-gradient overflow-hidden min-h-screen">
      
        <Navbar />
        <Home />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Certificates />
        <Contact />
     </div>
    
    
    </>
  )
}

export default App;