import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft } from 'lucide-react';

export default function PropertyDetails() {
  const { slug } = useParams();

  // Mock property data
  const property = {
    id: slug,
    title: 'Modern 3BHK Kothi',
    location: 'Model Town, Yamunanagar',
    price: '₹ 1.20 Cr',
    type: 'House',
    status: 'Available',
    area: '150 Sq.Yd',
    facing: 'East',
    roadWidth: '30 ft',
    description: 'A beautiful, newly constructed 3BHK Kothi in the heart of Model Town. Features modern amenities, modular kitchen, spacious bedrooms with attached washrooms, and dedicated parking space. The interior is thoughtfully designed with premium fittings and ample natural light. Ready to move in and perfect for families looking for a luxurious lifestyle.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200'
    ]
  };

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
            <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-bold text-brand-dark shadow-sm uppercase tracking-wider">
              {property.status}
            </div>
          </div>

          {/* Details Header */}
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">{property.title}</h1>
              <div className="text-3xl font-bold text-brand-dark">{property.price}</div>
            </div>
            <p className="text-sm font-medium text-brand-gray flex items-center gap-1.5">
               <MapPin size={16} /> {property.location}
            </p>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white rounded-2xl border border-brand-tan/50 shadow-sm">
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Type</p>
              <p className="font-bold text-brand-dark">{property.type}</p>
            </div>
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Area</p>
              <p className="font-bold text-brand-dark">{property.area}</p>
            </div>
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Facing</p>
              <p className="font-bold text-brand-dark">{property.facing}</p>
            </div>
            <div>
              <p className="text-xs text-brand-gray mb-1 uppercase tracking-wide font-semibold">Road Width</p>
              <p className="font-bold text-brand-dark">{property.roadWidth}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">About this property</h2>
            <p className="text-brand-gray leading-relaxed text-sm md:text-base">
              {property.description}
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
              <button className="w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-lg shadow-sm transition-colors flex justify-center items-center gap-2 text-sm">
                WhatsApp Us
              </button>
              <button className="w-full py-3.5 border border-brand-tan hover:bg-brand-light text-brand-dark font-semibold rounded-lg transition-colors flex justify-center items-center gap-2 text-sm">
                Call +91 98765 43210
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
