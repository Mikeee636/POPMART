import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import {
  Mail,
  Lock,
  User,
  ArrowLeft
} from 'lucide-react';

/**
 * Custom eye icon with eyelashes: closed eyelid when hidden, open eye when visible.
 */
const PasswordEyeIcon = ({ open, className = 'w-4 h-4' }) =>
  open ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 4.5V2.5" />
      <path d="M7.5 6L6 4.2" />
      <path d="M16.5 6L18 4.2" />
      <path d="M2.5 12.5C5 7.8 8.3 6 12 6s7 1.8 9.5 6.5C19 17.2 15.7 19 12 19s-7-1.8-9.5-6.5Z" />
      <circle cx="12" cy="12.5" r="2.75" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 10.5c2.2 3.2 5.4 4.8 9 4.8s6.8-1.6 9-4.8" />
      <path d="M12 15.3v2.5" />
      <path d="M7.5 14.3l-1.3 2.2" />
      <path d="M16.5 14.3l1.3 2.2" />
      <path d="M4.3 12.3l-1.5 1.6" />
      <path d="M19.7 12.3l1.5 1.6" />
    </svg>
  );

export const AuthPage = () => {
  const { loginAdmin, registerAdmin, showToast } = useStore();

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login Form State (pre-filled with official admin credentials)
  const [loginForm, setLoginForm] = useState({
    email: 'admin@popmart.com',
    password: 'admin123'
  });

  // Register Form State
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    role: 'Admin',
    password: '',
    confirmPassword: ''
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginForm.email.trim()) {
      showToast('Harap masukkan email.', 'error');
      return;
    }

    const res = loginAdmin({
      email: loginForm.email.trim()
    });

    if (res && res.success) {
      if (res.role === 'Admin') {
        window.location.hash = '#/admin';
      } else {
        // Alihkan role User / Customer ke halaman Toko
        window.location.hash = '#/';
      }
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!registerForm.name.trim() || !registerForm.email.trim()) {
      showToast('Harap lengkapi semua kolom yang wajib diisi.', 'error');
      return;
    }

    if (registerForm.password && registerForm.password !== registerForm.confirmPassword) {
      showToast('Konfirmasi password tidak cocok!', 'error');
      return;
    }

    registerAdmin({
      name: registerForm.name,
      email: registerForm.email,
      role: registerForm.role,
      avatar: ''
    });

    // Otomatis isi email di form login dan redirect ke tampilan login
    setLoginForm({
      email: registerForm.email,
      password: registerForm.password || ''
    });

    // Reset formulir register
    setRegisterForm({
      name: '',
      email: '',
      role: 'Admin',
      password: '',
      confirmPassword: ''
    });

    // Redirect ke halaman login
    setIsLoginMode(true);
  };

  const handleForgotPassword = () => {
    showToast('Gunakan password default: admin123 untuk akun Admin resmi.', 'info');
  };

  return (
    <>
      {/* ============================================================== */}
      {/* MOBILE PORTRAIT VIEW (< lg & portrait)                         */}
      {/* ============================================================== */}
      <div className="lg:hidden landscape:hidden h-[100dvh] w-full flex flex-col bg-[#fffaf5] dark:bg-zinc-950 overflow-hidden font-sans selection:bg-red-600 selection:text-white">
        {/* Top Banner with Pop Mart Theme Park Background */}
        <div
          className={`relative w-full shrink-0 bg-cover bg-no-repeat flex flex-col justify-between px-6 pt-5 pb-11 transition-all duration-300 ${
            isLoginMode ? 'h-[40dvh] min-h-[255px]' : 'h-[28dvh] min-h-[180px]'
          }`}
          style={{
            backgroundImage: "url('/images/popmart-theme-park.jpg')",
            backgroundPosition: 'center 35%'
          }}
        >
          {/* Overlay matching desktop */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.68) 100%)'
            }}
          />

          {/* Top Logo */}
          <div className="relative z-10">
            <img
              src="/popmart-red-logo.png"
              alt="POP MART"
              className="h-8 w-auto object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)]"
            />
          </div>

          {/* Headline (shown in Login mode like the reference image) */}
          {isLoginMode && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 text-white space-y-1"
            >
              <h1 className="text-[28px] font-black leading-[1.12] tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
                Every big thing starts small
              </h1>
              <p className="text-xs text-white/90 font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                Log in and continue exploring the official Pop Mart universe.
              </p>
            </motion.div>
          )}
        </div>

        {/* Bottom Rounded Auth Sheet */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 -mt-6 flex-1 min-h-0 bg-[#fffaf5] dark:bg-zinc-900 rounded-t-[32px] px-6 pt-7 pb-6 shadow-[0_-12px_40px_rgba(0,0,0,0.22)] flex flex-col justify-center overflow-y-auto"
        >
          {!isLoginMode && (
            <button
              type="button"
              onClick={() => setIsLoginMode(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 mb-3 self-start cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to login
            </button>
          )}

          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight mb-4">
            {isLoginMode ? 'Login' : 'Sign Up'}
          </h2>

          {isLoginMode ? (
            <form onSubmit={handleLoginSubmit} className="space-y-3.5 flex-1 flex flex-col">
              {/* Quick Account Switcher */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLoginForm({ email: 'admin@popmart.com', password: 'admin123' })}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                    loginForm.email === 'admin@popmart.com'
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                      : 'bg-white hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                  }`}
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => setLoginForm({ email: 'customer@gmail.com', password: 'customer123' })}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                    loginForm.email === 'customer@gmail.com'
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                      : 'bg-white hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                  }`}
                >
                  Customer
                </button>
              </div>

              {/* Email */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3.5 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                <Mail className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="Email"
                  className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                />
              </div>

              {/* Password */}
              <div>
                <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3.5 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                  <Lock className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="Password"
                    className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white p-1"
                    aria-label="Toggle password"
                  >
                    <PasswordEyeIcon open={showPassword} className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right mt-1.5">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer transition"
                  >
                    Forgot your password?
                  </button>
                </div>
              </div>

              {/* Primary Action Button ("Log in" Pop Mart Red) */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#e50012] hover:bg-[#c90010] active:bg-[#a8000d] text-white font-bold text-sm shadow-lg shadow-red-600/30 transition-all duration-200 cursor-pointer active:scale-[0.99] mt-1"
              >
                Log in
              </button>

              <div className="text-center pt-2 text-xs text-zinc-500 dark:text-zinc-400 mt-auto">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsLoginMode(false)}
                  className="font-bold text-[#e50012] dark:text-red-400 hover:underline cursor-pointer"
                >
                  Sign up
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3 flex-1 flex flex-col">
              {/* Name */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                <User className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                <input
                  type="text"
                  required
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                <Mail className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                <input
                  type="email"
                  required
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  placeholder="Email"
                  className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                />
              </div>

              {/* Password */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                <Lock className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  placeholder="Password"
                  className="w-full bg-transparent text-sm font-mono text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white p-0.5"
                  aria-label="Toggle password"
                >
                  <PasswordEyeIcon open={showPassword} className="w-4 h-4" />
                </button>
              </div>

              {/* Confirm Password */}
              <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                <Lock className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                  placeholder="Confirm password"
                  className="w-full bg-transparent text-sm font-mono text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(prev => !prev)}
                  className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white p-0.5"
                  aria-label="Toggle confirm password"
                >
                  <PasswordEyeIcon open={showConfirmPassword} className="w-4 h-4" />
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#e50012] hover:bg-[#c90010] active:bg-[#a8000d] text-white font-bold text-sm shadow-lg shadow-red-600/30 transition-all duration-200 cursor-pointer active:scale-[0.99] mt-2"
              >
                Sign Up
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* ============================================================== */}
      {/* DESKTOP & MOBILE LANDSCAPE VIEW (lg+ atau landscape)           */}
      {/* ============================================================== */}
      <div className="hidden lg:flex landscape:flex min-h-[100dvh] lg:h-screen lg:max-h-screen w-full relative items-center justify-center p-4 sm:p-5 lg:p-10 overflow-y-auto lg:overflow-hidden font-sans selection:bg-red-600 selection:text-white">
      {/* ============================================================== */}
      {/* 1. BACKGROUND IMAGE (Pop Mart Theme Park - Gambar Kedua)       */}
      {/* ============================================================== */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: "url('/images/popmart-theme-park.jpg')",
          backgroundPosition: 'center 35%'
        }}
      />

      {/* ============================================================== */}
      {/* 2. HIGHLIGHTING & STUDIO LIGHTING OVERLAY                       */}
      {/* Memberi efek highlight terpusat & vignette sinematik          */}
      {/* ============================================================== */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 75% 65% at 38% 45%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.06) 42%, rgba(0, 0, 0, 0.35) 75%, rgba(0, 0, 0, 0.72) 100%),
            linear-gradient(to right, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.22) 45%, rgba(0, 0, 0, 0.38) 100%)
          `
        }}
      />
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/35" />
      <div className="fixed top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-300/10 rounded-full blur-[120px] pointer-events-none" />

      {/* ============================================================== */}
      {/* 3. LOGO POP MART (Mentok Kiri Atas)                            */}
      {/* ============================================================== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute top-3 left-4 sm:top-4 sm:left-6 lg:top-5 lg:left-8 z-30"
      >
        <img
          src="/popmart-red-logo.png"
          alt="POP MART"
          className="h-9 sm:h-11 lg:h-12 w-auto object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.7)]"
        />
      </motion.div>

      {/* ============================================================== */}
      {/* 4. MAIN FOREGROUND CONTENT CONTAINER                           */}
      {/* ============================================================== */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-center max-lg:pt-10 max-lg:pb-4 lg:h-full">
        
        {/* Row: Left Showcase Text + Right Floating Auth Card */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-center w-full py-2 lg:py-4">
          
          {/* LEFT SIDE: Big Bold Headline (Sesuai Desain Gambar 1) */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="sm:col-span-6 lg:col-span-7 xl:col-span-7 text-white space-y-3 lg:space-y-6 max-w-xl"
          >
            <h1 className="text-3xl md:text-4xl lg:text-[56px] font-black leading-[1.2] lg:leading-[1.22] tracking-normal text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
              Every big thing <br />starts small
            </h1>
            <p className="text-sm md:text-base lg:text-xl text-white/95 font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] leading-relaxed">
              Log in and continue exploring the official Pop Mart universe.
            </p>
          </motion.div>

          {/* RIGHT SIDE: Floating Login/Register Card (Sesuai Desain Gambar 1) */}
          <div className="sm:col-span-6 lg:col-span-5 xl:col-span-5 flex justify-center sm:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[440px] bg-[#fffaf5] dark:bg-zinc-900/95 backdrop-blur-2xl rounded-[28px] lg:rounded-[42px] p-5 lg:p-9 shadow-[0_30px_70px_rgba(0,0,0,0.45)] border border-white/60 dark:border-zinc-800 transition-all duration-300"
            >
              
              {/* Card Title */}
              <h2 className="text-xl lg:text-[26px] font-bold text-zinc-900 dark:text-white text-center mb-4 lg:mb-6 tracking-tight">
                {isLoginMode ? 'Log in to your account' : 'Create your account'}
              </h2>

              {/* ======================= */}
              {/* LOGIN FORM              */}
              {/* ======================= */}
              {isLoginMode ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Quick Account Switcher */}
                  <div className="flex items-center gap-2 pb-1">
                    <button
                      type="button"
                      onClick={() => setLoginForm({ email: 'admin@popmart.com', password: 'admin123' })}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                        loginForm.email === 'admin@popmart.com'
                          ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                          : 'bg-white hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                      }`}
                    >
                      Admin
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginForm({ email: 'customer@gmail.com', password: 'customer123' })}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                        loginForm.email === 'customer@gmail.com'
                          ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                          : 'bg-white hover:bg-zinc-100 text-zinc-700 border-zinc-200'
                      }`}
                    >
                      Customer
                    </button>
                  </div>

                  {/* Email address */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Email address
                    </label>
                    <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3.5 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                      <Mail className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                      <input
                        type="email"
                        required
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                        placeholder="Enter your email"
                        className="w-full bg-transparent text-xs sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Password
                    </label>
                    <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3.5 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                      <Lock className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        placeholder="Enter your password"
                        className="w-full bg-transparent text-xs sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(prev => !prev)}
                        className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white p-1"
                        aria-label="Toggle password"
                      >
                        <PasswordEyeIcon open={showPassword} className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Forgot your password? Link */}
                    <div className="text-right mt-1.5">
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-[11px] sm:text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer transition"
                      >
                        Forgot your password?
                      </button>
                    </div>
                  </div>

                  {/* Primary Action Button ("Log in" Pop Mart Red) */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#e50012] hover:bg-[#c90010] active:bg-[#a8000d] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition-all duration-200 cursor-pointer active:scale-[0.99] mt-3"
                  >
                    Log in
                  </button>

                  {/* Switch to Register Link */}
                  <div className="text-center pt-3 text-xs text-zinc-500 dark:text-zinc-400">
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setIsLoginMode(false)}
                      className="font-bold text-[#e50012] dark:text-red-400 hover:underline cursor-pointer"
                    >
                      Sign up
                    </button>
                  </div>
                </form>
              ) : (
                /* ======================= */
                /* REGISTER FORM           */
                /* ======================= */
                <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                  {/* Your Name */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                      <User className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                      <input
                        type="text"
                        required
                        value={registerForm.name}
                        onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                        placeholder="Michael"
                        className="w-full bg-transparent text-xs sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email address */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Email address <span className="text-red-500">*</span>
                    </label>
                    <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                      <Mail className="w-4 h-4 text-zinc-700 dark:text-zinc-200 shrink-0" />
                      <input
                        type="email"
                        required
                        value={registerForm.email}
                        onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                        placeholder="michael@popmart.co.id"
                        className="w-full bg-transparent text-xs sm:text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Password & Confirm */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Password
                      </label>
                      <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={registerForm.password}
                          onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                          placeholder="••••••••"
                          className="w-full bg-transparent text-xs font-mono text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(prev => !prev)}
                          className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white p-0.5"
                          aria-label="Toggle password"
                        >
                          <PasswordEyeIcon open={showPassword} className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Konfirmasi
                      </label>
                      <div className="rounded-2xl bg-white dark:bg-zinc-800 border-[1.5px] border-zinc-400/80 dark:border-zinc-600 px-4 py-3 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500 transition-all">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          value={registerForm.confirmPassword}
                          onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                          placeholder="••••••••"
                          className="w-full bg-transparent text-xs font-mono text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(prev => !prev)}
                          className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white p-0.5"
                          aria-label="Toggle confirm password"
                        >
                          <PasswordEyeIcon open={showConfirmPassword} className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#e50012] hover:bg-[#c90010] active:bg-[#a8000d] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition-all duration-200 cursor-pointer active:scale-[0.99] mt-3"
                  >
                    Create Account
                  </button>

                  {/* Switch to Login Link */}
                  <div className="text-center pt-2 text-xs text-zinc-500 dark:text-zinc-400">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setIsLoginMode(true)}
                      className="font-bold text-[#e50012] dark:text-red-400 hover:underline cursor-pointer"
                    >
                      Log in
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};
