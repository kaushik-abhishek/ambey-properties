import { Building2, Map, Users, Eye } from 'lucide-react';
import {useLocation} from "react-router-dom";
export default function AdminDashboard() {
  const location = useLocation();
  
  const cameFromOtherPage = location.state?.fromPage === true;
  const stats = [
    { name: 'Total Properties', value: '124', icon: Building2, change: '+12%', changeType: 'positive' },
    { name: 'Active Projects', value: '8', icon: Map, change: '+2', changeType: 'positive' },
    { name: 'Total Leads', value: '842', icon: Users, change: '+18%', changeType: 'positive' },
    { name: 'Page Views', value: '12.5k', icon: Eye, change: '+5%', changeType: 'positive' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-1">
  {cameFromOtherPage? 'Welcome back to Ambey Properties admin panel.': 'Welcome to Ambey Properties admin panel.'}</p>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-brand-dark">
                  <Icon size={24} />
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  stat.changeType === 'positive' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.name}</h3>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Placeholder for Recent Activity or Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-96 flex flex-col items-center justify-center text-slate-400">
          <p>Revenue Chart Placeholder</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 h-96 flex flex-col items-center justify-center text-slate-400">
          <p>Recent Inquiries Placeholder</p>
        </div>
      </div>
    </div>
  );
}
