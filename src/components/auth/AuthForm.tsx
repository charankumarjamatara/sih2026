import { useState, FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PhoneLoginView from './PhoneLoginView';
import OTPVerifyView from './OTPVerifyView';
import EmailLoginView from './EmailLoginView';
import OfficerLoginView from './OfficerLoginView';
import ForgotPasswordView from './ForgotPasswordView';

import { auth } from '../../services/firebase';
import { GoogleAuthProvider, signInWithPopup, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';

export type AuthState = 'PHONE' | 'OTP' | 'EMAIL' | 'OFFICER' | 'FORGOT_PASSWORD';

const AuthForm: FC = () => {
  const [authState, setAuthState] = useState<AuthState>('PHONE');
  const [mobileNumber, setMobileNumber] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [error, setError] = useState<string>('');

  // Transitions
  const variants = {
    initial: { opacity: 0, x: 20, position: 'absolute' as const, width: '100%' },
    animate: { opacity: 1, x: 0, position: 'relative' as const, width: '100%', transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
    exit: { opacity: 0, x: -20, position: 'absolute' as const, width: '100%', transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      // useAuthStore listener will pick up the auth change and handle redirect
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed');
    }
  };

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible'
      });
    }
  };

  const handlePhoneSubmit = async (num: string) => {
    try {
      setError('');
      setMobileNumber(num);
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const formattedNum = `+91${num}`;
      
      const result = await signInWithPhoneNumber(auth, formattedNum, appVerifier);
      setConfirmationResult(result);
      setAuthState('OTP');
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP');
      // reset recaptcha if it failed
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = undefined;
      }
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      {error && (
        <div className="mb-4 p-3 bg-brand-critical/10 border border-brand-critical/20 text-brand-critical text-sm rounded-xl">
          {error}
        </div>
      )}
      <div id="recaptcha-container"></div>
      <AnimatePresence initial={false} custom={authState}>
        {authState === 'PHONE' && (
          <motion.div key="phone" variants={variants} initial="initial" animate="animate" exit="exit">
            <PhoneLoginView 
              onContinueWithOTP={handlePhoneSubmit} 
              onContinueWithGoogle={handleGoogleSignIn}
              onContinueWithEmail={() => setAuthState('EMAIL')}
              onSwitchToOfficer={() => setAuthState('OFFICER')}
            />
          </motion.div>
        )}
        
        {authState === 'OTP' && (
          <motion.div key="otp" variants={variants} initial="initial" animate="animate" exit="exit">
            <OTPVerifyView 
              mobileNumber={mobileNumber}
              confirmationResult={confirmationResult}
              onChangeNumber={() => setAuthState('PHONE')}
              onSwitchToEmail={() => setAuthState('EMAIL')}
            />
          </motion.div>
        )}

        {authState === 'EMAIL' && (
          <motion.div key="email" variants={variants} initial="initial" animate="animate" exit="exit">
            <EmailLoginView 
              onSwitchToOTP={() => setAuthState('PHONE')}
              onForgotPassword={() => setAuthState('FORGOT_PASSWORD')}
            />
          </motion.div>
        )}

        {authState === 'OFFICER' && (
          <motion.div key="officer" variants={variants} initial="initial" animate="animate" exit="exit">
            <OfficerLoginView 
              onSwitchToCitizen={() => setAuthState('PHONE')}
            />
          </motion.div>
        )}

        {authState === 'FORGOT_PASSWORD' && (
          <motion.div key="forgot" variants={variants} initial="initial" animate="animate" exit="exit">
            <ForgotPasswordView 
              onBackToLogin={() => setAuthState('EMAIL')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuthForm;
