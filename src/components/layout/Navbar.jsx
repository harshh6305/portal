import { Link } from 'react-router-dom';
import { Briefcase, User } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 interactive">
          <div className="p-2 bg-primary-600 rounded-lg">
            <Briefcase className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">JobPortal</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
          <Link to="/" className="hover:text-primary-600 transition-colors interactive">Find Jobs</Link>
          <Link to="/saved" className="hover:text-primary-600 transition-colors interactive">Saved Jobs</Link>
          <Link to="/companies" className="hover:text-primary-600 transition-colors interactive">Companies</Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden md:block text-sm font-medium text-slate-600 hover:text-primary-600 interactive">Sign In</Link>
          <Button>Post a Job</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;