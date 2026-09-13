import { Building2, Map, Users, TrendingUp } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../api/client';
import { API_ENDPOINTS, QUERY_KEYS } from '../../api/endpoints';
import { Shimmer } from '../../components/Skeletons';

function StatCardSkeleton() {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <Shimmer className="w-12 h-12 rounded-lg" />
        <Shimmer className="h-5 w-12 rounded-full" />
      </div>
      <Shimmer className="h-3 w-28 mb-2" />
      <Shimmer className="h-8 w-20" />
    </div>
  );
}

export default function AdminDashboard() {
  const { data: properties = [], isLoading: loadingProps } = useQuery({
    queryKey: [QUERY_KEYS.ADMIN_PROPERTIES],
    queryFn: async () => (await apiClient.get(API_ENDPOINTS.PROPERTIES.ADMIN_LIST)).data,
  });

  const { data: projects = [], isLoading: loadingProjects } = useQuery({
    queryKey: [QUERY_KEYS.ADMIN_PROJECTS],
    queryFn: async () => (await apiClient.get(API_ENDPOINTS.PROJECTS.ADMIN_LIST)).data,
  });

  const { data: leads = [], isLoading: loadingLeads } = useQuery({
    queryKey: [QUERY_KEYS.ADMIN_LEADS],
    queryFn: async () => (await apiClient.get(API_ENDPOINTS.LEADS.LIST)).data,
  });

  const isLoading = loadingProps || loadingProjects || loadingLeads;

  const stats = [
    {
      name: 'Total Properties',
      value: isLoading ? null : properties.length,
      icon: Building2,
      sub: `${(properties as any[]).filter((p: any) => p.is_published).length} published`,
    },
    {
      name: 'Active Projects',
      value: isLoading ? null : projects.length,
      icon: Map,
      sub: `${(projects as any[]).filter((p: any) => p.is_published).length} published`,
    },
    {
      name: 'Total Leads',
      value: isLoading ? null : leads.length,
      icon: Users,
      sub: `${(leads as any[]).filter((l: any) => l.status === 'New').length} new`,
    },
    {
      name: 'Available Properties',
      value: isLoading ? null : (properties as any[]).filter((p: any) => p.status === 'Available').length,
      icon: TrendingUp,
      sub: 'currently for sale',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome back to Ambey Properties admin panel.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {isLoading
          ? [...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)
          : stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.name} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-brand-dark">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.name}</h3>
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
                </div>
              );
            })}
      </div>

      {/* Recent leads table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-4">Recent Leads</h2>
          {loadingLeads ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Shimmer className="w-8 h-8 rounded-full flex-shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Shimmer className="h-3 w-32" />
                    <Shimmer className="h-3 w-20" />
                  </div>
                  <Shimmer className="h-5 w-12 rounded-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {(leads as any[]).slice(0, 5).map((lead: any) => (
                <div key={lead.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-tan flex items-center justify-center text-brand-dark font-bold text-xs flex-shrink-0">
                    {lead.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{lead.name}</p>
                    <p className="text-xs text-slate-400 truncate">{lead.phone}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lead.status === 'New' ? 'bg-blue-50 text-blue-700' : lead.status === 'Contacted' ? 'bg-yellow-50 text-yellow-700' : 'bg-green-50 text-green-700'}`}>
                    {lead.status}
                  </span>
                </div>
              ))}
              {leads.length === 0 && <p className="text-sm text-slate-400 text-center py-4">No leads yet.</p>}
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-4">Draft Listings</h2>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Shimmer className="w-10 h-10 rounded-lg flex-shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Shimmer className="h-3 w-40" />
                    <Shimmer className="h-3 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {[...(properties as any[]).filter((p: any) => !p.is_published).map((p: any) => ({ ...p, kind: 'Property' })),
                ...(projects as any[]).filter((p: any) => !p.is_published).map((p: any) => ({ ...p, kind: 'Project' }))
              ].slice(0, 5).map((item: any) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 flex-shrink-0">
                    {item.kind === 'Property' ? <Building2 size={16} /> : <Map size={16} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{item.title || item.name}</p>
                    <p className="text-xs text-slate-400">{item.kind} · {item.location}</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">Draft</span>
                </div>
              ))}
              {(properties as any[]).filter((p: any) => !p.is_published).length === 0 &&
               (projects as any[]).filter((p: any) => !p.is_published).length === 0 && (
                <p className="text-sm text-slate-400 text-center py-4">No draft listings.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
