import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import CustomCursor from './components/shared/CustomCursor';
import { JobProvider } from './context/JobContext';

function App() {
  const location = useLocation();

  return (
    <JobProvider>
      {/* Added 'flex flex-col' to handle footer positioning */}
      <div className="min-h-screen bg-slate-50 selection:bg-primary-100 selection:text-primary-700 font-sans flex flex-col">
        <CustomCursor />
        <Navbar />
        
        {/* 'flex-grow' pushes the footer down if content is short */}
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              {/* Add more routes here later, e.g., <Route path="/jobs/:id" element={<JobDetails />} /> */}
            </Routes>
          </AnimatePresence>
        </div>

        {/* --- Footer Added Here --- */}
        <footer className="w-full py-6 text-center text-slate-500 text-sm border-t border-slate-200 bg-white/50 backdrop-blur-sm">
            <p>
              Designed by <span className="font-bold text-primary-600">Harshit Rajoriya</span>
            </p>
        </footer>

      </div>
    </JobProvider>
  );
}

export default App;