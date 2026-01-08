import { motion } from 'framer-motion';
import { MapPin, Clock, Bookmark, ArrowRight } from 'lucide-react';
import { useJobs } from '../../context/JobContext';

const JobCard = ({ job }) => {
  const { toggleSaveJob, savedJobs } = useJobs();
  const isSaved = savedJobs.some(j => j.id === job.id);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
      className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm transition-all interactive group relative"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
            {job.title}
          </h3>
          <p className="text-slate-500 font-medium text-sm">{job.company}</p>
        </div>
        <button 
          onClick={() => toggleSaveJob(job)}
          className={`p-2 rounded-full transition-colors interactive ${isSaved ? 'text-primary-600 bg-primary-50' : 'text-slate-400 hover:bg-slate-50'}`}
        >
          <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 text-xs font-medium text-slate-500">
        <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
          <MapPin size={14} /> {job.location}
        </span>
        <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
          <Clock size={14} /> {job.type}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {job.tags.map(tag => (
          <span key={tag} className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded border border-blue-100">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-50">
        <span className="font-bold text-slate-900">{job.salary}</span>
        <button className="text-primary-600 text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform interactive">
          View Details <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;