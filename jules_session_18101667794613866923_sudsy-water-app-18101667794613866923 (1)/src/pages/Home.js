import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden pb-24 bg-white dark:bg-background-dark font-display">
      <div className="flex items-center bg-white dark:bg-[#111418] p-4 pb-2 justify-between sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
        <div 
          onClick={() => navigate('/')}
          className="text-primary dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
        </div>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Wash & Fold Service</h2>
      </div>

      <div className="@container">
        <div className="@[480px]:px-4 @[480px]:py-3 pt-0">
          <div 
            className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-white dark:bg-[#111418] @[480px]:rounded-lg min-h-[240px]" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCaPejU5TUiUxm7bMbxcq4vCEjglKaxyJJpJNMozxyTJehgpsqNZ-G06mJHAaYvIDE3ORxPc25LOXlvtRBINMLPLWuDV7ZfE4EytaiITMWvHETDD0lRDqnhETfkhhK5YEfL8ZiVFP9JBEj5iEmd7WUvkao9NeaqQew9sOVD5Xilx-41NVQgSpfM6SzHa5Leijc46XGnjbPzZsaWOBruuMNpU-pzzKe2kLKBujYewYDEYu4uh61jDsyftTI2DkCW7SCG058I2Bd1tXU")'}}
          >
            <div className="bg-gradient-to-t from-black/60 to-transparent p-4 w-full">
              <h1 className="text-white text-3xl font-bold tracking-tight">$0.99 <span className="text-lg font-medium text-white/90">/ lb</span></h1>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 bg-white dark:bg-[#111418] mb-2">
        <p className="text-[#111418] dark:text-gray-300 text-base font-normal leading-normal">
          We sort, wash, dry, and fold your clothes just the way you like them. Pricing is based on weight after processing.
        </p>
      </div>

      <div className="bg-white dark:bg-[#111418] px-4 py-4 mb-2">
        <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-4">How it works</h3>
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-col items-center text-center gap-2 flex-1">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">local_shipping</span>
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Pickup</span>
          </div>
          <div className="h-[1px] bg-gray-200 dark:bg-gray-700 w-8 mt-5"></div>
          <div className="flex flex-col items-center text-center gap-2 flex-1">
            <div className="size-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <span className="material-symbols-outlined">local_laundry_service</span>
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Wash</span>
          </div>
          <div className="h-[1px] bg-gray-200 dark:bg-gray-700 w-8 mt-5"></div>
          <div className="flex flex-col items-center text-center gap-2 flex-1">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">checkroom</span>
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Fold</span>
          </div>
          <div className="h-[1px] bg-gray-200 dark:bg-gray-700 w-8 mt-5"></div>
          <div className="flex flex-col items-center text-center gap-2 flex-1">
            <div className="size-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <span className="material-symbols-outlined">door_front</span>
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Delivery</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col bg-white dark:bg-[#111418] mb-2 pb-4">
        <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pt-4 pb-2">Customizations</h3>
        
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">Detergent</label>
          <div className="relative">
            <select className="w-full rounded-lg border-gray-300 bg-gray-50 text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 focus:border-brand-blue focus:ring-brand-blue py-3 px-4 appearance-none">
              <option>Premium Scented (Tide)</option>
              <option>Hypoallergenic (Free & Clear)</option>
              <option>Lavender Eco-Wash</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col px-4">
          <label className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer">
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-900 dark:text-white">Fabric Softener</span>
              <span className="text-sm text-gray-500">Add softness and scent</span>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <input defaultChecked type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-blue/20 dark:peer-focus:ring-brand-blue/30 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-blue"></div>
            </div>
          </label>

          <label className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer">
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-900 dark:text-white">OxiClean Treatment</span>
              <span className="text-sm text-gray-500">Brightens colors & whites (+$0.10/lb)</span>
            </div>
            <input type="checkbox" className="w-5 h-5 text-brand-blue border-gray-300 rounded focus:ring-brand-blue focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
          </label>

          <label className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer">
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-900 dark:text-white">Chlorine Bleach</span>
              <span className="text-sm text-gray-500">For whites only (Caution)</span>
            </div>
            <input type="checkbox" className="w-5 h-5 text-brand-blue border-gray-300 rounded focus:ring-brand-blue focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
          </label>

          <label className="flex items-center justify-between py-4 cursor-pointer">
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-900 dark:text-white">Low-Temp Drying</span>
              <span className="text-sm text-gray-500">Gentle cycle for delicate fabrics</span>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-blue/20 dark:peer-focus:ring-brand-blue/30 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-blue"></div>
            </div>
          </label>
        </div>
      </div>

      <div className="flex flex-col bg-white dark:bg-[#111418] mb-6">
        <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pt-4 pb-2">Turnaround Time</h3>
        <div className="p-4 grid grid-cols-1 gap-3">
          <label className="relative flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 border-primary bg-primary/5 dark:bg-primary/10">
            <div className="flex items-center gap-3">
              <input defaultChecked name="speed" type="radio" className="w-5 h-5 text-primary border-gray-300 focus:ring-primary dark:bg-gray-700 dark:border-gray-600" />
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 dark:text-white">Standard (24h)</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">Delivery by tomorrow evening</span>
              </div>
            </div>
            <span className="font-bold text-primary">$0.99/lb</span>
          </label>

          <label className="relative flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <input name="speed" type="radio" className="w-5 h-5 text-brand-blue border-gray-300 focus:ring-brand-blue dark:bg-gray-700 dark:border-gray-600" />
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  Rush (Same Day) 
                  <span className="bg-brand-blue/10 text-brand-blue text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wide font-bold">Fast</span>
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">Pickup by 10am required</span>
              </div>
            </div>
            <span className="font-bold text-brand-blue">$1.49/lb</span>
          </label>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-[#111418] border-t border-gray-200 dark:border-gray-800 p-4 shadow-lg z-40">
        <div className="flex items-center justify-between max-w-lg mx-auto w-full">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-medium">Est. Price</span>
            <span className="text-xl font-bold text-gray-900 dark:text-white">$0.99 <span className="text-sm font-normal text-gray-500">/ lb</span></span>
          </div>
          <button 
            onClick={() => navigate('/schedule-pickup')}
            className="bg-gradient-to-r from-primary to-brand-blue hover:opacity-90 text-white font-bold py-3 px-8 rounded-full shadow-md transition-all flex items-center gap-2"
          >
            <span>Start Order</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
