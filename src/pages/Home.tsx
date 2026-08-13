import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, MapPin, Activity, ShieldAlert,
  Camera, Zap, CheckCircle, BarChart3, Users, 
  Settings, Clock
} from 'lucide-react';
import Navbar from '../components/navigation/Navbar';
import InitialLoader from '../components/common/InitialLoader';
import Button from '../components/ui/Button';
import { useLanguageStore, t } from '../hooks/useLanguageStore';

const categories = [
  { id: 'road', icon: '🛣️', enLabel: 'Road & Pothole', teLabel: 'రోడ్డు & గుంత', count: 423 },
  { id: 'drainage', icon: '🕳️', enLabel: 'Drainage', teLabel: 'మురుగుకాల్వ', count: 284 },
  { id: 'garbage', icon: '🗑️', enLabel: 'Garbage', teLabel: 'చెత్త', count: 512 },
  { id: 'streetlight', icon: '💡', enLabel: 'Streetlight', teLabel: 'వీధి దీపం', count: 189 },
  { id: 'water', icon: '🚰', enLabel: 'Water Supply', teLabel: 'నీటి సరఫరా', count: 341 },
  { id: 'infra', icon: '🚧', enLabel: 'Public Infra', teLabel: 'ప్రజా మౌలిక సదుపాయాలు', count: 96 }
];

const Home: FC = () => {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const { lang } = useLanguageStore();

  return (
    <>
      {!loadingComplete && <InitialLoader onComplete={() => setLoadingComplete(true)} />}
      
      <div className="min-h-screen flex flex-col bg-brand-surface font-sans">
        <Navbar />
        
        {/* HERO SECTION */}
        <main className="relative pt-28 pb-20 overflow-hidden bg-brand-background">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: loadingComplete ? 1 : 0, y: loadingComplete ? 0 : 20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary font-medium text-sm mb-6 border border-brand-primary/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                  </span>
                  {t(lang, 'Tadepalligudem Civic Portal', 'తాడేపల్లిగూడెం సివిక్ పోర్టల్')}
                </div>
                
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-brand-text leading-[1.1] mb-6">
                  {t(lang, 'Report a Problem.', 'సమస్యను నివేదించండి.')}<br/>
                  <span className="text-brand-primary">{t(lang, 'Improve Your City.', 'మీ నగరాన్ని మెరుగుపరచండి.')}</span>
                </h1>
                
                <p className="text-lg md:text-xl text-brand-text-secondary leading-relaxed mb-8 max-w-xl">
                  {t(lang, 
                    'A smarter way for the people of Tadepalligudem to report civic issues, track their resolution, and help the municipality build safer, better-connected communities.',
                    'తాడేపల్లిగూడెం ప్రజలు పౌర సమస్యలను నివేదించడానికి, వాటి పరిష్కారాన్ని ట్రాక్ చేయడానికి మరియు సురక్షితమైన సమాజాన్ని నిర్మించడంలో మున్సిపాలిటీకి సహాయపడటానికి ఒక మంచి మార్గం.'
                  )}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/report">
                    <Button size="lg" className="w-full sm:w-auto gap-2 group shadow-sm hover:shadow-md transition-all">
                      {t(lang, 'Raise a Complaint', 'ఫిర్యాదు చేయండి')}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/track">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto border-brand-text/20 hover:bg-brand-background">
                      {t(lang, 'Track Complaint', 'ఫిర్యాదు ట్రాక్ చేయండి')}
                    </Button>
                  </Link>
                </div>
                
                <div className="mt-12 flex flex-wrap items-center gap-6 text-brand-text-secondary text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-brand-secondary" />
                    <span>{t(lang, 'AI Verified', 'AI ద్వారా ధృవీకరించబడింది')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-brand-secondary" />
                    <span>{t(lang, 'Geo-tagged', 'జియో-ట్యాగ్ చేయబడింది')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-brand-secondary" />
                    <span>{t(lang, 'Live Tracking', 'లైవ్ ట్రాకింగ్')}</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: loadingComplete ? 1 : 0, scale: loadingComplete ? 1 : 0.95 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative lg:h-[600px] flex items-center justify-center"
              >
                {/* Abstract UI Elements representing the platform */}
                <div className="relative w-full max-w-md aspect-square">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-2xl shadow-xl border border-brand-text/5 flex items-center justify-center z-20"
                  >
                    <div className="w-16 h-16 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                      <MapPin className="w-8 h-8" />
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    animate={{ y: [0, 15, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                    className="absolute top-1/4 right-4 sm:right-8 w-44 p-4 bg-white rounded-xl shadow-lg border border-brand-text/5 z-30"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-2 h-2 rounded-full bg-brand-critical animate-pulse" />
                      <div className="text-xs font-bold text-brand-text">Road Damage</div>
                    </div>
                    <div className="h-1.5 w-full bg-brand-text/10 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-primary w-3/4" />
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, -12, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                    className="absolute bottom-1/4 left-0 sm:left-4 w-52 p-4 bg-white rounded-xl shadow-lg border border-brand-text/5 z-30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-success/10 flex items-center justify-center text-brand-success shrink-0">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-brand-text">Issue Resolved</div>
                        <div className="text-[10px] text-brand-text-secondary">Ward 14, Main Road</div>
                      </div>
                    </div>
                  </motion.div>

                  <svg className="absolute inset-0 w-full h-full z-10" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.05))' }}>
                    <path d="M 50,150 Q 150,200 200,200" fill="none" stroke="currentColor" className="text-brand-primary/20" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M 350,100 Q 250,200 200,200" fill="none" stroke="currentColor" className="text-brand-primary/20" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M 200,200 Q 200,300 100,350" fill="none" stroke="currentColor" className="text-brand-primary/20" strokeWidth="2" strokeDasharray="4 4" />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        {/* HOW IT WORKS */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-wider mb-2">
                {t(lang, 'How It Works', 'ఇది ఎలా పనిచేస్తుంది')}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-brand-text">
                {t(lang, 'From problem to resolution in 4 steps', '4 దశల్లో సమస్య నుండి పరిష్కారం వరకు')}
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Camera, title: t(lang, '1. Capture', '1. క్యాప్చర్'), desc: t(lang, 'Take a photo of the civic issue.', 'సివిక్ సమస్య యొక్క ఫోటో తీయండి.') },
                { icon: Zap, title: t(lang, '2. AI Analysis', '2. AI విశ్లేషణ'), desc: t(lang, 'Our AI instantly assesses severity.', 'మా AI తక్షణమే తీవ్రతను అంచనా వేస్తుంది.') },
                { icon: Settings, title: t(lang, '3. Municipal Action', '3. మునిసిపల్ చర్య'), desc: t(lang, 'Assigned to the right officer.', 'సరైన అధికారికి కేటాయించబడుతుంది.') },
                { icon: CheckCircle, title: t(lang, '4. You Verify', '4. మీరు ధృవీకరించండి'), desc: t(lang, 'Confirm when the issue is fixed.', 'సమస్య పరిష్కరించబడిన తర్వాత నిర్ధారించండి.') }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 bg-brand-background rounded-3xl border border-brand-text/5 hover:border-brand-primary/20 transition-colors">
                  <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-brand-text mb-2">{step.title}</h4>
                  <p className="text-brand-text-secondary font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPLAINT CATEGORIES */}
        <section className="py-24 bg-brand-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-wider mb-2">
                {t(lang, 'Categories', 'వర్గాలు')}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-brand-text">
                {t(lang, 'What can you report?', 'మీరు దేనిని నివేదించగలరు?')}
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
              {categories.map((cat, i) => (
                <Link to="/report" key={i} className="group p-6 bg-white rounded-3xl border border-brand-text/5 hover:border-brand-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all">
                  <div className="text-4xl mb-4">{cat.icon}</div>
                  <h4 className="text-lg font-bold text-brand-text mb-1 group-hover:text-brand-primary transition-colors">
                    {lang === 'EN' ? cat.enLabel : cat.teLabel}
                  </h4>
                  <p className="text-sm text-brand-text-secondary font-medium">{cat.count} {t(lang, 'resolved', 'పరిష్కరించబడ్డాయి')}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION INTELLIGENCE & CAPABILITIES */}
        <section className="py-24 bg-brand-primary text-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-bold text-brand-accent uppercase tracking-wider mb-2">
                  {t(lang, 'Smart Operations', 'స్మార్ట్ ఆపరేషన్స్')}
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight drop-shadow-sm">
                  {t(lang, 'Powered by Location Intelligence & AI.', 'లొకేషన్ ఇంటెలిజెన్స్ & AI ద్వారా శక్తివంతం చేయబడింది.')}
                </h3>
                <p className="text-white/80 text-lg font-medium leading-relaxed mb-8 max-w-xl">
                  {t(lang, 'CivicSetu doesn\'t just take complaints. It understands them. Using advanced GIS mapping and Gemini AI, it clusters duplicate reports, identifies severe hazards, and routes issues directly to the right municipal department.', 'CivicSetu కేవలం ఫిర్యాదులను తీసుకోదు. ఇది వాటిని అర్థం చేసుకుంటుంది. అధునాతన GIS మ్యాపింగ్ మరియు జెమిని AI ని ఉపయోగించి, ఇది డూప్లికేట్ నివేదికలను సమూహపరుస్తుంది, తీవ్రమైన ప్రమాదాలను గుర్తిస్తుంది మరియు సమస్యలను నేరుగా సరైన మునిసిపల్ విభాగానికి పంపుతుంది.')}
                </p>
                <ul className="space-y-4">
                  {[
                    t(lang, 'Automatic duplicate detection', 'స్వయంచాలక నకిలీ గుర్తింపు'),
                    t(lang, 'Exact coordinate mapping via browser GPS', 'బ్రౌజర్ GPS ద్వారా ఖచ్చితమైన మ్యాపింగ్'),
                    t(lang, 'SLA tracking for municipal accountability', 'మునిసిపల్ జవాబుదారీతనం కోసం SLA ట్రాకింగ్')
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-white/90">
                      <CheckCircle className="w-5 h-5 text-brand-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[400px] w-full rounded-3xl bg-gradient-to-br from-[#0a3175] to-[#061e47] border border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
                 {/* Decorative GIS/AI Graphic */}
                 <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                 <div className="relative z-10 w-64 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                   <div className="flex gap-4 items-center mb-4 pb-4 border-b border-white/10">
                     <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center">
                       <Zap className="w-6 h-6 text-brand-accent" />
                     </div>
                     <div>
                       <div className="text-white font-bold text-lg">Priority: High</div>
                       <div className="text-white/70 text-xs font-medium">Auto-assigned</div>
                     </div>
                   </div>
                   <div className="space-y-3">
                     <div className="h-2 bg-white/20 rounded-full w-full"></div>
                     <div className="h-2 bg-white/20 rounded-full w-4/5"></div>
                     <div className="h-2 bg-white/20 rounded-full w-2/3"></div>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRANSPARENCY & ANALYTICS */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-sm font-bold text-brand-secondary uppercase tracking-wider mb-2">
                {t(lang, 'Transparency', 'పారదర్శకత')}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-brand-text mb-6">
                {t(lang, 'Real-time Municipal Performance', 'రియల్ టైమ్ మునిసిపల్ పనితీరు')}
              </h3>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="p-8 text-center bg-brand-background rounded-3xl border border-brand-text/5">
                <BarChart3 className="w-10 h-10 text-brand-primary mx-auto mb-4" />
                <div className="text-4xl font-bold text-brand-text mb-2">92%</div>
                <div className="text-brand-text-secondary font-medium">{t(lang, 'Resolution Rate', 'పరిష్కార రేటు')}</div>
              </div>
              <div className="p-8 text-center bg-brand-background rounded-3xl border border-brand-text/5">
                <Clock className="w-10 h-10 text-brand-primary mx-auto mb-4" />
                <div className="text-4xl font-bold text-brand-text mb-2">2.4<span className="text-xl">d</span></div>
                <div className="text-brand-text-secondary font-medium">{t(lang, 'Avg. Time to Fix', 'సగటు సమయం')}</div>
              </div>
              <div className="p-8 text-center bg-brand-background rounded-3xl border border-brand-text/5">
                <Users className="w-10 h-10 text-brand-primary mx-auto mb-4" />
                <div className="text-4xl font-bold text-brand-text mb-2">12k+</div>
                <div className="text-brand-text-secondary font-medium">{t(lang, 'Active Citizens', 'చురుకైన పౌరులు')}</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-brand-text text-white py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8 items-center border-b border-white/10 pb-12 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-2">CivicSetu</h3>
                <p className="text-white/60 font-medium">Better civic services through connected communities.</p>
              </div>
              <div className="flex sm:justify-end gap-4">
                <Link to="/report">
                  <Button variant="primary" className="bg-white text-brand-text hover:bg-white/90">
                    {t(lang, 'Report Issue', 'సమస్యను నివేదించండి')}
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" className="border-white/20 hover:bg-white/10 text-white">
                    {t(lang, 'Officer Login', 'అధికారి లాగిన్')}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40 font-medium">
              <p>© 2026 CivicSetu. Built for Tadepalligudem Municipality (SITE-AP-050).</p>
              <div className="flex gap-6">
                <button className="hover:text-white transition-colors">Terms of Service</button>
                <button className="hover:text-white transition-colors">Privacy Policy</button>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
};

export default Home;
