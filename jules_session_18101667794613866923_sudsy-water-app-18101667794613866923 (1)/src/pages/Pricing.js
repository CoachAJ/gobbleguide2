import React from 'react';
import { useNavigate } from 'react-router-dom';

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased">
      <div className="sticky top-0 z-20 flex items-center justify-between bg-white/90 dark:bg-background-dark/90 px-4 py-3 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/home')}
            className="flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-brand-blue transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Our Pricing</h2>
        </div>
        <button className="flex items-center justify-center text-primary transition-transform active:scale-95">
          <span className="material-symbols-outlined">shopping_bag</span>
        </button>
      </div>

      <div className="px-4 py-4">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-brand-blue/10 to-primary/10 p-5 border border-primary/20">
          <div className="flex flex-col gap-3 @[480px]:flex-row @[480px]:items-center justify-between">
            <div className="flex flex-col gap-1 z-10">
              <p className="text-primary font-bold text-base">First Order Discount</p>
              <p className="text-slate-600 dark:text-slate-300 text-sm">Get $10 off with code: <span className="font-mono font-bold text-brand-blue dark:text-blue-300">SUDSY10</span></p>
            </div>
            <button className="z-10 flex h-8 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white shadow-sm shadow-primary/20 transition-transform active:scale-95 hover:bg-primary/90">
              Copy Code
            </button>
          </div>
          <span className="material-symbols-outlined absolute -right-2 -bottom-4 text-[80px] text-primary/10 rotate-12 pointer-events-none">local_offer</span>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex h-12 w-full items-center rounded-lg bg-slate-200 dark:bg-slate-800 p-1">
          <button className="group flex h-full flex-1 items-center justify-center rounded-md text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 focus:outline-none transition-colors">
            <span className="truncate">Drop-off ($0.99)</span>
          </button>
          <button className="group relative flex h-full flex-1 items-center justify-center rounded-md bg-white dark:bg-slate-700 text-sm font-bold text-brand-blue shadow-sm focus:outline-none transition-all">
            <span className="truncate">Pickup ($1.45)</span>
          </button>
        </div>
      </div>

      <div className="px-4 pb-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-brand-blue">local_laundry_service</span>
                <h1 className="text-base font-bold text-slate-900 dark:text-white">Wash & Fold</h1>
              </div>
              <p className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-black tracking-tight text-primary">$1.45</span>
                <span className="text-base font-medium text-slate-500 dark:text-slate-400">/lb</span>
              </p>
            </div>
            <div className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary border border-primary/20">
              Best Value
            </div>
          </div>
          <div className="h-px w-full bg-slate-100 dark:bg-slate-700"></div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span className="material-symbols-outlined text-brand-blue text-[20px]">check_circle</span>
              10lb minimum applies
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span className="material-symbols-outlined text-brand-blue text-[20px]">check_circle</span>
              Free separation of lights/darks
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span className="material-symbols-outlined text-brand-blue text-[20px]">check_circle</span>
              Next day delivery available
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="px-4 text-lg font-bold text-slate-900 dark:text-white">Dry Cleaning</h2>
        <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-800">
          <div className="flex w-full cursor-pointer flex-col gap-2 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  <span className="material-symbols-outlined">checkroom</span>
                </div>
                <span className="text-base font-medium text-slate-900 dark:text-white">Shirts & Tops</span>
              </div>
              <span className="material-symbols-outlined text-slate-400">expand_more</span>
            </div>
            <div className="pl-[52px] pt-2 flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Men's Shirt (Laundered)</span>
                <span className="font-semibold text-slate-900 dark:text-white">$2.50</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Blouse / Delicate Top</span>
                <span className="font-semibold text-slate-900 dark:text-white">$4.50</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Sweater</span>
                <span className="font-semibold text-slate-900 dark:text-white">$6.00</span>
              </div>
            </div>
          </div>
          
          <div className="flex w-full cursor-pointer items-center justify-between px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined">dresser</span>
              </div>
              <span className="text-base font-medium text-slate-900 dark:text-white">Pants & Bottoms</span>
            </div>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
          
          <div className="flex w-full cursor-pointer items-center justify-between px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <span className="material-symbols-outlined">bed</span>
              </div>
              <span className="text-base font-medium text-slate-900 dark:text-white">Household Items</span>
            </div>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 px-4 pb-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Additional Fees</h2>
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Service Fee
                <span className="material-symbols-outlined text-[16px] text-slate-400">info</span>
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">$3.99</span>
            </div>
            <div className="h-px w-full bg-slate-100 dark:bg-slate-700"></div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400">Missed Pickup</span>
              <span className="font-semibold text-slate-900 dark:text-white">$10.00</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="mx-auto max-w-md w-full flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 dark:text-slate-400">Est. Total</span>
            <span className="text-lg font-bold text-slate-900 dark:text-white">~$25.00</span>
          </div>
          <button 
            onClick={() => navigate('/schedule-pickup')}
            className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-brand-blue to-primary h-12 text-base font-bold text-white shadow-lg shadow-primary/25 transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Schedule Pickup
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
