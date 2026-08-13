import { FC, useEffect, useState } from 'react';
import { FileText, AlertOctagon, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import AdminMap from '../../components/maps/AdminMap';
import { subscribeToAllComplaints, Complaint } from '../../services/db';

const StatCard: FC<{ title: string; value: string | number; label: string; icon: any; type?: 'default' | 'critical' | 'success' | 'warning' }> = ({ title, value, label, icon: Icon, type = 'default' }) => {
  const styles = {
    default: "text-brand-primary bg-brand-primary/10",
    critical: "text-brand-critical bg-brand-critical/10",
    success: "text-brand-success bg-brand-success/10",
    warning: "text-brand-warning bg-brand-warning/10",
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-text/5 flex items-center gap-4">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${styles[type]}`}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <div className="text-2xl font-bold text-brand-text">{value}</div>
        <div className="text-sm font-medium text-brand-text-secondary">{title}</div>
      </div>
    </div>
  );
};

const Dashboard: FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToAllComplaints((data) => {
      setComplaints(data);
    });
    return () => unsubscribe();
  }, []);

  const totalComplaints = complaints.length;
  const criticalIssues = complaints.filter(c => c.priority === 'Critical').length;
  const resolvedIssues = complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;
  // Mock SLA breaches for now, in reality would check timestamp + category SLA
  const slaBreaches = Math.floor(complaints.length * 0.05);

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Complaints" value={totalComplaints} label="+12% this week" icon={FileText} />
          <StatCard title="Critical Issues" value={criticalIssues} label="Requires immediate action" icon={AlertOctagon} type="critical" />
          <StatCard title="Resolved" value={resolvedIssues} label="85% resolution rate" icon={CheckCircle2} type="success" />
          <StatCard title="SLA Breaches" value={slaBreaches} label="-2 since yesterday" icon={Clock} type="warning" />
        </div>

        {/* AI Briefing */}
        <div className="bg-gradient-to-br from-brand-primary to-brand-primary/90 rounded-2xl p-6 lg:p-8 text-white shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30 mix-blend-overlay" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold">AI Municipal Brief</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-4 text-white/90">
              <ul className="space-y-3 list-disc pl-5 marker:text-white/50">
                <li><strong className="text-white">63 new grievances</strong> were received today.</li>
                <li><strong className="text-white">8 require immediate attention</strong> due to high safety risk.</li>
                <li><strong>Ward 12</strong> has the highest concentration of road-related complaints.</li>
              </ul>
              <ul className="space-y-3 list-disc pl-5 marker:text-white/50">
                <li><strong className="text-white">7 complaints</strong> appear to represent duplicate reports of 3 underlying road issues.</li>
                <li><strong className="text-white">5 complaints</strong> have exceeded their expected resolution time.</li>
              </ul>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="px-5 py-2.5 bg-white text-brand-primary text-sm font-semibold rounded-xl hover:bg-white/90 transition-colors shadow-sm">
                Review Critical Issues
              </button>
              <button className="px-5 py-2.5 bg-white/10 text-white border border-white/20 text-sm font-semibold rounded-xl hover:bg-white/20 transition-colors backdrop-blur-sm">
                View Duplicate Clusters
              </button>
            </div>
          </div>
        </div>

        {/* Admin Map */}
        <div className="bg-white rounded-2xl shadow-sm border border-brand-text/5 overflow-hidden flex flex-col h-[500px]">
          <div className="p-6 border-b border-brand-text/5 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg text-brand-text">Live Operations Map</h3>
              <p className="text-sm text-brand-text-secondary">Viewing all active grievances in Tadepalligudem</p>
            </div>
          </div>
          <div className="flex-1 bg-brand-background relative">
            <AdminMap />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
