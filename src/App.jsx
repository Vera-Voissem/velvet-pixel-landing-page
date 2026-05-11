import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Footer from './components/Footer'
import './styles/globals.css'

/**
 * App.jsx — The root component.
 *
 * Think of this as the "page layout shell." It imports every section
 * component and stacks them vertically. This pattern (one root component
 * that orchestrates sections) keeps things readable: you can see the
 * entire page structure at a glance here, and drill into any section
 * by opening its dedicated file.
 *
 * The <main> wrapper gives semantic meaning to screen readers and
 * search engines, signaling that everything inside is the primary content.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
      </main>
      <Footer />
    </>
  )
}
