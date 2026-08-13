import { FC, useState, useRef, ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import Button from '../ui/Button';

interface PhotoUploadProps {
  onPhotoSelect: (file: File) => void;
  onClear: () => void;
  selectedImage: string | null;
}

const PhotoUpload: FC<PhotoUploadProps> = ({ onPhotoSelect, onClear, selectedImage }) => {
  const { lang } = useLanguageStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onPhotoSelect(e.target.files[0]);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onPhotoSelect(e.dataTransfer.files[0]);
    }
  };

  if (selectedImage) {
    return (
      <div className="relative rounded-2xl overflow-hidden border border-brand-text/10 shadow-sm aspect-video bg-black/5">
        <img 
          src={selectedImage} 
          alt="Selected" 
          className="w-full h-full object-cover"
        />
        <button
          onClick={onClear}
          className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={cn(
        "relative flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed transition-all text-center aspect-video sm:aspect-auto sm:h-64",
        isDragging ? "border-brand-primary bg-brand-primary/5 scale-[1.02]" : "border-brand-text/20 bg-brand-background hover:bg-brand-text/5"
      )}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        capture="environment"
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center w-20 h-20 rounded-xl bg-white shadow-sm border border-brand-text/5 text-brand-primary hover:text-brand-primary/80 transition-colors"
          >
            <Camera className="w-8 h-8 mb-1" />
            <span className="text-[10px] font-semibold uppercase">{t(lang, 'Camera', 'కెమెరా')}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center w-20 h-20 rounded-xl bg-white shadow-sm border border-brand-text/5 text-brand-secondary hover:text-brand-secondary/80 transition-colors"
          >
            <Upload className="w-8 h-8 mb-1" />
            <span className="text-[10px] font-semibold uppercase">{t(lang, 'Upload', 'అప్‌లోడ్')}</span>
          </motion.button>
        </div>
        
        <div className="text-brand-text-secondary mt-2 text-sm">
          <p className="font-medium text-brand-text">
            {t(lang, 'Take a photo or upload an image', 'ఫోటో తీయండి లేదా ఇమేజ్‌ని అప్‌లోడ్ చేయండి')}
          </p>
          <p className="text-xs mt-1 opacity-75 hidden sm:block">
            {t(lang, 'Drag and drop is also supported on desktop', 'డెస్క్‌టాప్‌లో డ్రాగ్ అండ్ డ్రాప్ సపోర్ట్ చేయబడుతుంది')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PhotoUpload;
