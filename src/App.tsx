import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ToolsSection } from './components/ToolsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060913] text-slate-100">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ToolsSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
