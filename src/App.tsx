import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {EducationModelSection} from './components/EducationModelSection';
import {ProgramsSection} from './components/ProgramsSection';
import {ResultsAndStoriesSection} from './components/ResultsAndStoriesSection';
import {BranchesSection} from './components/BranchesSection';
import {RegistrationSection} from './components/RegistrationSection';
import {Footer} from './components/Footer';
import {MotionConfig} from 'motion/react';
import {ScrollTopButton} from './components/ScrollTopButton';
import {WelcomePopup} from './components/WelcomePopup';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');

  const scrollToRegistration = () => {
    const target = document.getElementById('kayit');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectProgram = (programTitle: string) => {
    setSelectedProgram(programTitle);
    scrollToRegistration();
  };

  const handleSelectBranch = (branchName: string) => {
    setSelectedBranch(branchName);
    scrollToRegistration();
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-slate-900">
      <Navbar onSelectCta={scrollToRegistration} />
      <WelcomePopup onStartRegistration={scrollToRegistration} />
      <ScrollTopButton />
      <main className="flex-1">
        <HeroSection onStartRegistration={scrollToRegistration} />
        <EducationModelSection />
        <ProgramsSection onSelectProgramForForm={handleSelectProgram} />
        <ResultsAndStoriesSection />
        <BranchesSection onSelectBranchForForm={handleSelectBranch} />
        <RegistrationSection
          selectedProgram={selectedProgram}
          selectedBranch={selectedBranch}
        />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}
