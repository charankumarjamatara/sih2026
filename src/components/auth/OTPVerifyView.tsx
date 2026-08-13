import { FC, useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ConfirmationResult } from 'firebase/auth';

interface Props {
  mobileNumber: string;
  confirmationResult: ConfirmationResult | null;
  onChangeNumber: () => void;
  onSwitchToEmail: () => void;
}

const OTPVerifyView: FC<Props> = ({ mobileNumber, confirmationResult, onChangeNumber, onSwitchToEmail }) => {
  const { lang } = useLanguageStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const [countdown, setCountdown] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    
    // Auto submit if full
    if (index === 5 && value !== '' && newOtp.every(v => v !== '')) {
      handleSubmit(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      if (!isNaN(Number(char)) && index < 6) {
        newOtp[index] = char;
      }
    });
    setOtp(newOtp);
    if (pastedData.length >= 6) {
      handleSubmit(newOtp.join(''));
    } else {
      inputRefs.current[pastedData.length]?.focus();
    }
  };

  const [error, setError] = useState<string>('');

  const handleSubmit = async (otpString: string = otp.join('')) => {
    if (otpString.length !== 6) return;
    if (!confirmationResult) {
      setError('Session expired. Please request a new OTP.');
      return;
    }
    
    try {
      setError('');
      await confirmationResult.confirm(otpString);
      // The onAuthStateChanged listener in useAuthStore will pick this up
      const redirect = searchParams.get('redirect') || '/report';
      navigate(redirect);
    } catch (err: any) {
      setError('Invalid OTP. Please try again.');
      setOtp(Array(6).fill(''));
      inputRefs.current[0]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <div className="p-3 bg-brand-critical/10 border border-brand-critical/20 text-brand-critical text-sm rounded-xl">
          {error}
        </div>
      )}
      <div className="mb-2">
        <h3 className="text-xl font-bold text-brand-text mb-2">
          {t(lang, 'Verify your number', 'మీ నంబర్‌ను ధృవీకరించండి')}
        </h3>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          {t(lang, 'Enter the 6-digit code sent to ', 'కు పంపబడిన 6-అంకెల కోడ్‌ను నమోదు చేయండి ')}
          <span className="font-bold text-brand-text">+91 {mobileNumber.slice(0, 5)} {mobileNumber.slice(5)}</span>
        </p>
      </div>

      <div className="flex justify-between gap-2" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(-1)}
            className="w-12 h-14 text-center text-xl font-bold bg-white border border-brand-text/20 rounded-xl outline-none transition-all"
            style={{
              borderColor: focusedIndex === index || digit ? '#14B8A6' : '',
              boxShadow: focusedIndex === index ? '0 0 0 3px rgba(20, 184, 166, 0.15)' : 'none',
              color: digit ? '#0B3D91' : ''
            }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 mt-2">
        {countdown > 0 ? (
          <span className="text-sm text-brand-text-secondary font-medium">
            {t(lang, `Resend OTP in ${countdown}s`, `${countdown}s లో OTPని మళ్లీ పంపండి`)}
          </span>
        ) : (
          <button 
            onClick={() => setCountdown(30)}
            className="text-sm font-semibold text-brand-primary hover:text-brand-primary/80 transition-colors"
          >
            {t(lang, 'Resend OTP', 'OTPని మళ్లీ పంపండి')}
          </button>
        )}
        
        <button 
          onClick={onChangeNumber}
          className="text-sm font-medium text-brand-text-secondary hover:text-brand-text underline transition-colors"
        >
          {t(lang, 'Change mobile number', 'మొబైల్ నంబర్ మార్చండి')}
        </button>
      </div>
      
      <div className="mt-4 pt-6 border-t border-brand-text/10 text-center">
        <button 
          onClick={onSwitchToEmail}
          className="text-sm font-semibold text-brand-secondary hover:text-brand-secondary/80 transition-colors"
        >
          {t(lang, 'Use Email instead', 'బదులుగా ఇమెయిల్ ఉపయోగించండి')}
        </button>
      </div>
    </div>
  );
};

export default OTPVerifyView;
