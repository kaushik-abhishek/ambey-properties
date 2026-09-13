import { Hammer } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UnderConstruction() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center py-24 px-4 text-center">
      <div className="bg-brand-tan w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-sm">
        <Hammer className="text-brand-dark" size={40} />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Page Under Construction</h1>
      <p className="text-brand-gray max-w-md mx-auto mb-10 leading-relaxed text-sm md:text-base">
        We're working hard behind the scenes to craft this page. It will be available very soon! In the meantime, you can explore our available properties or return to the homepage.
      </p>
      <Link 
        to="/" 
        className="bg-brand-dark text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-brand-dark/90 transition-colors shadow-sm text-sm"
      >
        Back to Home
      </Link>
    </div>
  );
}
