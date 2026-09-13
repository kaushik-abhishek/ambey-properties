import { useParams, Link } from 'react-router-dom';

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
    description: 'A beautiful, newly constructed 3BHK Kothi in the heart of Model Town. Features modern amenities, modular kitchen, spacious bedrooms with attached washrooms, and dedicated parking space. Ready to move in.',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200'
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <Link to="/properties" className="text-brand-600 hover:text-brand-700 font-medium mb-6 inline-block">
        &larr; Back to Properties
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Image */}
          <div className="aspect-video bg-slate-200 rounded-2xl overflow-hidden relative">
            <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-brand-700 shadow-sm">
              FOR SALE
            </div>
          </div>

          {/* Details Header */}
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">{property.title}</h1>
              <div className="text-3xl font-bold text-brand-600 mt-2 sm:mt-0">{property.price}</div>
            </div>
            <p className="text-lg text-slate-500 flex items-center">
               📍 {property.location}
            </p>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
            <div>
              <p className="text-sm text-slate-500 mb-1">Type</p>
              <p className="font-semibold text-slate-900">{property.type}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Area</p>
              <p className="font-semibold text-slate-900">{property.area}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Facing</p>
              <p className="font-semibold text-slate-900">{property.facing}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Road Width</p>
              <p className="font-semibold text-slate-900">{property.roadWidth}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Description</h2>
            <p className="text-slate-600 leading-relaxed">
              {property.description}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Interested?</h3>
            <p className="text-slate-500 mb-6">Contact us to schedule a visit or ask questions about this property.</p>
            
            <div className="space-y-3">
              <button className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg shadow-sm transition-colors flex justify-center items-center gap-2">
                📞 Call +91 98765 43210
              </button>
              <button className="w-full py-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold rounded-lg shadow-sm transition-colors flex justify-center items-center gap-2">
                💬 WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
