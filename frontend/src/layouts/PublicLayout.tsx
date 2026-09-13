import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Search, User, Menu, X } from 'lucide-react';
import ConsultationPopup from '../components/ConsultationPopup';

export default function PublicLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-brand-light sticky top-0 z-50 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight text-brand-dark flex items-center gap-2">
              <span className="w-6 h-6 bg-brand-dark rounded-sm inline-block"></span>
              Ambey Properties
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            <Link to="/" className="text-sm font-semibold hover:text-brand-gray transition-colors">Home</Link>
            <Link to="/properties" className="text-sm font-semibold hover:text-brand-gray transition-colors">Service</Link>
            <Link to="/projects" className="text-sm font-semibold hover:text-brand-gray transition-colors">Agents</Link>
            <Link to="/contact" className="text-sm font-semibold hover:text-brand-gray transition-colors">Contact</Link>
          </nav>
          
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-brand-dark hover:text-brand-gray"><Search size={20} /></button>
            <button className="text-brand-dark hover:text-brand-gray"><User size={20} /></button>
            <button onClick={() => window.dispatchEvent(new Event('open-consultation-popup'))} className="bg-brand-dark text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors">
              Consult Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-brand-dark p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-brand-light border-t border-brand-tan absolute w-full left-0 top-full">
            <div className="px-4 pt-2 pb-6 space-y-4 shadow-lg">
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Home</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/properties" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Service</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/projects" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Agents</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/contact" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Contact</Link>
              <div className="flex items-center gap-4 px-3 pt-4 border-t border-brand-tan">
                <button onClick={() => { setIsMobileMenuOpen(false); window.dispatchEvent(new Event('open-consultation-popup')); }} className="bg-brand-dark text-white px-6 py-2.5 rounded-lg text-sm font-semibold w-full text-center">
                  Consult Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-brand-tan mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <Link to="/" className="text-2xl font-bold tracking-tight text-brand-dark flex items-center gap-2 mb-4">
                <span className="w-6 h-6 bg-brand-dark rounded-sm inline-block"></span>
                Ambey Properties
              </Link>
              <p className="text-brand-gray text-sm max-w-xs">
                Bringing you closer to your dream home, one click at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-brand-dark">About</h4>
              <ul className="space-y-3 text-sm text-brand-gray">
                <li><Link to="#" className="hover:text-brand-dark">Our Story</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Careers</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Our Team</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Resources</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-brand-dark">Support</h4>
              <ul className="space-y-3 text-sm text-brand-gray">
                <li><Link to="#" className="hover:text-brand-dark">FAQ</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Contact Us</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Help Center</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-brand-dark">Find Us</h4>
              <ul className="space-y-3 text-sm text-brand-gray">
                <li><Link to="#" className="hover:text-brand-dark">Events</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Locations</Link></li>
                <li><Link to="#" className="hover:text-brand-dark">Newsletter</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
      <ConsultationPopup />
    </div>
  );
}
