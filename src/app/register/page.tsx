'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { DemoDisclaimer } from '@/components/layout/DemoDisclaimer';
import { getAssetPath } from '@/utils/assetPath';
import { Modal } from '@/components/common/Modal';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeConsent, setAgreeConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirmPassword) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify your entry.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (!agreeConsent) {
      setErrorMsg('Please review and accept the Terms and Conditions.');
      return;
    }

    setErrorMsg('');
    setShowVerificationModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 antialiased overflow-x-hidden">
      <DemoDisclaimer />

      {/* Main Container - 70:30 Desktop Split Layout (Independent full-screen experience without website Navbar) */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-screen">
        {/* ===================================================================
            LEFT 70%: PHOTOGRAPHIC HERO & BRANDING WITH PURPLE/BLUE OVERLAY
            Smooth slide-in from left (700ms cubic-bezier transition)
            =================================================================== */}
        <section
          className="relative w-full lg:w-[70%] min-h-[360px] sm:min-h-[440px] lg:min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-16 text-white overflow-hidden bg-[#0F0C20] animate-in fade-in slide-in-from-left duration-700 ease-out fill-mode-both"
          aria-label="Welcome showcase"
        >
          {/* Professional Commercial District Background Image */}
          <Image
            src={getAssetPath('/images/auth/commercial-district.jpg')}
            alt="Modern commercial district and vibrant business environment"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover object-center"
          />

          {/* Transparent Purple / Blue Gradient Tint Overlay keeping photo clearly visible */}
          <div className="absolute inset-0 bg-[#0B132B]/55 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-[#2E1065]/40 to-[#0B132B]/65" />
          <div className="absolute inset-0 bg-radial from-blue-600/20 via-transparent to-transparent" />

          {/* Top Left: PICK DISCOUNT Wordmark */}
          <div className="relative z-10 flex items-center justify-between">
            <Link href="/" className="inline-block group focus:outline-none" aria-label="Back to Homepage">
              <span className="text-2xl sm:text-3xl font-black tracking-tight font-sans drop-shadow-md">
                <span className="text-white">PICK</span>
                <span className="text-[#249C91] ml-1.5">DISCOUNT</span>
              </span>
            </Link>

            <Link
              href="/"
              className="text-xs font-semibold text-white/80 hover:text-white px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          {/* Bottom Left Content: Headline + Caption */}
          <div className="relative z-10 max-w-2xl mt-12 lg:mt-auto space-y-4 pb-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-md">
              Discover More.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-indigo-200 to-teal-200">
                Experience Better.
              </span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed font-normal max-w-xl drop-shadow-xs">
              Join a community that helps you discover trusted local businesses and exclusive experiences.
            </p>
          </div>
        </section>

        {/* ===================================================================
            RIGHT 30%: CLEAN REGISTRATION FORM
            Smooth slide-in from right (700ms cubic-bezier transition)
            =================================================================== */}
        <section
          className="w-full lg:w-[30%] bg-white flex flex-col justify-center px-6 sm:px-10 lg:px-8 xl:px-12 py-10 lg:py-12 border-t lg:border-t-0 lg:border-l border-slate-200/80 shadow-xl z-10 animate-in fade-in slide-in-from-right duration-700 ease-out fill-mode-both"
          aria-label="Registration form"
        >
          <div className="w-full max-w-sm mx-auto space-y-6">
            {/* Header */}
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Create Your Account
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Sign up to discover, rate and save exclusive deals.
              </p>
            </div>

            {/* Error banner */}
            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#249C91] text-xs sm:text-sm text-slate-900 bg-slate-50/50 hover:bg-white focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#249C91] text-xs sm:text-sm text-slate-900 bg-slate-50/50 hover:bg-white focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#249C91] text-xs sm:text-sm text-slate-900 bg-slate-50/50 hover:bg-white focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#249C91] text-xs sm:text-sm text-slate-900 bg-slate-50/50 hover:bg-white focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Terms and Conditions Checkbox */}
              <div className="pt-1">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600 leading-normal">
                  <input
                    type="checkbox"
                    required
                    checked={agreeConsent}
                    onChange={(e) => setAgreeConsent(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded text-[#249C91] focus:ring-[#249C91] border-slate-300 cursor-pointer"
                  />
                  <span>
                    I agree to the{' '}
                    <span className="text-slate-900 font-semibold hover:underline">Terms and Conditions</span> and{' '}
                    <span className="text-slate-900 font-semibold hover:underline">Privacy Policy</span>.
                  </span>
                </label>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-500/25 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 mt-2 cursor-pointer"
              >
                Create Account
              </button>
            </form>

            {/* Existing Login link */}
            <div className="text-center text-xs text-slate-500 pt-3 border-t border-slate-100">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-blue-600 hover:text-blue-700 hover:underline">
                Log In
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Email Verification State Modal */}
      <Modal
        isOpen={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
        title="Verify Your Email Address"
        subtitle="Complete your registration"
        maxWidth="md"
      >
        <div className="text-center py-4 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#249C91] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-slate-900">
              Confirmation Email Sent
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              We have sent an activation link to <span className="font-semibold text-slate-800">{email || 'your email'}</span>. Please confirm your email to activate all account privileges.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => {
                setShowVerificationModal(false);
                router.push('/owner/dashboard');
              }}
              className="flex-1 py-2.5 px-4 bg-[#249C91] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-[#21766C] cursor-pointer"
            >
              Go to Owner Portal
            </button>
            <button
              type="button"
              onClick={() => {
                setShowVerificationModal(false);
                router.push('/');
              }}
              className="flex-1 py-2.5 px-4 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-200/80 cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
