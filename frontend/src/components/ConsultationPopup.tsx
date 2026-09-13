import { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';

export default function ConsultationPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: 'Residential Plot' });

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('hasSeenConsultationPopup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => setIsOpen(true), 1500);
      const handleOpen = () => setIsOpen(true);
      window.addEventListener('open-consultation-popup', handleOpen);
      return () => { clearTimeout(timer); window.removeEventListener('open-consultation-popup', handleOpen); };
    } else {
      const handleOpen = () => setIsOpen(true);
      window.addEventListener('open-consultation-popup', handleOpen);
      return () => window.removeEventListener('open-consultation-popup', handleOpen);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const leadMutation = useMutation({
    mutationFn: (data: typeof form) =>
      apiClient.post(API_ENDPOINTS.LEADS.LIST, {
        name: data.name,
        phone: data.phone,
        email: data.email,
        interest: data.interest,
        status: 'New',
      }),
    onSuccess: () => {
      setSubmitted(true);
      setTimeout(() => {
        setIsOpen(false);
        setSubmitted(false);
        setForm({ name: '', phone: '', email: '', interest: 'Residential Plot' });
        localStorage.setItem('hasSeenConsultationPopup', 'true');
      }, 2500);
    },
  });

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenConsultationPopup', 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    leadMutation.mutate(form);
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
          <button onClick={handleClose} className="absolute top-4 right-4 text-brand-gray hover:text-brand-dark transition-colors">
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold mb-2 text-brand-dark">Request Consultation</h2>
          <p className="text-sm text-brand-gray px-4">
            Fill out the form and our senior consultants will get back to you within 30 minutes.
          </p>
        </div>

        {submitted ? (
          <div className="p-10 flex flex-col items-center justify-center text-center gap-4">
            <CheckCircle2 size={52} className="text-green-500" />
            <h3 className="text-xl font-bold text-brand-dark">Thank You!</h3>
            <p className="text-brand-gray text-sm">We've received your enquiry and will contact you shortly.</p>
          </div>
        ) : (
          <form className="p-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="John Doe"
                className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-white text-brand-dark"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Phone Number *</label>
                <input
                  type="text"
                  required
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="9889680090"
                  className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-white text-brand-dark"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="email@example.com"
                  className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-white text-brand-dark"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-brand-dark font-semibold mb-1.5 uppercase tracking-wider">Property Interest</label>
              <div className="relative">
                <select
                  value={form.interest}
                  onChange={e => setForm(f => ({ ...f, interest: e.target.value }))}
                  className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors appearance-none bg-white text-brand-dark"
                >
                  <option>Residential Plot</option>
                  <option>Commercial Shop</option>
                  <option>Villa / Kothi</option>
                  <option>Industrial Factory</option>
                  <option>Agricultural Land</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-brand-gray">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={leadMutation.isPending}
                className="w-full bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold py-3.5 rounded-lg transition-colors text-sm shadow-sm disabled:opacity-60"
              >
                {leadMutation.isPending ? 'Submitting...' : 'Request Consultation'}
              </button>
              {leadMutation.isError && (
                <p className="text-red-500 text-xs mt-2 text-center">Something went wrong. Please try again.</p>
              )}
            </div>
          </form>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}} />
    </div>
  );
}
