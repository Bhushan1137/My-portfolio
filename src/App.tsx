import { Navbar } from './components/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';
import { Scene3D } from './components/canvas/Scene3D';
import { LoadingScreen } from './components/LoadingScreen';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased relative selection:bg-primary/30 selection:text-primary-foreground">
      <Scene3D />
      <LoadingScreen />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
