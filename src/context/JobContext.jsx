import { createContext, useState, useEffect, useContext } from 'react';

const JobContext = createContext();

const MOCK_JOBS = [
  { id: 1, title: "Senior React Developer", company: "TechFlow", type: "Full-time", location: "Remote", salary: "₹120k - ₹150k", tags: ["React", "TypeScript"] },
  { id: 2, title: "UI/UX Designer", company: "Creative Studio", type: "Contract", location: "Indore, MP", salary: "₹8L - ₹12L", tags: ["Figma", "Motion"] },
  { id: 3, title: "Frontend Engineer", company: "NextGen SaaS", type: "Full-time", location: "Bangalore", salary: "₹18L - ₹25L", tags: ["Vue", "Tailwind"] },
  { id: 4, title: "Backend Architect", company: "DataSystems", type: "Full-time", location: "Remote", salary: "₹160k+", tags: ["Node.js", "AWS"] },
];

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('savedJobs');
    if (saved) setSavedJobs(JSON.parse(saved));
  }, []);

  const toggleSaveJob = (job) => {
    let newSaved;
    if (savedJobs.find(j => j.id === job.id)) {
      newSaved = savedJobs.filter(j => j.id !== job.id);
    } else {
      newSaved = [...savedJobs, job];
    }
    setSavedJobs(newSaved);
    localStorage.setItem('savedJobs', JSON.stringify(newSaved));
  };

  return (
    <JobContext.Provider value={{ jobs, savedJobs, toggleSaveJob }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);