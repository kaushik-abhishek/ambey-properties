import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function ConsultationPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the popup
    const hasSeenPopup = localStorage.getItem('hasSeenConsultationPopup');
    
    if (!hasSeenPopup) {
      // Show popup after a short delay for a smoother user experience
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      
      const handleOpenPopup = () => setIsOpen(true);
      window.addEventListener('open-consultation-popup', handleOpenPopup);
      
      return () => {
        clearTimeout(timer);
        window.removeEventListener('open-consultation-popup', handleOpenPopup);
      };
    } else {
      const handleOpenPopup = () => setIsOpen(true);
      window.addEventListener('open-consultation-popup', handleOpenPopup);
      return () => window.removeEventListener('open-consultation-popup', handleOpenPopup);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        localStorage.setItem('hasSeenConsultationPopup', 'true');
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenConsultationPopup', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-sm">
      <div 
        className="bg-brand-light w-full max-w-[500px] rounded-xl overflow-hidden shadow-2xl relative border border-brand-tan"
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      >
        {/* Header */}
        <div className="pt-8 pb-4 px-6 text-center relative border-b border-brand-tan">
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 text-brand-gray hover:text-brand-dark transition-colors"
          >
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold mb-2 text-brand-dark">Request Consultation</h2>
          <p className="text-sm text-brand-gray px-4">
            Fill out the form and our senior consultants will get back to you within 30 minutes.
          </p>
        </div>

        {/* Form */}
        <form className="p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); handleClose(); }}>
          <div>
            <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-white text-brand-dark" 
            />
          </div>
          
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Phone Number</label>
              <input 
                type="text" 
                placeholder="9889680090" 
                className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-white text-brand-dark" 
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-white text-brand-dark" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Property Interest</label>
            <div className="relative">
              <select className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors appearance-none bg-white text-brand-dark">
                <option>Industrial Factory</option>
                <option>Residential Plot</option>
                <option>Commercial Shop</option>
                <option>Villa / Kothi</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-brand-gray">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Message</label>
            <textarea 
              rows={3} 
              placeholder="Tell us about your requirements..." 
              className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors resize-none bg-white text-brand-dark"
            ></textarea>
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold py-3.5 rounded-lg transition-colors text-sm shadow-sm"
            >
              Request Consultation
            </button>
          </div>
        </form>
      </div>
      
      {/* Inline animation style */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}} />
    </div>
  );
}
