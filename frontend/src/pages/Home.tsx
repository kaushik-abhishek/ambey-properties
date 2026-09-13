import { Link } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col flex-grow">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="z-10 text-center md:text-left">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-brand-dark">
              Find Your <br className="hidden md:block" /> Dream Home
            </h1>
            <p className="text-brand-gray mb-8 max-w-md mx-auto md:mx-0 text-sm md:text-base leading-relaxed">
              Explore our curated selection of exquisite properties meticulously tailored to your unique dream home vision.
            </p>
            <button onClick={() => window.dispatchEvent(new Event('open-consultation-popup'))} className="w-full sm:w-auto px-8 py-3.5 bg-brand-dark text-white rounded-lg font-semibold hover:bg-brand-dark/90 transition-all text-sm">
              Get Consultation
            </button>
          </div>
          <div className="relative z-0">
            {/* House Image placeholder */}
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative bg-brand-tan">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury Home" 
                className="w-full h-full object-cover mix-blend-multiply opacity-90"
              />
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="md:absolute md:bottom-0 md:left-1/2 md:transform md:-translate-x-1/2 md:translate-y-1/2 w-full max-w-4xl bg-brand-tan/50 backdrop-blur-md p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4 shadow-sm border border-white/50 mt-8 md:mt-0 z-20">
          <div className="w-full flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2">
            <MapPin size={18} className="text-brand-gray flex-shrink-0" />
            <input type="text" placeholder="Location" className="w-full text-sm outline-none bg-transparent placeholder-brand-gray text-brand-dark" />
          </div>
          <div className="w-full flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2">
            <Search size={18} className="text-brand-gray flex-shrink-0" />
            <select className="w-full text-sm outline-none bg-transparent text-brand-dark appearance-none">
              <option>Type</option>
              <option>House</option>
              <option>Plot</option>
            </select>
          </div>
          <div className="w-full flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2">
            <span className="text-brand-gray text-sm flex-shrink-0">₹</span>
            <select className="w-full text-sm outline-none bg-transparent text-brand-dark appearance-none">
              <option>Price Range</option>
            </select>
          </div>
          <button className="w-full md:w-auto bg-brand-dark text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors">
            Search
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mt-16 md:mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden aspect-video order-2 lg:order-1">
             <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" alt="Villa" className="w-full h-full object-cover" />
          </div>
          <div className="lg:pl-12 order-1 lg:order-2 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4 leading-tight">We Help You To Find <br className="hidden sm:block"/> Your Dream Home</h2>
            <p className="text-brand-gray text-sm leading-relaxed mb-10 max-w-md mx-auto lg:mx-0">
              From cozy cottages to luxurious estates, our dedicated team guides you through every step of the journey, ensuring your dream home becomes a reality.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-12">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-dark mb-1">8K+</div>
                <div className="text-[10px] sm:text-xs text-brand-gray font-medium uppercase tracking-wider">Premium Houses</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-dark mb-1">6K+</div>
                <div className="text-[10px] sm:text-xs text-brand-gray font-medium uppercase tracking-wider">Happy Clients</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-dark mb-1">2K+</div>
                <div className="text-[10px] sm:text-xs text-brand-gray font-medium uppercase tracking-wider">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Residences */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold text-brand-dark">Our Popular Residences</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-brand-tan/30 group w-full">
              <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5">
                <img 
                  src={`https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800`} 
                  alt="Property" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <div className="flex items-center gap-1 text-brand-gray text-xs mb-3 font-medium">
                  <MapPin size={14} /> San Francisco, California
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-brand-gray mb-6">
                  <span className="flex items-center gap-1">🛏 4 Rooms</span>
                  <span className="flex items-center gap-1">🛁 2 Baths</span>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                  <button onClick={() => window.dispatchEvent(new Event('open-consultation-popup'))} className="w-full sm:w-auto bg-brand-dark text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors order-2 sm:order-1">
                    Enquire
                  </button>
                  <div className="font-bold text-brand-dark text-lg order-1 sm:order-2">$2,500,000</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Questions Section */}
      <section className="py-16 md:py-20 max-w-3xl mx-auto px-4 text-center w-full">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-dark mb-4">Do You Have Any Questions?<br className="hidden sm:block"/>Get Help From Us</h2>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mb-10 text-sm text-brand-gray font-medium">
          <span className="flex items-center gap-2">✓ Chat live with our support team</span>
          <span className="flex items-center gap-2">✓ Browse our FAQ</span>
        </div>
        <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
          <div className="flex-1 bg-brand-tan/50 rounded-lg px-4 py-3 flex items-center w-full">
             <input type="email" placeholder="Enter your email address..." className="w-full text-sm outline-none bg-transparent placeholder-brand-gray/70 text-brand-dark" />
          </div>
          <button className="w-full sm:w-auto bg-brand-dark text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors">
            Submit
          </button>
        </div>
      </section>
    </div>
  );
}
