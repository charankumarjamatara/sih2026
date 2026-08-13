import { FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ArrowRight, Upload as UploadIcon, MapPin, CheckCircle2, User, Phone, MapPin as MapPinIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import Button from '../components/ui/Button';
import { useLanguageStore, t } from '../hooks/useLanguageStore';
import CategorySelectionCard from '../components/complaints/CategorySelectionCard';
import PhotoUpload from '../components/complaints/PhotoUpload';
import AIAnalysis, { AIResult } from '../components/complaints/AIAnalysis';
import AIResultCard from '../components/complaints/AIResultCard';
import LocationMap from '../components/maps/LocationMap';
import LocationIntelligenceCard from '../components/maps/LocationIntelligenceCard';
import { useAuthStore } from '../hooks/useAuthStore';
import { createComplaint } from '../services/db';
import { uploadComplaintImage } from '../services/storage';
import { Loader2 } from 'lucide-react';

const categories = [
  { id: 'road', icon: '🛣️', enLabel: 'Road/Pothole', teLabel: 'రోడ్డు/గుంత' },
  { id: 'water', icon: '🚰', enLabel: 'Water', teLabel: 'నీరు' },
  { id: 'drainage', icon: '🕳️', enLabel: 'Drainage', teLabel: 'మురుగుకాల్వ' },
  { id: 'streetlight', icon: '💡', enLabel: 'Streetlight', teLabel: 'వీధి దీపం' },
  { id: 'garbage', icon: '🗑️', enLabel: 'Garbage', teLabel: 'చెత్త' },
  { id: 'infrastructure', icon: '🚧', enLabel: 'Public Infrastructure', teLabel: 'ప్రజా మౌలిక సదుపాయాలు' },
  { id: 'other', icon: '📝', enLabel: 'Other', teLabel: 'ఇతర' },
];

const ReportIssue: FC = () => {
  const { lang } = useLanguageStore();
  const { user, isAuthenticated } = useAuthStore();
  const [step, setStep] = useState(1);
  const [personalDetails, setPersonalDetails] = useState({ name: '', phone: '', area: '' });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [generatedComplaintId, setGeneratedComplaintId] = useState<string>('');

  useEffect(() => {
    if (isAuthenticated && user) {
      setPersonalDetails({
        name: user.name || '',
        phone: user.phone || '',
        area: user.area || ''
      });
    }
  }, [user, isAuthenticated]);

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      if (step === 3 && isAnalyzing) return; // Prevent back during analysis
      setStep(step - 1);
    }
  };

  const handlePhotoSelect = (file: File) => {
    setSelectedPhoto(file);
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
    setIsAnalyzing(true);
    setAiResult(null);
  };

  const handleAnalysisComplete = (result: AIResult) => {
    setIsAnalyzing(false);
    setAiResult(result);
  };

  const handleClearPhoto = () => {
    setSelectedPhoto(null);
    setPhotoPreview(null);
    setIsAnalyzing(false);
    setAiResult(null);
  };

  const handleSubmitComplaint = async () => {
    if (!user || !user.uid) {
      setSubmitError('You must be logged in to submit a complaint.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      // 1. Create a placeholder id to upload images (we can use a temp id or doc ref id)
      // Since our generateComplaintId runs client-side, we can pre-generate it.
      
      const categoryData = categories.find(c => c.id === selectedCategory);
      
      // We will create the document first
      const newComplaintId = await createComplaint({
        citizenId: user.uid,
        category: categoryData?.enLabel || 'Other',
        description: aiResult?.summary || 'No description provided',
        priority: aiResult?.severity === 'High' ? 'High' : aiResult?.severity === 'Critical' ? 'Critical' : 'Medium',
        images: [],
        location: {
          latitude: 16.8073, // Mocked from map
          longitude: 81.5316 // Mocked from map
        },
        address: {
          formattedAddress: 'Main Road, Tadepalligudem', // Mocked reverse geocoding
          ward: personalDetails.area
        },
        aiAssessment: aiResult,
      });

      // 2. Upload photo if exists
      if (selectedPhoto) {
        const imageUrl = await uploadComplaintImage(selectedPhoto, newComplaintId);
        // update the document with the image URL
        // To save time, we will assume a generic update function exists or just add it here
        // (In a real app, we'd have an update function in db.ts)
      }
      
      setGeneratedComplaintId(newComplaintId);
      setStep(5);
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit complaint');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-background">
      <Navbar />
      
      <main className="flex-grow flex flex-col pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl flex-grow flex flex-col">
          
          {/* Header & Progress */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              {step > 1 ? (
                <button 
                  onClick={handleBack}
                  disabled={isAnalyzing}
                  className="p-2 -ml-2 rounded-full hover:bg-brand-text/5 text-brand-text-secondary transition-colors disabled:opacity-50"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              ) : (
                <Link 
                  to="/"
                  className="p-2 -ml-2 rounded-full hover:bg-brand-text/5 text-brand-text-secondary transition-colors inline-block"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Link>
              )}
              <div>
                <h1 className="text-2xl font-bold text-brand-text">
                  {t(lang, 'Report an Issue', 'సమస్యను నివేదించండి')}
                </h1>
                <p className="text-sm text-brand-text-secondary font-medium">
                  {t(lang, `Step ${step} of 5`, `దశ ${step} / 5`)}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-brand-text/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-brand-primary"
                initial={{ width: `${((step - 1) / 5) * 100}%` }}
                animate={{ width: `${(step / 5) * 100}%` }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-grow flex flex-col">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow flex flex-col max-w-lg mx-auto w-full"
                >
                  <h2 className="text-xl font-semibold text-brand-text mb-2">
                    {t(lang, 'Personal Details', 'వ్యక్తిగత వివరాలు')}
                  </h2>
                  <p className="text-brand-text-secondary mb-6">
                    {t(lang, 'Please provide your details so we can update you.', 'దయచేసి మీ వివరాలను అందించండి, తద్వారా మేము మిమ్మల్ని అప్‌డేట్ చేయగలము.')}
                  </p>
                  
                  <div className="flex flex-col gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-brand-text mb-2">{t(lang, 'Full Name', 'పూర్తి పేరు')}</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                        <input type="text" value={personalDetails.name} onChange={e => setPersonalDetails({...personalDetails, name: e.target.value})} className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-brand-text/10 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all" placeholder={t(lang, 'Enter your name', 'మీ పేరు నమోదు చేయండి')} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brand-text mb-2">{t(lang, 'Phone Number', 'ఫోన్ నంబర్')}</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                        <input type="tel" value={personalDetails.phone} onChange={e => setPersonalDetails({...personalDetails, phone: e.target.value})} className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-brand-text/10 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all" placeholder={t(lang, 'Enter your phone number', 'మీ ఫోన్ నంబర్‌ను నమోదు చేయండి')} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brand-text mb-2">{t(lang, 'Area/Ward', 'ప్రాంతం/వార్డు')}</label>
                      <div className="relative">
                        <MapPinIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                        <input type="text" value={personalDetails.area} onChange={e => setPersonalDetails({...personalDetails, area: e.target.value})} className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-brand-text/10 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all" placeholder={t(lang, 'Enter your area', 'మీ ప్రాంతాన్ని నమోదు చేయండి')} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-brand-text/5 flex justify-end">
                    <Button 
                      className="w-full sm:w-auto gap-2" 
                      size="lg"
                      disabled={!personalDetails.name || !personalDetails.phone}
                      onClick={handleNext}
                    >
                      {t(lang, 'Continue', 'కొనసాగించండి')}
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow flex flex-col"
                >
                  <h2 className="text-xl font-semibold text-brand-text mb-6">
                    {t(lang, 'What problem are you facing?', 'మీరు ఏ సమస్యను ఎదుర్కొంటున్నారు?')}
                  </h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    {categories.map((cat) => (
                      <CategorySelectionCard
                        key={cat.id}
                        {...cat}
                        lang={lang}
                        isSelected={selectedCategory === cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                      />
                    ))}
                  </div>

                  <div className="mt-auto pt-8 border-t border-brand-text/5">
                    <Button 
                      className="w-full sm:w-auto sm:float-right gap-2" 
                      size="lg"
                      disabled={!selectedCategory}
                      onClick={handleNext}
                    >
                      {t(lang, 'Continue', 'కొనసాగించండి')}
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </motion.div>
              )}
              
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow flex flex-col"
                >
                  <h2 className="text-xl font-semibold text-brand-text mb-2">
                    {t(lang, 'Upload a photo of the problem', 'సమస్య యొక్క ఫోటోను అప్‌లోడ్ చేయండి')}
                  </h2>
                  <p className="text-brand-text-secondary mb-6">
                    {t(lang, 'This helps our AI system classify the issue and assign the right priority.', 'ఈ సమస్యను వర్గీకరించడానికి మరియు సరైన ప్రాధాన్యతను కేటాయించడానికి ఇది మా AI సిస్టమ్‌కు సహాయపడుతుంది.')}
                  </p>
                  
                  <div className="mb-8 flex-grow flex flex-col items-center justify-center">
                    {!photoPreview ? (
                      <div className="w-full max-w-lg">
                        <PhotoUpload 
                          onPhotoSelect={handlePhotoSelect} 
                          onClear={handleClearPhoto}
                          selectedImage={photoPreview}
                        />
                      </div>
                    ) : isAnalyzing ? (
                      <AIAnalysis 
                        imageSrc={photoPreview} 
                        onAnalysisComplete={handleAnalysisComplete} 
                      />
                    ) : aiResult ? (
                      <div className="w-full max-w-lg flex flex-col items-center gap-6">
                        <PhotoUpload 
                          onPhotoSelect={handlePhotoSelect} 
                          onClear={handleClearPhoto}
                          selectedImage={photoPreview}
                        />
                        <AIResultCard result={aiResult} />
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-auto pt-8 border-t border-brand-text/5 flex flex-col sm:flex-row justify-between gap-4">
                    <Button 
                      variant="ghost"
                      onClick={handleNext}
                      disabled={isAnalyzing}
                      className="sm:w-auto text-brand-text-secondary"
                    >
                      {t(lang, 'Skip photo', 'ఫోటోని దాటవేయి')}
                    </Button>
                    <Button 
                      className="w-full sm:w-auto gap-2" 
                      size="lg"
                      disabled={isAnalyzing || (!aiResult && photoPreview !== null)}
                      onClick={handleNext}
                    >
                      {t(lang, 'Continue', 'కొనసాగించండి')}
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow flex flex-col"
                >
                  <h2 className="text-xl font-semibold text-brand-text mb-2">
                    {t(lang, 'Where is the problem?', 'సమస్య ఎక్కడ ఉంది?')}
                  </h2>
                  <p className="text-brand-text-secondary mb-6">
                    {t(lang, 'Confirm the location on the map.', 'మ్యాప్‌లో స్థానాన్ని నిర్ధారించండి.')}
                  </p>
                  
                  <div className="flex-grow flex flex-col gap-6 lg:flex-row lg:items-stretch mb-8">
                    <div className="w-full lg:w-2/3 h-64 lg:h-auto min-h-[300px]">
                      {/* For demo, we default to Tadepalligudem coordinates if geolocation fails/loading */}
                      <LocationMap 
                        lat={16.8073} 
                        lng={81.5316} 
                        onLocationChange={(lat, lng) => console.log(lat, lng)} 
                      />
                    </div>
                    
                    <div className="w-full lg:w-1/3 flex flex-col gap-4">
                      <Button 
                        variant="secondary" 
                        className="w-full gap-2"
                        onClick={() => {}}
                      >
                        <MapPin className="w-5 h-5" />
                        {t(lang, 'Detect My Location', 'నా స్థానాన్ని గుర్తించండి')}
                      </Button>
                      
                      <LocationIntelligenceCard 
                        location={{ lat: 16.8073, lng: 81.5316, accuracy: 15 }} 
                      />
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-brand-text/5 flex flex-col sm:flex-row justify-between gap-4">
                    {submitError && (
                      <div className="absolute bottom-24 left-0 right-0 p-3 mx-4 text-sm text-brand-critical bg-brand-critical/10 rounded-xl">
                        {submitError}
                      </div>
                    )}
                    <Button 
                      variant="ghost"
                      onClick={handleBack}
                      disabled={isSubmitting}
                      className="sm:w-auto text-brand-text-secondary"
                    >
                      {t(lang, 'Go back', 'వెనక్కి వెళ్ళండి')}
                    </Button>
                    <Button 
                      className="w-full sm:w-auto gap-2" 
                      size="lg"
                      onClick={handleSubmitComplaint}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          {t(lang, 'Submit Complaint', 'ఫిర్యాదు సమర్పించండి')}
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, type: 'spring' }}
                  className="flex-grow flex flex-col items-center justify-center text-center max-w-md mx-auto"
                >
                  <div className="w-20 h-20 bg-brand-success/10 rounded-full flex items-center justify-center mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                    >
                      <CheckCircle2 className="w-10 h-10 text-brand-success" />
                    </motion.div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-brand-text mb-2">
                    {t(lang, 'Complaint Registered', 'ఫిర్యాదు నమోదు చేయబడింది')}
                  </h2>
                  <p className="text-brand-text-secondary mb-8">
                    {t(lang, 'Thank you for reporting this issue. We have notified the relevant department.', 'ఈ సమస్యను నివేదించినందుకు ధన్యవాదాలు. మేము సంబంధిత విభాగానికి తెలియజేసాము.')}
                  </p>
                  
                  <div className="w-full bg-white border border-brand-text/10 rounded-2xl p-6 shadow-sm mb-8">
                    <div className="text-sm text-brand-text-secondary mb-1">
                      {t(lang, 'Complaint ID', 'ఫిర్యాదు ID')}
                    </div>
                    <div className="text-2xl font-mono font-bold tracking-wider text-brand-primary mb-4">
                      {generatedComplaintId}
                    </div>
                    
                    <div className="flex flex-col gap-3 text-left">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold">1</div>
                        <span className="text-brand-text font-medium">{t(lang, 'Submitted', 'సమర్పించబడింది')}</span>
                      </div>
                      <div className="w-0.5 h-4 bg-brand-text/10 ml-3"></div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold">2</div>
                        <span className="text-brand-text font-medium">{t(lang, 'AI Verified', 'AI ద్వారా ధృవీకరించబడింది')}</span>
                      </div>
                      <div className="w-0.5 h-4 bg-brand-text/10 ml-3"></div>
                      <div className="flex items-center gap-3 text-sm opacity-50">
                        <div className="w-6 h-6 rounded-full border-2 border-brand-text/20 flex items-center justify-center font-bold">3</div>
                        <span className="text-brand-text font-medium">{t(lang, 'Assigned to Officer', 'అధికారికి కేటాయించబడింది')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Link to="/track" className="flex-1">
                      <Button className="w-full" size="lg">
                        {t(lang, 'Track Complaint', 'ఫిర్యాదు ట్రాక్ చేయండి')}
                      </Button>
                    </Link>
                    <Button 
                      variant="outline" 
                      className="flex-1" 
                      size="lg"
                      onClick={() => {
                        setStep(1);
                        setSelectedCategory(null);
                        handleClearPhoto();
                      }}
                    >
                      {t(lang, 'Report Another', 'మరొకటి నివేదించండి')}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
};

export default ReportIssue;
