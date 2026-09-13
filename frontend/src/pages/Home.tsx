import { MapPin, Search, UserCircle, ClipboardCheck, Handshake, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../api/endpoints';
import { Link } from 'react-router-dom';
import { HomeFeaturedSkeleton } from '../components/Skeletons';

export default function Home() {
  const { data: properties = [], isLoading: propertiesLoading } = useQuery({
    queryKey: [QUERY_KEYS.PUBLIC_PROPERTIES],
    queryFn: async () => {
      const response = await apiClient.get(API_ENDPOINTS.PROPERTIES.LIST);
      return response.data;
    }
  });

  const popularProperties = properties.slice(0, 3);

  const getImage = (imageString: string) => {
    try {
      if (imageString && imageString !== '[]') {
        const arr = JSON.parse(imageString);
        if (arr.length > 0) return arr[0];
      }
    } catch (e) {}
    return 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800';
  }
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

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h2 className="text-3xl font-bold text-brand-dark mb-4">Why Choose Us</h2>
        <p className="text-brand-gray text-sm md:text-base max-w-2xl mx-auto mb-16">
          Elevating Your Home Buying Experience with Expertise, Integrity, and Unmatched Personalized Service
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="bg-brand-tan rounded-2xl p-8 text-left shadow-sm">
            <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-brand-dark shadow-sm">
              <MapPin size={24} />
            </div>
            <h3 className="text-lg font-bold text-brand-dark mb-3">Expert Guidance</h3>
            <p className="text-brand-dark/80 text-sm leading-relaxed">
              Benefit from our team's seasoned expertise for a smooth buying experience
            </p>
          </div>
          
          <div className="bg-brand-tan rounded-2xl p-8 text-left shadow-sm">
            <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-brand-dark shadow-sm">
              <UserCircle size={24} />
            </div>
            <h3 className="text-lg font-bold text-brand-dark mb-3">Personalized Service</h3>
            <p className="text-brand-dark/80 text-sm leading-relaxed">
              Our services adapt to your unique needs, making your journey stress-free
            </p>
          </div>
          
          <div className="bg-brand-tan rounded-2xl p-8 text-left shadow-sm">
            <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-brand-dark shadow-sm">
              <ClipboardCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-brand-dark mb-3">Transparent Process</h3>
            <p className="text-brand-dark/80 text-sm leading-relaxed">
              Stay informed with our clear and honest approach to buying your home
            </p>
          </div>
          
          <div className="bg-brand-tan rounded-2xl p-8 text-left shadow-sm">
            <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-brand-dark shadow-sm">
              <Handshake size={24} />
            </div>
            <h3 className="text-lg font-bold text-brand-dark mb-3">Exceptional Support</h3>
            <p className="text-brand-dark/80 text-sm leading-relaxed">
              Providing peace of mind with our responsive and attentive customer service
            </p>
          </div>
        </div>
      </section>

      {/* Popular Residences */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold text-brand-dark">Our Popular Residences</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {propertiesLoading
            ? [...Array(3)].map((_, i) => <HomeFeaturedSkeleton key={i} />)
            : popularProperties.map((p: any) => (
            <div key={p.slug} className="bg-white rounded-2xl p-4 shadow-sm border border-brand-tan/30 group w-full flex flex-col">
              <Link to={`/properties/${p.slug}`} className="block flex-grow">
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5">
                  <img 
                    src={getImage(p.images)} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1 text-brand-gray text-xs mb-3 font-medium truncate pr-4">
                    <MapPin size={14} className="flex-shrink-0" /> <span className="truncate">{p.location}</span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-dark mb-4 truncate">{p.title}</h3>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                    <button onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('open-consultation-popup')); }} className="w-full sm:w-auto bg-brand-dark text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors order-2 sm:order-1">
                      Enquire
                    </button>
                    <div className="font-bold text-brand-dark text-lg order-1 sm:order-2">₹ {p.price ? p.price.toLocaleString() : '0'}</div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        
        {!propertiesLoading && popularProperties.length === 0 && (
          <div className="text-center py-12 text-brand-gray">
            Check back soon! We are updating our premium property listings.
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold text-brand-dark">What People Say<br/>About Ambey</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10">
          {[
            { name: "Sarah Nguyen", loc: "San Francisco", rating: 5.0, text: "Ambey truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home. Their professionalism is unmatched." },
            { name: "Michael Rodriguez", loc: "San Diego", rating: 4.5, text: "I had a fantastic experience working with Ambey. Their expertise and personalized service exceeded my expectations. I found my dream home quickly and smoothly." },
            { name: "Emily Johnson", loc: "Los Angeles", rating: 5.0, text: "Ambey made my dream of owning a home a reality! Their team provided exceptional support and guided me through every step of the process. I couldn't be happier!" }
          ].map((review, i) => (
            <div key={i} className="bg-brand-tan rounded-2xl overflow-hidden shadow-sm">
              <div className="h-40 bg-slate-200">
                <img src={`https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600`} alt="Interior" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-dark/20 overflow-hidden">
                       <img src={`https://i.pravatar.cc/150?u=${i}`} alt={review.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-sm">{review.name}</h4>
                      <p className="text-xs text-brand-gray">{review.loc}</p>
                    </div>
                  </div>
                  <div className="bg-white px-2 py-1 rounded text-xs font-bold text-brand-dark flex items-center gap-1 shadow-sm">
                    <Star size={12} className="fill-[#F59E0B] text-[#F59E0B]" /> {review.rating.toFixed(1)}
                  </div>
                </div>
                <p className="text-sm text-brand-dark/80 leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <button className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center hover:bg-brand-dark/90 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center hover:bg-brand-dark/90 transition-colors">
            <ChevronRight size={20} />
          </button>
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
