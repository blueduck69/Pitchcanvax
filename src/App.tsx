import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import TemplateSelector from './pages/TemplateSelector';
import BoardEditor from './pages/BoardEditor';
import BoardsList from './pages/BoardsList';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function App() {
  return (
    <TooltipProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/builder" element={<TemplateSelector />} />
          <Route path="/new" element={<TemplateSelector />} />
          <Route path="/board/:id" element={<BoardEditor />} />
          <Route path="/boards" element={<BoardsList />} />
        </Routes>
      </Router>
    </TooltipProvider>
  );
}
