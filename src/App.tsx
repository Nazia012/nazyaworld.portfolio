import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navigation from './components/Navigation';
import DeveloperPortfolio from './pages/DeveloperPortfolio';
import CreativePortfolio from './pages/CreativePortfolio';

function AppContent() {
  const { mode } = useTheme();

  return (
    <div className={`min-h-screen selection:bg-[var(--accent-color)] selection:text-white pb-32 transition-colors duration-1000 ${mode === 'beyond' ? 'beyond-mode' : ''}`}>
      <Navigation />
      {mode === 'work' ? <DeveloperPortfolio /> : <CreativePortfolio />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
