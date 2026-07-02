import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OriginSection from './components/OriginSection';
import VolcanicSection from './components/VolcanicSection';
import CoffeeIntroSection from './components/CoffeeIntroSection';
import CoffeeShowcaseSection from './components/CoffeeShowcaseSection';
import ProcessSection from './components/ProcessSection';
import FinalCTASection from './components/FinalCTASection';
import ParceriasPage from './components/ParceriasPage';
import './App.css';

/* ── Main landing page ── */
function HomePage() {
  return (
    <>
      <HeroSection />
      <OriginSection />
      <VolcanicSection />
      <CoffeeIntroSection />
      <CoffeeShowcaseSection />
      <ProcessSection />
      <FinalCTASection />
    </>
  );
}

/* ── App shell with routing ── */
function App() {
  return (
    <>
      {/* Navbar is shared across all routes */}
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/parcerias" element={<ParceriasPage />} />
      </Routes>
    </>
  );
}

export default App;
