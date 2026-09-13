import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../api/endpoints';
import { PropertyDetailsSkeleton } from '../components/Skeletons';

export default function PropertyDetails() {
  const { slug } = useParams();

  const { data: property, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROPERTY_DETAIL(slug!),
    queryFn: async () => {
      const res = await apiClient.get(API_ENDPOINTS.PROPERTIES.DETAIL(slug!));
      return res.data;
    }
  });

  if (isLoading) return <PropertyDetailsSkeleton />;

  if (!property) {
    return <div className="p-20 text-center text-brand-gray">Property not found.</div>;
  }

  const getImage = (imageString: string) => {
    try {
      if (imageString && imageString !== '[]') {
        const arr = JSON.parse(imageString);
        if (arr.length > 0) return arr[0];
      }
    } catch (e) {}
    return 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200';
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full">
      <Link to="/properties" className="text-brand-gray hover:text-brand-dark font-medium mb-8 inline-flex items-center gap-2 transition-colors">
        <ArrowLeft size={16} /> Back to Properties
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          {/* Main Image */}
          <div className="aspect-video bg-brand-tan rounded-3xl overflow-hidden relative shadow-sm border border-brand-tan/30">
            <img src={getImage(property.images)} alt={property.title} className="w-full h-full object-cover" />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-bold text-brand-dark shadow-sm uppercase tracking-wider">
              {property.status}
            </div>
          </div>

          {/* Details Header */}
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">{property.title}</h1>
              <div className="text-3xl font-bold text-brand-dark">₹ {property.price ? property.price.toLocaleString() : '0'}</div>
            </div>
            <p className="text-sm font-medium text-brand-gray flex items-center gap-1.5">
               <MapPin size={16} /> {property.location}
            </p>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white rounded-2xl border border-brand-tan/50 shadow-sm">
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Type</p>
              <p className="font-bold text-brand-dark">{property.property_type}</p>
            </div>
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Area</p>
              <p className="font-bold text-brand-dark">{property.area || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Facing</p>
              <p className="font-bold text-brand-dark">{property.facing || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Road Width</p>
              <p className="font-bold text-brand-dark">{property.road_size || 'N/A'}</p>
            </div>
          </div>

          {/* Key Highlights */}
          {property.key_highlights && (
            <div>
              <h2 className="text-2xl font-bold text-brand-dark mb-4">Key Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.key_highlights.split(',').map((highlight: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-brand-dark/80 bg-brand-tan/30 p-3 rounded-lg border border-brand-tan/50">
                    <CheckCircle2 size={18} className="text-brand-tan flex-shrink-0" />
                    <span className="text-sm font-medium">{highlight.trim()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">About this property</h2>
            <p className="text-brand-gray leading-relaxed text-sm md:text-base whitespace-pre-line">
              {property.description || 'Details coming soon.'}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <div className="bg-white p-8 rounded-2xl border border-brand-tan/50 shadow-sm sticky top-28 text-center">
            <div className="w-16 h-16 bg-brand-tan rounded-full mx-auto mb-4 flex items-center justify-center text-brand-dark">
               <span className="text-2xl font-bold font-serif">A</span>
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Ambey Properties</h3>
            <p className="text-brand-gray text-sm mb-8">Contact us to schedule a visit or ask questions about this property.</p>
            
            <div className="space-y-4">
              <button 
                onClick={() => window.dispatchEvent(new Event('open-consultation-popup'))} 
                className="w-full py-3.5 bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold rounded-lg shadow-sm transition-colors flex justify-center items-center gap-2 text-sm"
              >
                Enquire Now
              </button>
              <a 
                href="https://wa.me/919255620008" 
                target="_blank" 
                rel="noreferrer"
                className="w-full flex items-center justify-center bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-[#20bd5a] transition-colors shadow-sm"
              >
                WhatsApp Us
              </a>
              <a href="tel:+919876543210" className="w-full py-3.5 border border-brand-tan hover:bg-brand-light text-brand-dark font-semibold rounded-lg transition-colors flex justify-center items-center gap-2 text-sm">
                Call +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
