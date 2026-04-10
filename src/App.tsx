import { MainLayout } from "./layouts/MainLayout"
import { Navbar } from "./components/Navbar"
import { Hero } from "./sections/Hero"
import { FeaturedProject } from "./sections/FeaturedProject"
import { About } from "./sections/About"
import { ContactCTA } from "./sections/ContactCTA"
import { Skills } from "./sections/Skills"


function App() {
  return (
    <MainLayout>
      <Navbar />
      <Hero />
      <FeaturedProject />
      <About /> 
      <Skills />
      <ContactCTA />
    </MainLayout>
  )
}

export default App