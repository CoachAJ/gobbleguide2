import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-sm bg-white dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center px-4 py-4 justify-between sticky top-0 z-10 bg-white/90 dark:bg-background-dark/90 backdrop-blur-sm">
        <button 
          onClick={() => navigate('/login')}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-[#181113] dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Sign Up</h2>
      </div>

      <div className="flex flex-col px-6 pb-6 pt-2">
        {/* Brand / Headline */}
        <div className="flex flex-col items-center mb-6">
          <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
            <span className="material-symbols-outlined text-4xl">local_laundry_service</span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight text-center text-gray-900 dark:text-white">Join the <span className="text-primary">Sudsy</span> Squad</h1>
          <p className="text-gray-500 dark:text-gray-400 text-base font-medium leading-normal mt-2 text-center">Fresh laundry is just a tap away.</p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-5 w-full">
          {/* Email Field */}
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">Email Address</span>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-brand-blue material-symbols-outlined">mail</span>
              <input 
                className="form-input flex w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 h-14 pl-12 pr-4 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
                placeholder="hello@example.com" 
                type="email"
              />
            </div>
          </label>

          {/* Password Field */}
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">Password</span>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-brand-blue material-symbols-outlined">lock</span>
              <input 
                className="form-input flex w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 h-14 pl-12 pr-12 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
                placeholder="Create a password" 
                type="password"
              />
              <button className="absolute right-4 text-gray-400 hover:text-brand-blue transition-colors flex items-center" type="button">
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </label>

          {/* Confirm Password Field */}
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-200">Confirm Password</span>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-brand-blue material-symbols-outlined">lock_reset</span>
              <input 
                className="form-input flex w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 h-14 pl-12 pr-12 text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
                placeholder="Confirm your password" 
                type="password"
              />
              <button className="absolute right-4 text-gray-400 hover:text-brand-blue transition-colors flex items-center" type="button">
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </label>

          {/* Submit Button */}
          <button 
            type="button" 
            onClick={() => navigate('/home')}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-primary h-14 px-6 text-base font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-[0.98] transition-all"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white dark:bg-background-dark px-4 text-gray-500">Or continue with</span>
          </div>
        </div>

        {/* Social Login */}
        <div className="flex gap-4 justify-center">
          <button className="flex-1 flex items-center justify-center h-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors gap-2">
            <img alt="Google Logo" className="size-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAmXkXpMlzpwYPIdzExBhtH4bEh9alGjPQpJ181r40C8458sWKPeTEAVZb-yKSG2EM2ndL09WCRwW80oV2-gSbk2u75_pwfwIfEyYnOjYLIw9O3Hic3eWipHkNE8nCEEgllwFbUJQp3CmeyiKZPCk-CJcZCJ57pA5qtBjp73JiYvV3Y908HDDRC-WjwrqjCCBHJW1d6n0jOyGJNm9VUC_K99tKi2GyFnRWIbGqjs8Gl49C8j5CEQL6wcEma92WnxvBmKfqYTo8yd0"/>
            <span className="text-sm font-semibold">Google</span>
          </button>
          <button className="flex-1 flex items-center justify-center h-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors gap-2">
            <span className="material-symbols-outlined text-black dark:text-white">ios</span>
            <span className="text-sm font-semibold">Apple</span>
          </button>
        </div>

        {/* Footer Link */}
        <div className="mt-8 text-center pb-8">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Already have an account? 
            <span onClick={() => navigate('/login')} className="text-brand-blue font-bold hover:underline decoration-2 underline-offset-2 ml-1 cursor-pointer">Log In</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
