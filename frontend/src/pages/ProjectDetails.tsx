import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ProjectDetails() {
  const { slug } = useParams();

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Image */}
      <div className="h-[40vh] md:h-[60vh] relative w-full">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Project Cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <Link to="/projects" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={20} className="mr-2" /> Back to Projects
            </Link>
            <div className="inline-block bg-brand-tan text-brand-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              Premium Residential Colony
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-serif">Ambey Valley {slug === 'ambey-valley' ? '' : `(${slug})`}</h1>
            <div className="flex items-center text-white/90 text-lg">
              <MapPin size={20} className="mr-2" />
              <span>Sector 17, Jagadhri</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-brand-dark mb-4 font-serif">About the Project</h2>
              <p className="text-brand-gray leading-relaxed text-lg">
                Ambey Valley is a visionary residential development designed to offer a perfect blend of luxury, comfort, and nature. Located in the highly sought-after Sector 17 of Jagadhri, this colony features wide roads, lush green parks, and state-of-the-art infrastructure. Whether you are looking to build your dream home or make a high-return investment, Ambey Valley provides the ideal setting.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-brand-dark mb-6 font-serif">Key Facilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Gated Community', '24/7 Security', 'Wide Internal Roads (40ft)', 'Lush Green Parks', 'Underground Wiring', 'Proper Drainage System'].map(facility => (
                  <div key={facility} className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle2 className="text-brand-tan mr-3" size={24} />
                    <span className="font-semibold text-brand-dark">{facility}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 sticky top-24">
              <h3 className="text-xl font-bold text-brand-dark mb-2 font-serif">Interested in this project?</h3>
              <p className="text-brand-gray text-sm mb-6">Contact us to schedule a site visit or ask questions about available plots.</p>
              
              <button 
                onClick={() => window.dispatchEvent(new Event('open-consultation-popup'))}
                className="w-full bg-brand-dark text-white px-6 py-4 rounded-xl font-bold hover:bg-brand-dark/90 transition-colors mb-4 shadow-sm"
              >
                Request a Callback
              </button>
              
              <a 
                href="https://wa.me/919255620008" 
                target="_blank" 
                rel="noreferrer"
                className="w-full flex items-center justify-center bg-[#25D366] text-white px-6 py-4 rounded-xl font-bold hover:bg-[#20bd5a] transition-colors shadow-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
