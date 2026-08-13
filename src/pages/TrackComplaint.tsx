import { FC, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Clock, AlertTriangle, CheckCircle2, User, ChevronRight } from 'lucide-react';
import Navbar from '../components/navigation/Navbar';
import Button from '../components/ui/Button';
import { useLanguageStore, t } from '../hooks/useLanguageStore';
import { cn } from '../utils/cn';
import { getComplaintById, Complaint } from '../services/db';

const TrackComplaint: FC = () => {
  const { lang } = useLanguageStore();
  const [searchId, setSearchId] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [error, setError] = useState<string>('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const data = await getComplaintById(searchId.trim());
      if (data) {
        setComplaint(data);
        setHasSearched(true);
      } else {
        setComplaint(null);
        setHasSearched(false);
        setError('Complaint not found. Please check the ID and try again.');
      }
    } catch (err: any) {
      setError('An error occurred while fetching the complaint.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-background">
      <Navbar />
      
      <main className="flex-grow flex flex-col pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-brand-text mb-4">
              {t(lang, 'Track Your Complaint', 'మీ ఫిర్యాదును ట్రాక్ చేయండి')}
            </h1>
            <p className="text-brand-text-secondary">
              {t(lang, 'Enter your Complaint ID to check the current status and resolution timeline.', 'ప్రస్తుత స్థితి మరియు పరిష్కార సమయాన్ని తనిఖీ చేయడానికి మీ ఫిర్యాదు ID ని నమోదు చేయండి.')}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-brand-text/5 p-2 mb-10">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-text-secondary">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder={t(lang, 'Enter Complaint ID (e.g. GRV-TPG-00142)', 'ఫిర్యాదు ID నమోదు చేయండి')}
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-transparent outline-none text-brand-text font-medium placeholder:font-normal placeholder:text-brand-text-secondary"
                />
              </div>
              <Button type="submit" size="lg" isLoading={isLoading} className="sm:w-32 rounded-xl">
                {t(lang, 'Search', 'శోధించండి')}
              </Button>
            </form>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-brand-critical/10 border border-brand-critical/20 text-brand-critical text-center rounded-xl max-w-2xl mx-auto">
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            {hasSearched && complaint && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid lg:grid-cols-3 gap-6 lg:gap-8"
              >
                {/* Details Column */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-brand-text/5">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-brand-text/5">
                      <div>
                        <div className="text-sm font-medium text-brand-text-secondary mb-1">
                          {t(lang, 'Complaint ID', 'ఫిర్యాదు ID')}
                        </div>
                        <div className="text-2xl font-mono font-bold text-brand-text">
                          {complaint.complaintId}
                        </div>
                      </div>
                      <div className="bg-brand-warning/10 text-brand-warning border border-brand-warning/20 px-4 py-2 rounded-full font-semibold text-sm">
                        {complaint.status}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex gap-3">
                          <AlertTriangle className="w-5 h-5 text-brand-text-secondary shrink-0" />
                          <div>
                            <div className="text-xs font-medium text-brand-text-secondary mb-0.5">{t(lang, 'Category', 'వర్గం')}</div>
                            <div className="font-semibold text-brand-text">{complaint.category}</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <MapPin className="w-5 h-5 text-brand-text-secondary shrink-0" />
                          <div>
                            <div className="text-xs font-medium text-brand-text-secondary mb-0.5">{t(lang, 'Location', 'ప్రాంతం')}</div>
                            <div className="font-semibold text-brand-text">{complaint.address.formattedAddress}</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Calendar className="w-5 h-5 text-brand-text-secondary shrink-0" />
                          <div>
                            <div className="text-xs font-medium text-brand-text-secondary mb-0.5">{t(lang, 'Reported On', 'నివేదించబడిన తేదీ')}</div>
                            <div className="font-semibold text-brand-text">
                              {complaint.createdAt ? new Date(complaint.createdAt.toMillis()).toLocaleString() : 'Just now'}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex gap-3">
                          <User className="w-5 h-5 text-brand-text-secondary shrink-0" />
                          <div>
                            <div className="text-xs font-medium text-brand-text-secondary mb-0.5">{t(lang, 'Assigned Department', 'కేటాయించిన విభాగం')}</div>
                            <div className="font-semibold text-brand-text">{complaint.departmentId || 'Pending Assignment'}</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Clock className="w-5 h-5 text-brand-text-secondary shrink-0" />
                          <div>
                            <div className="text-xs font-medium text-brand-text-secondary mb-0.5">{t(lang, 'SLA Deadline', 'గడువు')}</div>
                            <div className="font-semibold text-brand-text">24-48 Hours</div>
                          </div>
                        </div>
                        <div className="flex gap-3 mt-1">
                          <div className="bg-brand-critical/10 text-brand-critical text-xs px-2 py-1 rounded font-semibold inline-block">
                            {complaint.priority}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Attached Image */}
                    {complaint.images && complaint.images.length > 0 && (
                      <div className="mt-8">
                        <div className="text-sm font-medium text-brand-text-secondary mb-3">{t(lang, 'Attached Evidence', 'జోడించిన ఆధారాలు')}</div>
                        <img src={complaint.images[0]} alt="Issue" className="w-full h-48 sm:h-64 object-cover rounded-xl border border-brand-text/10" />
                      </div>
                    )}
                  </div>
                  
                  {/* Citizen Verification Block - Shown when resolved */}
                  <div className="bg-brand-primary/5 rounded-2xl p-6 border border-brand-primary/20">
                    <h3 className="font-semibold text-brand-text mb-2">
                      {t(lang, 'Has this problem been fixed?', 'ఈ సమస్య పరిష్కరించబడిందా?')}
                    </h3>
                    <p className="text-sm text-brand-text-secondary mb-4">
                      {t(lang, 'You will be able to verify the resolution once the officer marks it as completed.', 'అధికారి పూర్తి చేసినట్లు గుర్తించిన తర్వాత మీరు పరిష్కారాన్ని ధృవీకరించగలరు.')}
                    </p>
                    <div className="flex gap-3 opacity-50 pointer-events-none">
                      <Button variant="outline" className="flex-1 bg-white border-brand-success text-brand-success gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        {t(lang, 'Yes, Fixed', 'అవును, పరిష్కరించబడింది')}
                      </Button>
                      <Button variant="outline" className="flex-1 bg-white border-brand-critical text-brand-critical gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        {t(lang, 'No, Not Fixed', 'లేదు, పరిష్కరించబడలేదు')}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Timeline Column */}
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-text/5 h-full">
                    <h3 className="font-semibold text-brand-text mb-6">
                      {t(lang, 'Resolution Timeline', 'పరిష్కార కాలక్రమం')}
                    </h3>
                    
                    <div className="relative pl-6 space-y-6">
                      <div className="absolute top-3 bottom-8 left-[11px] w-0.5 bg-brand-text/10" />
                      
                      {mockComplaint.timeline.map((item, index) => (
                        <div key={item.id} className="relative">
                          <div className={cn(
                            "absolute -left-6 w-3 h-3 rounded-full mt-1.5",
                            item.completed ? "bg-brand-success shadow-[0_0_0_4px_rgba(21,128,61,0.1)]" 
                            : item.active ? "bg-brand-warning shadow-[0_0_0_4px_rgba(217,119,6,0.1)] animate-pulse" 
                            : "bg-brand-text/20"
                          )} />
                          
                          <div className={cn(
                            "flex flex-col gap-1",
                            !item.completed && !item.active && "opacity-50"
                          )}>
                            <div className="font-semibold text-brand-text text-sm">
                              {lang === 'EN' ? item.title : item.teTitle}
                            </div>
                            <div className="text-xs text-brand-text-secondary">
                              {item.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </main>
    </div>
  );
};

export default TrackComplaint;
