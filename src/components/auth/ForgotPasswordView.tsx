import { FC, useState } from 'react';
import Button from '../ui/Button';
import { useLanguageStore, t } from '../../hooks/useLanguageStore';

interface Props {
  onBackToLogin: () => void;
}

const ForgotPasswordView: FC<Props> = ({ onBackToLogin }) => {
  const { lang } = useLanguageStore();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="mb-2">
        <h3 className="text-2xl font-bold text-brand-text mb-2">
          {t(lang, 'Reset your password', 'మీ పాస్‌వర్డ్‌ని రీసెట్ చేయండి')}
        </h3>
        <p className="text-sm text-brand-text-secondary leading-relaxed">
          {t(lang, "Enter your registered email address and we'll send you instructions to reset your password.", "మీ నమోదిత ఇమెయిల్ చిరునామాను నమోదు చేయండి మరియు మీ పాస్‌వర్డ్‌ని రీసెట్ చేయడానికి మేము మీకు సూచనలను పంపుతాము.")}
        </p>
      </div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-semibold text-brand-text mb-2">
              {t(lang, 'Email address', 'ఇమెయిల్ చిరునామా')}
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder={t(lang, 'Enter your email', 'మీ ఇమెయిల్ నమోదు చేయండి')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                className="w-full px-4 py-3 bg-white rounded-xl border border-brand-text/20 text-brand-text font-medium outline-none transition-all"
                style={{
                  borderColor: focusedField === 'email' ? '#14B8A6' : '',
                  boxShadow: focusedField === 'email' ? '0 0 0 3px rgba(20, 184, 166, 0.15)' : 'none'
                }}
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full mt-2 shadow-sm" disabled={!email}>
            {t(lang, 'Send Reset Link', 'రీసెట్ లింక్ పంపండి')}
          </Button>
        </form>
      ) : (
        <div className="p-4 bg-brand-success/10 rounded-xl border border-brand-success/20 mb-4">
          <p className="text-sm text-brand-success font-medium text-center">
            {t(lang, 'Check your inbox for the password reset link.', 'పాస్‌వర్డ్ రీసెట్ లింక్ కోసం మీ ఇన్‌బాక్స్‌ని తనిఖీ చేయండి.')}
          </p>
        </div>
      )}

      <div className="mt-2 pt-6 border-t border-brand-text/10 text-center">
        <button 
          onClick={onBackToLogin}
          className="text-sm font-semibold text-brand-text-secondary hover:text-brand-text transition-colors"
        >
          {t(lang, 'Back to Login', 'తిరిగి లాగిన్‌కి')}
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordView;
