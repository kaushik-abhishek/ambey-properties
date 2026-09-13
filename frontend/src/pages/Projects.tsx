import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../api/endpoints';
import { ProjectCardSkeleton } from '../components/Skeletons';

export default function Projects() {
  const { data: projects = [], isLoading } = useQuery({
    queryKey: [QUERY_KEYS.PUBLIC_PROJECTS],
    queryFn: async () => {
      const response = await apiClient.get(API_ENDPOINTS.PROJECTS.LIST);
      return response.data;
    }
  });

  const getImage = (imageString: string) => {
    try {
      if (imageString && imageString !== '[]') {
        const arr = JSON.parse(imageString);
        if (arr.length > 0) return arr[0];
      }
    } catch (e) {}
    return 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  }

  if (isLoading) {
    return (
      <div className="bg-slate-50 min-h-screen py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8">
            {[...Array(4)].map((_, i) => <ProjectCardSkeleton key={i} />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6 font-serif">Featured Projects</h1>
          <p className="text-brand-gray text-lg">
            Explore our meticulously planned colonies and premium commercial developments across Yamunanagar and Jagadhri.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project: any) => (
            <div key={project.slug} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group border border-slate-200">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img 
                  src={getImage(project.images)} 
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-dark shadow-sm">
                  {project.status}
                </div>
              </div>
              <div className="p-8">
                <div className="text-sm font-bold text-brand-tan tracking-wider uppercase mb-2">
                  {project.project_type}
                </div>
                <h3 className="text-3xl font-bold text-brand-dark mb-4 font-serif">{project.name}</h3>
                <div className="flex items-center text-brand-gray mb-8">
                  <MapPin size={18} className="mr-2 text-brand-tan" />
                  <span>{project.location}</span>
                </div>
                
                <Link 
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center justify-center w-full bg-brand-dark text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-brand-dark/90 transition-colors group"
                >
                  View Project Details
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        {projects.length === 0 && (
          <div className="text-center py-20 text-brand-gray">
            No projects available at the moment.
          </div>
        )}
      </div>
    </div>
  );
}
