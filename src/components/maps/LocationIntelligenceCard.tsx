import { FC } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Map, AlertTriangle } from 'lucide-react';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { cn } from '../../utils/cn';

interface LocationIntelligenceCardProps {
  location: {
    lat: number;
    lng: number;
    accuracy: number;
  };
}

const LocationIntelligenceCard: FC<LocationIntelligenceCardProps> = ({ location }) => {
  const { lang } = useLanguageStore();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-brand-text/5"
    >
      <div className="flex items-center gap-2 mb-6 text-brand-primary">
        <Navigation className="w-5 h-5" />
        <h3 className="font-semibold text-lg">
          {t(lang, 'Location Intelligence', 'స్థాన సమాచారం')}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-6">
        <div className="space-y-1">
          <div className="text-xs font-medium text-brand-text-secondary flex items-center gap-1">
            <Map className="w-3 h-3" />
            {t(lang, 'Area', 'ప్రాంతం')}
          </div>
          <div className="font-semibold text-brand-text">Tadepalligudem</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-medium text-brand-text-secondary flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {t(lang, 'Locality', 'ప్రాంతం')}
          </div>
          <div className="font-semibold text-brand-text">XYZ Colony</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-medium text-brand-text-secondary">
            {t(lang, 'Road Importance', 'రోడ్డు ప్రాముఖ్యత')}
          </div>
          <div className="font-semibold text-brand-critical">High (Main Road)</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-medium text-brand-text-secondary">
            {t(lang, 'Nearby Landmark', 'సమీప ల్యాండ్‌మార్క్')}
          </div>
          <div className="font-semibold text-brand-text">Govt. School (180m)</div>
        </div>
      </div>

      <div className="mt-5 p-3 rounded-xl bg-brand-text/5 text-xs text-brand-text-secondary flex items-center justify-between">
        <div className="flex flex-col">
          <span>{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</span>
          <span className="opacity-70">{t(lang, 'Accuracy', 'ఖచ్చితత్వం')}: ±{Math.round(location.accuracy)}m</span>
        </div>
        <div className="text-[10px] uppercase font-bold tracking-wider text-brand-primary bg-brand-primary/10 px-2 py-1 rounded">
          GPS Active
        </div>
      </div>
    </motion.div>
  );
};

export default LocationIntelligenceCard;
