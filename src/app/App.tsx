import { PortfolioHero } from './components/PortfolioHero';
import { SkillsEducation } from './components/SkillsEducation';
import { SelectedWorks } from './components/SelectedWorks';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="size-full">
      <PortfolioHero />
      <SkillsEducation />
      <SelectedWorks />
      <Contact />
    </div>
  );
}