import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import JobCard from '../components/shared/JobCard';
import { useJobs } from '../context/JobContext';
import Button from '../components/ui/Button';

const Home = () => {
  const { jobs } = useJobs();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      {/* Hero Section */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
        >
          Find your <span className="text-primary-600 relative inline-block">
            dream job
            <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
            </svg>
          </span> today.
        </motion.h1>
        <p className="text-slate-500 text-lg mb-8">
          Connecting the best talent with the best companies. 
          Browse thousands of job openings.
        </p>
        
        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 bg-white p-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="flex-1 flex items-center px-4 gap-3 border-b md:border-b-0 md:border-r border-slate-100 pb-3 md:pb-0">
            <Search className="text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Job title, keywords, or company" 
              className="w-full outline-none text-slate-700 placeholder:text-slate-400 interactive bg-transparent"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="md:w-auto w-full">
            <Button className="w-full justify-center">Find Jobs</Button>
          </div>
        </div>
      </div>

      {/* Grid Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Recommended Jobs</h2>
        <button className="flex items-center gap-2 text-slate-600 font-medium hover:text-primary-600 interactive px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors">
          <Filter size={18} /> Filters
        </button>
      </div>

      {/* Job Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <p className="text-slate-400 text-lg">No jobs found matching "{searchTerm}"</p>
            <button 
              onClick={() => setSearchTerm("")}
              className="text-primary-600 font-medium mt-2 hover:underline interactive"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Home;