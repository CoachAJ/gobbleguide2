import React from 'react';
import { useNavigate } from 'react-router-dom';

const SchedulePickup = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-slate-50 dark:bg-[#101922] font-display transition-colors duration-300">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white/80 px-4 py-3 backdrop-blur-md dark:bg-[#101922]/80 border-b border-blue-100 dark:border-slate-800 transition-colors duration-300">
        <button 
          onClick={() => navigate('/home')}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-blue-50 dark:hover:bg-slate-800 active:scale-95 transition-all text-slate-900 dark:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="text-base font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Schedule Pickup</h1>
        <button 
          onClick={() => navigate('/home')}
          className="text-sm font-bold text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          Cancel
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center justify-center gap-2 pt-6 pb-2">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-blue dark:text-brand-blue">Step 1 of 4</p>
          <div className="flex flex-row gap-2">
            <div className="h-1.5 w-8 rounded-full bg-primary shadow-sm shadow-primary/40"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-brand-blue/20 dark:bg-slate-700"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-brand-blue/20 dark:bg-slate-700"></div>
            <div className="h-1.5 w-1.5 rounded-full bg-brand-blue/20 dark:bg-slate-700"></div>
          </div>
        </div>

        <div className="px-5 pb-32 pt-4">
          <h2 className="mb-6 text-[28px] font-bold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white">
            Where should we pick up?
          </h2>
          
          <div className="mb-8">
            <div className="relative mb-4 h-44 w-full overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-900/5 dark:ring-white/10 group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC47Q8I45hui3Gi2YcaDsh8hZjqnQpnIMhTYFnv3wLnpj7K5wIm2gT30YXiePU7sSeTkT1pfmc9mWh6hQpVI6oNhRtFMKEzD12Eq36Kzdn6UJkzzBllCElkE064IkZRU04Dc9sqUY6U17oDzqpLSgcJwDsHDrQxoGwP0oZMnSA-Yfpsv2X6Hg2PyYxJGp4lJt76OQ9Qch3xu5PgeSPVB-DD05K86mFPAx5iXCv3VG3ZzgDV7XXVpnEKLyg1E381cWKmBBapzheKxO4")'}}
              >
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/30 to-transparent mix-blend-multiply"></div>
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center drop-shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 animate-bounce">
                  <span className="material-symbols-outlined filled text-[28px]" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
                </div>
                <div className="mt-1 h-1.5 w-4 rounded-[100%] bg-black/30 blur-[2px]"></div>
              </div>
            </div>
            <button className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-3.5 text-slate-900 dark:text-white transition-all active:scale-[0.98] hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-blue dark:hover:text-brand-blue shadow-sm">
              <span className="material-symbols-outlined text-[20px] text-brand-blue group-hover:animate-pulse">my_location</span>
              <span className="text-sm font-bold">Use Current Location</span>
            </button>
          </div>

          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Saved Places</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center gap-3 rounded-xl border border-transparent bg-white p-3 shadow-sm ring-1 ring-slate-100 transition-all hover:ring-primary hover:bg-primary/5 dark:bg-slate-800 dark:ring-slate-700 dark:hover:ring-primary dark:hover:bg-slate-700/80 group">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-blue dark:bg-slate-700 dark:text-blue-400 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[20px]">home</span>
                </div>
                <div className="flex flex-col items-start overflow-hidden">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Home</div>
                  <div className="w-full truncate text-xs text-slate-500 dark:text-slate-400">1400 Main St</div>
                </div>
              </button>
              <button className="flex items-center gap-3 rounded-xl border border-transparent bg-white p-3 shadow-sm ring-1 ring-slate-100 transition-all hover:ring-brand-blue hover:bg-brand-blue/5 dark:bg-slate-800 dark:ring-slate-700 dark:hover:ring-brand-blue dark:hover:bg-slate-700/80 group">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-blue dark:bg-slate-700 dark:text-blue-400 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[20px]">work</span>
                </div>
                <div className="flex flex-col items-start overflow-hidden">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Work</div>
                  <div className="w-full truncate text-xs text-slate-500 dark:text-slate-400">500 4th Ave</div>
                </div>
              </button>
            </div>
          </div>

          <div className="mb-8 space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Street Address</label>
              <div className="relative group/input">
                <input className="w-full rounded-xl border-slate-200 bg-white py-3.5 pl-4 pr-10 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue dark:border-slate-700 dark:bg-slate-800 dark:text-white transition-all" placeholder="Search address" type="text"/>
                <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/input:text-brand-blue transition-colors">search</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Apt / Suite</label>
                <input className="w-full rounded-xl border-slate-200 bg-white py-3.5 px-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue dark:border-slate-700 dark:bg-slate-800 dark:text-white transition-all" placeholder="Ex: 4B" type="text"/>
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Zip Code</label>
                <input className="w-full rounded-xl border-slate-200 bg-white py-3.5 px-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue dark:border-slate-700 dark:bg-slate-800 dark:text-white transition-all" inputMode="numeric" placeholder="10001" type="text"/>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">Pickup Method</label>
            <div className="grid grid-cols-3 gap-3">
              <div className="relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary/5 p-3 text-center transition-all dark:bg-primary/10 shadow-sm shadow-primary/10 hover:shadow-primary/20 hover:bg-primary/10">
                <span className="absolute right-2 top-2 block h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-slate-800 text-primary shadow-sm">
                  <span className="material-symbols-outlined text-[24px]">door_front</span>
                </div>
                <span className="text-xs font-bold text-primary">Doorstep</span>
              </div>
              <div className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-center transition-all hover:border-brand-blue hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-700/50 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500 dark:bg-slate-700 dark:text-slate-400 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[24px]">person</span>
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300 group-hover:text-brand-blue transition-colors">Concierge</span>
              </div>
              <div className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-center transition-all hover:border-brand-blue hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-700/50 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500 dark:bg-slate-700 dark:text-slate-400 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[24px]">handshake</span>
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300 group-hover:text-brand-blue transition-colors">In Person</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Driver Instructions <span className="font-normal text-slate-400">(Optional)</span>
            </label>
            <textarea className="w-full resize-none rounded-xl border-slate-200 bg-white p-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue dark:border-slate-700 dark:bg-slate-800 dark:text-white transition-all" placeholder="Enter gate code, leave at rear door, etc." rows="3"></textarea>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 z-20 w-full border-t border-slate-100 bg-white/90 backdrop-blur-md px-5 py-4 dark:border-slate-800 dark:bg-[#101922]/90">
        <button 
          onClick={() => navigate('/select-bags')}
          className="w-full rounded-xl bg-gradient-to-r from-primary to-pink-600 py-4 text-center text-base font-bold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default SchedulePickup;
