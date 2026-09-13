import { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ConsultationPopup from '../components/ConsultationPopup';
import Logo from '../components/Logo';

export default function PublicLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Ambey Properties";
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-brand-light sticky top-0 z-50 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex-shrink-0 flex items-center">
            <Logo />
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            <Link to="/" className="text-sm font-semibold hover:text-brand-gray transition-colors">Home</Link>
            <Link to="/about" className="text-sm font-semibold hover:text-brand-gray transition-colors">About</Link>
            <Link to="/services" className="text-sm font-semibold hover:text-brand-gray transition-colors">Services</Link>
            <Link to="/projects" className="text-sm font-semibold hover:text-brand-gray transition-colors">Projects</Link>
            <Link to="/properties" className="text-sm font-semibold hover:text-brand-gray transition-colors">Properties</Link>
            <Link to="/contact" className="text-sm font-semibold hover:text-brand-gray transition-colors">Contact</Link>
          </nav>
          
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => window.dispatchEvent(new Event('open-consultation-popup'))} className="bg-brand-dark text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors shadow-sm">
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
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/about" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">About</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/services" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Services</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/projects" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Projects</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/properties" className="block px-3 py-2 text-base font-semibold text-brand-dark hover:bg-brand-tan rounded-md">Properties</Link>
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
              <div className="mb-6 flex justify-start">
                <Logo />
              </div>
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
      
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919255620008" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
}
