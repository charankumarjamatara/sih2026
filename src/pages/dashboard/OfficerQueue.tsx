import { FC, useState, useEffect } from 'react';
import { Search, Filter, Clock, AlertTriangle, MapPin, CheckCircle, ChevronDown, Camera } from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import Button from '../../components/ui/Button';
import { cn } from '../../utils/cn';
import { subscribeToAllComplaints, Complaint } from '../../services/db';

const PriorityBadge: FC<{ priority: string }> = ({ priority }) => {
  const styles: Record<string, string> = {
    'Critical': 'bg-brand-critical/10 text-brand-critical border border-brand-critical/20',
    'High': 'bg-brand-warning/10 text-brand-warning border border-brand-warning/20',
    'Medium': 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20',
    'Low': 'bg-brand-success/10 text-brand-success border border-brand-success/20',
  };
  
  return (
    <span className={cn("px-2.5 py-1 text-xs font-bold rounded-md", styles[priority] || styles['Medium'])}>
      {priority}
    </span>
  );
};

const OfficerQueue: FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'in-progress' | 'resolved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToAllComplaints((data) => {
      setComplaints(data);
    });
    return () => unsubscribe();
  }, []);

  const filteredComplaints = complaints.filter(c => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!c.complaintId.toLowerCase().includes(q) && !c.address.formattedAddress.toLowerCase().includes(q)) {
        return false;
      }
    }
    
    if (activeTab === 'pending') {
      return c.status === 'SUBMITTED' || c.status === 'AI_VERIFIED' || c.status === 'ASSIGNED';
    } else if (activeTab === 'in-progress') {
      return c.status === 'IN_PROGRESS';
    } else if (activeTab === 'resolved') {
      return c.status === 'RESOLVED' || c.status === 'CLOSED';
    }
    return true;
  });

  const allCount = complaints.length;
  const pendingCount = complaints.filter(c => c.status === 'SUBMITTED' || c.status === 'AI_VERIFIED' || c.status === 'ASSIGNED').length;
  const inProgressCount = complaints.filter(c => c.status === 'IN_PROGRESS').length;
  const resolvedCount = complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;

  return (
    <DashboardLayout>
      <div className="flex flex-col h-full gap-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-brand-text">My Assigned Issues</h1>
            <p className="text-sm font-medium text-brand-text-secondary">Manage and update your active tasks.</p>
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-secondary" />
              <input 
                type="text" 
                placeholder="Search ID or Location..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-brand-text/10 rounded-lg outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
              />
            </div>
            <button className="p-2 bg-white border border-brand-text/10 rounded-lg text-brand-text hover:bg-brand-background transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-brand-text/10 pb-4 overflow-x-auto hide-scrollbar">
          {[
            { id: 'all', label: 'All Tasks', count: allCount },
            { id: 'pending', label: 'Pending', count: pendingCount },
            { id: 'in-progress', label: 'In Progress', count: inProgressCount },
            { id: 'resolved', label: 'Resolved (Today)', count: resolvedCount }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors",
                activeTab === tab.id 
                  ? "bg-brand-primary text-white" 
                  : "bg-white text-brand-text-secondary border border-brand-text/10 hover:bg-brand-background"
              )}
            >
              {tab.label} <span className={cn("ml-1 px-1.5 py-0.5 rounded text-[10px]", activeTab === tab.id ? "bg-white/20" : "bg-brand-text/5")}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Queue List */}
        <div className="grid gap-4">
          {filteredComplaints.length === 0 && (
            <div className="text-center py-12 text-brand-text-secondary">
              No issues found.
            </div>
          )}
          {filteredComplaints.map((issue) => (
            <div key={issue.id} className="bg-white rounded-xl p-5 border border-brand-text/10 shadow-sm hover:border-brand-primary/20 transition-all group">
              <div className="flex flex-col lg:flex-row justify-between gap-6">
                
                {/* Left Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-mono font-bold text-brand-primary">{issue.complaintId}</span>
                    <PriorityBadge priority={issue.priority} />
                    {issue.status === 'SUBMITTED' && (
                      <span className="flex items-center gap-1 text-xs font-bold text-brand-critical bg-brand-critical/5 px-2 py-1 rounded-md">
                        <AlertTriangle className="w-3 h-3" /> New
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold text-brand-text mb-4">{issue.category}</h3>
                  
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-brand-text-secondary font-medium">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-brand-secondary" />
                      {issue.address.formattedAddress}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-brand-secondary" />
                      {issue.createdAt ? new Date(issue.createdAt.toMillis()).toLocaleString() : 'Just now'}
                    </div>
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col justify-end gap-3 min-w-[200px] border-t lg:border-t-0 lg:border-l border-brand-text/10 pt-4 lg:pt-0 lg:pl-6">
                  {(issue.status === 'SUBMITTED' || issue.status === 'ASSIGNED') ? (
                    <>
                      <Button className="w-full justify-center">Accept & Start</Button>
                      <Button variant="outline" className="w-full justify-center">Re-assign</Button>
                    </>
                  ) : issue.status === 'IN_PROGRESS' ? (
                    <>
                      <Button variant="secondary" className="w-full justify-center gap-2 bg-brand-background border-brand-text/10 text-brand-text hover:bg-brand-text/5">
                        <Camera className="w-4 h-4" /> Upload Repair Evidence
                      </Button>
                      <Button className="w-full justify-center gap-2 bg-brand-success hover:bg-brand-success/90">
                        <CheckCircle className="w-4 h-4" /> Mark Resolved
                      </Button>
                    </>
                  ) : null}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default OfficerQueue;
