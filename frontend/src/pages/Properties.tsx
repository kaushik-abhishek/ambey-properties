import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Properties() {
  const [filter, setFilter] = useState('All');

  const properties = [
    { id: 1, title: '120 Sq.Yd Residential Plot', location: 'Sector 17, Jagadhri', price: '₹ 45.00 L', type: 'Plot', status: 'Available', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Modern 3BHK Kothi', location: 'Model Town, Yamunanagar', price: '₹ 1.20 Cr', type: 'House', status: 'Available', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Commercial Shop Space', location: 'Main Market, Yamunanagar', price: '₹ 85.00 L', type: 'Commercial', status: 'Available', image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: '200 Sq.Yd Corner Plot', location: 'Sector 18, HUDA', price: '₹ 95.00 L', type: 'Plot', status: 'Reserved', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
  ];

  const filteredProperties = filter === 'All' ? properties : properties.filter(p => p.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4 md:mb-0">Properties for Sale</h1>
        
        {/* Simple Filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2 w-full md:w-auto">
          {['All', 'Plot', 'House', 'Commercial', 'Agricultural'].map(type => (
            <button 
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === type ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group">
            <Link to={`/properties/${p.id}`} className="block">
              <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold ${p.status === 'Available' ? 'text-brand-700' : 'text-orange-600'}`}>
                  {p.status.toUpperCase()}
                </div>
              </div>
              <div className="p-6">
                <div className="text-2xl font-bold text-slate-900 mb-2">{p.price}</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-1 truncate">{p.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{p.location}</p>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                  <span className="text-sm text-slate-600 font-medium">{p.type}</span>
                  <span className="text-brand-600 hover:text-brand-700 font-medium text-sm">View Details</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      
      {filteredProperties.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          No properties found for this category.
        </div>
      )}
    </div>
  );
}
