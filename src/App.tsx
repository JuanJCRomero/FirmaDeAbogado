import Hero from './components/Hero';
import About from './components/About';
import Values from './components/Values';
import PracticeAreas from './components/PracticeAreas';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Values />
      <PracticeAreas />
      <Contact />
    </div>
  );
}

export default App;
