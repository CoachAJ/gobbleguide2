import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SelectBags = () => {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ small: 0, large: 1, industrial: 0 });

  const updateCount = (type, delta) => {
    setCounts(prev => {
      const newCount = Math.max(0, prev[type] + delta);
      return { ...prev, [type]: newCount };
    });
  };

  const totalBags = Object.values(counts).reduce((a, b) => a + b, 0);
  const totalCost = (counts.small * 15) + (counts.large * 25) + (counts.industrial * 45);

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-gray-100 overflow-x-hidden antialiased pb-32 min-h-screen font-display">
      <div className="flex items-center bg-white dark:bg-[#101922] p-4 pb-3 justify-between sticky top-0 z-20 shadow-sm dark:shadow-none border-b border-transparent dark:border-gray-800">
        <div 
          onClick={() => navigate('/schedule-pickup')}
          className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer transition-opacity hover:opacity-70"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </div>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Select Bags</h2>
      </div>

      <div className="flex flex-col gap-3 px-4 pt-4 pb-6 bg-white dark:bg-[#101922]">
        <div className="flex gap-6 justify-between items-end">
          <p className="text-brand-blue text-sm font-bold leading-normal">Step 2 of 4</p>
          <p className="text-[#60758a] dark:text-gray-400 text-xs font-medium leading-normal uppercase tracking-wide">Pickup Details</p>
        </div>
        <div className="rounded-full bg-[#E3E8EF] dark:bg-gray-800 h-2 w-full overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-blue to-primary transition-all duration-500 ease-out" style={{width: '50%'}}></div>
        </div>
      </div>

      <div className="px-4 py-5">
        <h2 className="text-[#111418] dark:text-white tracking-tight text-[28px] font-bold leading-tight mb-2">What are we picking up?</h2>
        <p className="text-[#60758a] dark:text-gray-400 text-base font-normal leading-relaxed">Select the number of bags you have prepared. We'll verify the count upon pickup.</p>
      </div>

      <div className="flex flex-col gap-4 px-4">
        {/* Small Bag */}
        <div className={`group flex flex-col gap-4 bg-white dark:bg-[#1c252e] p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/30 transition-all duration-200 ${counts.small > 0 ? 'ring-2 ring-brand-blue/50' : ''}`}>
          <div className="flex justify-between items-start gap-4">
            <div className="flex gap-4 items-start flex-1">
              <div className="text-primary flex items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0 size-16">
                <span className="material-symbols-outlined text-[32px]">shopping_bag</span>
              </div>
              <div className="flex flex-col">
                <div className="flex justify-between items-center w-full">
                  <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-normal">Small Bag</h3>
                </div>
                <p className="text-brand-blue font-bold text-sm mt-0.5">$15.00 / bag</p>
                <p className="text-[#60758a] dark:text-gray-400 text-sm font-normal leading-relaxed mt-2">Ideal for delicates or gym clothes. Holds approx 10 lbs.</p>
              </div>
            </div>
          </div>
          <div className="flex justify-end items-center pt-3 border-t border-gray-100 dark:border-gray-700/50 mt-1">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => updateCount('small', -1)}
                disabled={counts.small === 0}
                aria-label="Decrease quantity" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] dark:bg-gray-700 text-[#111418] dark:text-gray-400 transition hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-xl">remove</span>
              </button>
              <span className={`text-lg font-semibold w-6 text-center ${counts.small > 0 ? 'text-[#111418] dark:text-white' : 'text-[#60758a] dark:text-gray-500'}`}>{counts.small}</span>
              <button 
                onClick={() => updateCount('small', 1)}
                aria-label="Increase quantity" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/30 transition hover:bg-primary/90 active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Large Bag - Highlighted if > 0 */}
        <div className={`group relative flex flex-col gap-4 bg-white dark:bg-[#1c252e] p-4 rounded-xl shadow-lg border-2 overflow-hidden transition-all duration-200 ${counts.large > 0 ? 'border-brand-blue ring-4 ring-brand-blue/5' : 'border-transparent'}`}>
          {counts.large > 0 && (
            <div className="absolute top-0 right-0 py-1.5 px-3 bg-brand-blue rounded-bl-xl shadow-sm z-10">
              <span className="text-[10px] font-extrabold text-white uppercase tracking-wider">Selected</span>
            </div>
          )}
          <div className="flex justify-between items-start gap-4">
            <div className="flex gap-4 items-start flex-1">
              <div className="text-white flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-sky-600 shrink-0 size-16 shadow-inner">
                <span className="material-symbols-outlined text-[32px]">local_laundry_service</span>
              </div>
              <div className="flex flex-col pr-6">
                <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-normal">Large Bag</h3>
                <p className="text-primary font-bold text-sm mt-0.5">$25.00 / bag</p>
                <p className="text-[#60758a] dark:text-gray-400 text-sm font-normal leading-relaxed mt-2">Standard laundry bag. Holds approx 20 lbs.</p>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-gray-100 dark:border-gray-700/50 mt-1">
            <div className={`text-xs font-bold text-brand-blue uppercase tracking-wide bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded ${counts.large > 0 ? 'opacity-100' : 'opacity-0'}`}>{counts.large} in cart</div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => updateCount('large', -1)}
                disabled={counts.large === 0}
                aria-label="Decrease quantity" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] dark:bg-gray-700 text-[#111418] dark:text-white transition hover:bg-gray-200 dark:hover:bg-gray-600 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-xl">remove</span>
              </button>
              <span className="text-xl font-bold w-6 text-center text-[#111418] dark:text-white">{counts.large}</span>
              <button 
                onClick={() => updateCount('large', 1)}
                aria-label="Increase quantity" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white shadow-md shadow-brand-blue/30 transition hover:bg-sky-600 active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Industrial Bag */}
        <div className={`group flex flex-col gap-4 bg-white dark:bg-[#1c252e] p-4 rounded-xl shadow-sm border border-transparent hover:border-brand-blue/30 transition-all duration-200 ${counts.industrial > 0 ? 'ring-2 ring-brand-blue/50' : ''}`}>
          <div className="flex justify-between items-start gap-4">
            <div className="flex gap-4 items-start flex-1">
              <div className="text-brand-blue flex items-center justify-center rounded-2xl bg-brand-blue/10 group-hover:bg-brand-blue/20 transition-colors shrink-0 size-16">
                <span className="material-symbols-outlined text-[32px]">dry_cleaning</span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-normal">Industrial Bag</h3>
                <p className="text-primary font-bold text-sm mt-0.5">$45.00 / bag</p>
                <p className="text-[#60758a] dark:text-gray-400 text-sm font-normal leading-relaxed mt-2">For heavy duty loads or bedding. Holds approx 40 lbs.</p>
              </div>
            </div>
          </div>
          <div className="flex justify-end items-center pt-3 border-t border-gray-100 dark:border-gray-700/50 mt-1">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => updateCount('industrial', -1)}
                disabled={counts.industrial === 0}
                aria-label="Decrease quantity" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] dark:bg-gray-700 text-[#111418] dark:text-gray-400 transition hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-xl">remove</span>
              </button>
              <span className={`text-lg font-semibold w-6 text-center ${counts.industrial > 0 ? 'text-[#111418] dark:text-white' : 'text-[#60758a] dark:text-gray-500'}`}>{counts.industrial}</span>
              <button 
                onClick={() => updateCount('industrial', 1)}
                aria-label="Increase quantity" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white shadow-md shadow-brand-blue/30 transition hover:bg-sky-600 active:scale-95"
              >
                <span className="material-symbols-outlined text-xl">add</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#101922] border-t border-gray-200 dark:border-gray-800 p-4 pb-8 z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex justify-between items-center mb-4 px-1">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#60758a] dark:text-gray-400 uppercase tracking-wide">Estimated Total</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-brand-blue dark:text-white">${totalCost.toFixed(2)}</span>
                <span className="text-sm font-medium text-[#60758a] dark:text-gray-400">• {totalBags} item{totalBags !== 1 && 's'} selected</span>
              </div>
            </div>
          </div>
          <button 
            onClick={() => navigate('/confirmation')}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-blue to-primary hover:opacity-90 text-white font-bold text-lg py-4 px-6 rounded-xl transition-all transform active:scale-[0.99] shadow-lg shadow-brand-blue/25"
          >
            Next: Confirmation
            <span className="material-symbols-outlined text-xl font-bold">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectBags;
