import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function Properties() {
  const [filter, setFilter] = useState('All');

  const properties = [
    { id: 1, title: '120 Sq.Yd Residential Plot', location: 'Sector 17, Jagadhri', price: '₹ 45.00 L', type: 'Plot', status: 'Available', beds: 0, baths: 0, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Modern 3BHK Kothi', location: 'Model Town, Yamunanagar', price: '₹ 1.20 Cr', type: 'House', status: 'Available', beds: 3, baths: 3, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Commercial Shop Space', location: 'Main Market, Yamunanagar', price: '₹ 85.00 L', type: 'Commercial', status: 'Available', beds: 0, baths: 0, image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: '200 Sq.Yd Corner Plot', location: 'Sector 18, HUDA', price: '₹ 95.00 L', type: 'Plot', status: 'Reserved', beds: 0, baths: 0, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
  ];

  const filteredProperties = filter === 'All' ? properties : properties.filter(p => p.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h1 className="text-3xl font-bold text-brand-dark mb-2">Properties for Sale</h1>
          <p className="text-brand-gray text-sm">Find your perfect property from our exclusive collection.</p>
        </div>
        
        {/* Simple Filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2 mt-6 md:mt-0 w-full md:w-auto">
          {['All', 'Plot', 'House', 'Commercial', 'Agricultural'].map(type => (
            <button 
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-colors ${filter === type ? 'bg-brand-dark text-white' : 'bg-brand-tan text-brand-dark hover:bg-brand-tan_dark'}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm border border-brand-tan/30 group w-full flex flex-col">
            <Link to={`/properties/${p.id}`} className="block flex-grow">
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative mb-5">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${p.status === 'Available' ? 'text-brand-dark' : 'text-orange-600'}`}>
                  {p.status}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-brand-gray text-xs font-medium truncate pr-4">
                    <MapPin size={14} className="flex-shrink-0" /> <span className="truncate">{p.location}</span>
                  </div>
                  <span className="text-[10px] font-bold bg-brand-tan px-2 py-1 rounded text-brand-dark uppercase tracking-wider">{p.type}</span>
                </div>
                
                <h3 className="text-lg font-bold text-brand-dark mb-4 truncate">{p.title}</h3>
                
                {p.type === 'House' && (
                  <div className="flex flex-wrap gap-4 text-xs text-brand-gray mb-6">
                    <span className="flex items-center gap-1">🛏 {p.beds} Rooms</span>
                    <span className="flex items-center gap-1">🛁 {p.baths} Baths</span>
                  </div>
                )}
                {p.type !== 'House' && <div className="mb-6 h-4"></div>}
              </div>
            </Link>
            
            <div className="flex items-center justify-between pt-4 border-t border-brand-tan/50 mt-auto">
              <button onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('open-consultation-popup')); }} className="bg-brand-dark text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-brand-dark/90 transition-colors">
                Enquire
              </button>
              <div className="font-bold text-brand-dark text-lg">{p.price}</div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProperties.length === 0 && (
        <div className="text-center py-20 text-brand-gray">
          No properties found for this category.
        </div>
      )}
    </div>
  );
}
