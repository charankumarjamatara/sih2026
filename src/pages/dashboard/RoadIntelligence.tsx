import { FC, useState } from 'react';
import { Search, Activity, AlertTriangle, Hammer, MapPin, Clock } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { cn } from '../../utils/cn';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_ROAD_DATA = [
  { month: 'Jan', complaints: 12 },
  { month: 'Feb', complaints: 19 },
  { month: 'Mar', complaints: 15 },
  { month: 'Apr', complaints: 28 },
  { month: 'May', complaints: 42 },
];

const MOCK_ROADS = [
  {
    id: 'rd-1',
    name: 'XYZ Main Road',
    type: 'Arterial Road',
    ward: 'Ward 14',
    metrics: {
      totalComplaints: 42,
      potholes: 18,
      repairs: 6,
      avgResolution: '4.2 Days'
    },
    lastRepair: '14 May 2026',
    riskLevel: 'HIGH',
    recurring: 'Severe water-logging at Junction B'
  },
  {
    id: 'rd-2',
    name: 'Gandhi Park Avenue',
    type: 'Sub-arterial',
    ward: 'Ward 8',
    metrics: {
      totalComplaints: 15,
      potholes: 4,
      repairs: 12,
      avgResolution: '2.1 Days'
    },
    lastRepair: '28 Apr 2026',
    riskLevel: 'LOW',
    recurring: 'Minor streetlight issues'
  },
  {
    id: 'rd-3',
    name: 'Station Road',
    type: 'Commercial',
    ward: 'Ward 2',
    metrics: {
      totalComplaints: 84,
      potholes: 32,
      repairs: 15,
      avgResolution: '8.4 Days'
    },
    lastRepair: '02 Feb 2026',
    riskLevel: 'CRITICAL',
    recurring: 'Constant surface degradation due to heavy vehicles'
  }
];

const RiskBadge: FC<{ risk: string }> = ({ risk }) => {
  const styles: Record<string, string> = {
    'CRITICAL': 'bg-brand-critical/10 text-brand-critical border border-brand-critical/20',
    'HIGH': 'bg-brand-warning/10 text-brand-warning border border-brand-warning/20',
    'MEDIUM': 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20',
    'LOW': 'bg-brand-success/10 text-brand-success border border-brand-success/20',
  };
  
  return (
    <span className={cn("px-2.5 py-1 text-xs font-bold rounded-md tracking-wider", styles[risk])}>
      {risk} RISK
    </span>
  );
};

const RoadIntelligence: FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <DashboardLayout>
      <div className="flex flex-col h-full gap-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-brand-text">Road Intelligence</h1>
            <p className="text-sm font-medium text-brand-text-secondary">Proactive maintenance analytics and road health profiles.</p>
          </div>
          
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-secondary" />
            <input 
              type="text" 
              placeholder="Search road name or ward..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-brand-text/10 rounded-lg outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
            />
          </div>
        </div>

        {/* Global Insight Chart */}
        <div className="bg-white rounded-2xl p-6 border border-brand-text/5 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-brand-text text-lg">Total Road Degradation Reports</h3>
              <p className="text-sm text-brand-text-secondary">Pothole and surface damage complaints over the last 5 months.</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-brand-critical/5 text-brand-critical text-sm font-semibold px-3 py-1.5 rounded-lg border border-brand-critical/10">
              <Activity className="w-4 h-4" />
              +24% vs Last Month
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_ROAD_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#0F172A', marginBottom: '4px' }}
                />
                <Line type="monotone" dataKey="complaints" stroke="#0B3D91" strokeWidth={3} dot={{ r: 4, fill: '#0B3D91', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Road Profiles */}
        <div>
          <h2 className="text-lg font-bold text-brand-text mb-4">Critical Road Profiles</h2>
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            
            {MOCK_ROADS.map(road => (
              <div key={road.id} className="bg-white rounded-2xl border border-brand-text/10 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                
                <div className="p-5 border-b border-brand-text/5 bg-gradient-to-r from-brand-background to-white">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-brand-text">{road.name}</h3>
                    <RiskBadge risk={road.riskLevel} />
                  </div>
                  <div className="flex items-center gap-3 text-xs font-medium text-brand-text-secondary">
                    <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {road.ward}</div>
                    <div className="w-1 h-1 rounded-full bg-brand-text/20"></div>
                    <div>{road.type}</div>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-brand-background rounded-xl p-3 border border-brand-text/5">
                      <div className="text-xs font-medium text-brand-text-secondary mb-1">Total Complaints</div>
                      <div className="text-xl font-bold text-brand-text">{road.metrics.totalComplaints}</div>
                    </div>
                    <div className="bg-brand-background rounded-xl p-3 border border-brand-text/5">
                      <div className="text-xs font-medium text-brand-text-secondary mb-1">Pothole Reports</div>
                      <div className="text-xl font-bold text-brand-critical">{road.metrics.potholes}</div>
                    </div>
                    <div className="bg-brand-background rounded-xl p-3 border border-brand-text/5">
                      <div className="text-xs font-medium text-brand-text-secondary mb-1">Recorded Repairs</div>
                      <div className="text-xl font-bold text-brand-text">{road.metrics.repairs}</div>
                    </div>
                    <div className="bg-brand-background rounded-xl p-3 border border-brand-text/5">
                      <div className="text-xs font-medium text-brand-text-secondary mb-1">Avg Resolution</div>
                      <div className="text-xl font-bold text-brand-text">{road.metrics.avgResolution}</div>
                    </div>
                  </div>

                  {/* Context Info */}
                  <div className="pt-2 space-y-3">
                    <div className="flex gap-3">
                      <Hammer className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-brand-text mb-0.5">Last Major Repair</div>
                        <div className="text-sm text-brand-text-secondary">{road.lastRepair}</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <AlertTriangle className="w-4 h-4 text-brand-warning shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-brand-text mb-0.5">Recurring Issue Pattern</div>
                        <div className="text-sm text-brand-text-secondary">{road.recurring}</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default RoadIntelligence;
