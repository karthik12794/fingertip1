import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Lock, Phone, KeyRound, CheckCircle, AlertCircle, Eye, EyeOff, Loader2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: () => void;
}

export const UserAuthModal: React.FC<Props> = ({ isOpen, onClose, onSuccessLogin }) => {
  const { setUser, triggerConfetti, addNotification } = useApp();
  const [tab, setTab] = useState<'login' | 'signup' | 'forgot'>('login');

  // Form states
  const [name, setName] = useState('');
  const [username, setUsername] = useState('karthik');
  const [phone, setPhone] = useState('9888877777');
  const [password, setPassword] = useState('pass1234');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Status & Validation
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  // OTP Verification Modal
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  // Password strength logic
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { label: '', score: 0, color: 'bg-neutral-700' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (/[A-Z]/.test(pass) || /[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass) && pass.length >= 8) score++;

    if (score <= 1) return { label: 'Weak', score: 1, color: 'bg-rose-500' };
    if (score === 2) return { label: 'Medium', score: 2, color: 'bg-amber-500' };
    return { label: 'Strong', score: 3, color: 'bg-emerald-500' };
  };

  const passStrength = getPasswordStrength(password);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (username === 'karthik' && (password === 'pass1234' || password.length >= 4)) {
        setUser({
          id: 'usr-101',
          name: 'Karthik Kandimalla',
          username: username,
          phone: '+91 98888 77777',
          dob: '1998-05-14',
          age: 28,
          fatherName: 'Srinivas Rao',
          motherName: 'Laxmi Devi',
          bloodGroup: 'O+',
          hobbies: 'Technology, Cricket, Travel',
          photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
          referralCode: 'FT24873',
          walletBalance: 2450,
        });
        triggerConfetti();
        addNotification({
          title: 'Login Successful',
          message: `Welcome back, Karthik!`,
          type: 'system',
        });
        onSuccessLogin();
      } else {
        setErrorMsg('Invalid Username Or Password');
      }
    }, 1500);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name || !username || !password || !confirmPassword || !phone) {
      setErrorMsg('Please fill all required fields');
      return;
    }

    if (username.toLowerCase() === 'admin' || username.toLowerCase() === 'existinguser') {
      setErrorMsg('Duplicate Username! Please choose another.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    if (passStrength.label === 'Weak') {
      setErrorMsg('Password is too weak. Strong Password Required.');
      return;
    }

    // Generate random 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setShowOtpModal(true);
    setEnteredOtp('');
    setOtpError('');
  };

  const handleVerifyOtp = () => {
    if (enteredOtp !== generatedOtp) {
      setOtpError('Invalid OTP Code. Please enter ' + generatedOtp);
      return;
    }

    setShowOtpModal(false);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSignupSuccess(true);
      triggerConfetti();

      setUser({
        id: `usr-${Date.now()}`,
        name: name,
        username: username,
        phone: `+91 ${phone}`,
        referralCode: `FT${Math.floor(10000 + Math.random() * 90000)}`,
        walletBalance: 100, // Sign up bonus!
      });

      addNotification({
        title: 'Signup Successful! 🎉',
        message: 'Your account is verified. Welcome to FingerTip!',
        type: 'system',
      });

      setTimeout(() => {
        setSignupSuccess(false);
        setTab('login');
      }, 1500);
    }, 1200);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) {
      setErrorMsg('Please enter your username');
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setShowOtpModal(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-md bg-neutral-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(234,179,8,0.2)] text-white"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white transition-colors"
        >
          ✕
        </button>

        {/* Tab Switcher */}
        <div className="flex bg-neutral-950 p-1 rounded-2xl border border-neutral-800 mb-6">
          <button
            onClick={() => {
              setTab('login');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              tab === 'login'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            User Login
          </button>
          <button
            onClick={() => {
              setTab('signup');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              tab === 'signup'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            User Signup
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username (e.g. karthik)"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:border-amber-400 outline-none text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-10 py-2.5 text-sm focus:border-amber-400 outline-none text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-neutral-400 hover:text-amber-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setTab('forgot')}
                className="text-xs text-amber-400 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Checking Credentials...</span>
                </>
              ) : (
                <>
                  <span>Login to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* SIGNUP FORM */}
        {tab === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-3">
            {signupSuccess ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-white">Signup Successful!</h3>
                <p className="text-xs text-neutral-400">
                  Redirecting to Login screen...
                </p>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Kandimalla"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-amber-400 outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose unique username"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-amber-400 outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile number"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-amber-400 outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-amber-400 outline-none text-white"
                  />
                  {/* Strength Meter */}
                  {password && (
                    <div className="mt-1.5 space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-neutral-400">Password Strength:</span>
                        <span
                          className={`font-semibold ${
                            passStrength.label === 'Strong'
                              ? 'text-emerald-400'
                              : passStrength.label === 'Medium'
                              ? 'text-amber-400'
                              : 'text-rose-400'
                          }`}
                        >
                          {passStrength.label}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden flex gap-1">
                        <div
                          className={`h-full flex-1 rounded-full ${
                            passStrength.score >= 1 ? passStrength.color : 'bg-neutral-800'
                          }`}
                        />
                        <div
                          className={`h-full flex-1 rounded-full ${
                            passStrength.score >= 2 ? passStrength.color : 'bg-neutral-800'
                          }`}
                        />
                        <div
                          className={`h-full flex-1 rounded-full ${
                            passStrength.score >= 3 ? passStrength.color : 'bg-neutral-800'
                          }`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-amber-400 outline-none text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Send OTP & Verify</span>
                </button>
              </>
            )}
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {tab === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <h3 className="text-sm font-bold text-white mb-2">Reset Password</h3>
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Enter Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your registered username"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-amber-400 outline-none text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-colors"
            >
              Get OTP to Reset
            </button>
            <div className="text-center">
              <button
                type="button"
                onClick={() => setTab('login')}
                className="text-xs text-neutral-400 hover:text-white"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}

        {/* OTP VERIFICATION MODAL OVERLAY */}
        <AnimatePresence>
          {showOtpModal && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="absolute inset-0 z-50 bg-neutral-950 p-6 rounded-3xl flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400">
                <KeyRound className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-lg font-bold text-white">OTP Verification</h4>
                <p className="text-xs text-neutral-400 mt-1">
                  Enter the 6-digit verification code sent to your phone.
                </p>
                <div className="mt-2 inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400 text-xs font-mono font-bold">
                  Demo OTP Code: {generatedOtp}
                </div>
              </div>

              {otpError && (
                <div className="text-xs text-rose-400 bg-rose-500/10 px-3 py-1 rounded-lg">
                  {otpError}
                </div>
              )}

              <input
                type="text"
                maxLength={6}
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                placeholder="******"
                className="w-36 tracking-[0.5em] text-center bg-neutral-900 border-2 border-amber-400/80 rounded-xl py-2 text-xl font-mono text-white outline-none"
              />

              <div className="flex gap-2 w-full pt-2">
                <button
                  type="button"
                  onClick={() => setShowOtpModal(false)}
                  className="flex-1 py-2 bg-neutral-800 text-neutral-300 text-xs font-semibold rounded-xl hover:bg-neutral-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="flex-1 py-2 bg-amber-500 text-black text-xs font-bold rounded-xl hover:bg-amber-400"
                >
                  Verify & Proceed
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
