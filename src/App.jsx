import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoiCalculator from './components/RoiCalculator';
import SecurityAndPricing from './components/SecurityAndPricing';
import AuditBooking from './components/AuditBooking';
import PortfolioBadge from './components/PortfolioBadge';

export default function App() {
  const [roiSnapshot, setRoiSnapshot] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('');

  return (
    <div className="min-h-screen bg-[#F3F4F8] text-zinc-950 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-50">
      <Navbar />
      <main>
        <Hero />
        <RoiCalculator onApplyRoi={setRoiSnapshot} />
        <SecurityAndPricing onSelectPlan={setSelectedPlan} />
      </main>
      <AuditBooking roiSnapshot={roiSnapshot} selectedPlan={selectedPlan} />
      <PortfolioBadge />
    </div>
  );
}
