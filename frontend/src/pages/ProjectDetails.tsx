import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../api/endpoints';
import { ProjectDetailsSkeleton } from '../components/Skeletons';

export default function ProjectDetails() {
  const { slug } = useParams();

  const { data: project, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PROJECT_DETAIL(slug!),
    queryFn: async () => {
      const res = await apiClient.get(API_ENDPOINTS.PROJECTS.DETAIL(slug!));
      return res.data;
    }
  });

  if (isLoading) return <ProjectDetailsSkeleton />;

  if (!project) {
    return <div className="p-20 text-center text-brand-gray">Project not found.</div>;
  }

  const getImage = (imageString: string) => {
    try {
      if (imageString && imageString !== '[]') {
        const arr = JSON.parse(imageString);
        if (arr.length > 0) return arr[0];
      }
    } catch (e) {}
    return 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80';
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Image */}
      <div className="h-[40vh] md:h-[60vh] relative w-full">
        <img 
          src={getImage(project.images)} 
          alt={project.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <Link to="/projects" className="inline-flex items-center text-white/80 hover:text-white transition-colors">
                <ArrowLeft size={20} className="mr-2" /> Back to Projects
              </Link>
            </div>
            <div className="mb-4">
              <div className="inline-block bg-brand-tan text-brand-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {project.project_type || 'Premium Residential Colony'}
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-serif">{project.name}</h1>
            <div className="flex items-center text-white/90 text-lg">
              <MapPin size={20} className="mr-2" />
              <span>{project.location}</span>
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
              <p className="text-brand-gray leading-relaxed text-lg whitespace-pre-line">
                {project.description || 'Details coming soon.'}
              </p>
            </section>

            {/* Key Facilities */}
            {project.key_highlights && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-brand-dark mb-6 font-serif">Key Facilities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.key_highlights.split(',').map((facility: string, i: number) => (
                    <div key={i} className="flex items-center gap-3 bg-brand-light p-4 rounded-xl">
                      <CheckCircle2 size={20} className="text-brand-tan flex-shrink-0" />
                      <span className="font-medium text-brand-dark/80">{facility.trim()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
