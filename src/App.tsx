import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { GitHubStats } from './components/GitHubStats';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
          {/* Animated Glow Background Blobs */}
          <div className="bg-glow-container">
            <div className="bg-glow-blob" />
            <div className="bg-glow-blob" />
            <div className="bg-glow-blob" />
          </div>

          {/* Sticky Navigation Bar */}
          <Navbar />

          {/* Core Page Content */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <GitHubStats />
            <Certifications />
            <Contact />
          </main>

          {/* Floating Back-To-Top Control */}
          <BackToTop />

          {/* Footer Component */}
          <Footer />

          {/* Vercel Web Analytics */}
          <Analytics />
        </>
  );
}

export default App;
