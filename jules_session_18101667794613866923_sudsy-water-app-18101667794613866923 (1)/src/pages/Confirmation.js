import React from 'react';
import { useNavigate } from 'react-router-dom';

const Confirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark group/design-root overflow-hidden shadow-2xl font-display text-[#181114] dark:text-white">
      {/* Top Bar */}
      <div className="flex items-center bg-transparent p-4 pb-2 justify-center z-10">
        <h2 className="text-[#181114] dark:text-white/80 text-sm font-bold uppercase tracking-widest flex-1 text-center pl-12 pr-12 opacity-50">Confirmation</h2>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-32 no-scrollbar">
        {/* Hero Section with Animation Vibe */}
        <div className="flex flex-col items-center justify-center pt-8 pb-6 px-4">
          <div className="relative mb-6">
            {/* Glowing background for the icon */}
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-110"></div>
            <div className="relative flex items-center justify-center bg-white dark:bg-white/10 shrink-0 size-24 rounded-full shadow-glow z-10">
              <span className="material-symbols-outlined text-primary text-[48px]" style={{fontVariationSettings: "'FILL' 1, 'wght' 700"}}>check_circle</span>
            </div>
          </div>
          <h1 className="text-[#181114] dark:text-white tracking-tight text-[32px] font-bold leading-tight px-4 text-center pb-2">Pickup Confirmed!</h1>
          <p className="text-[#181114]/70 dark:text-white/70 text-base font-medium leading-normal px-4 text-center max-w-[280px]">A Sudsy driver is on their way to pick up your laundry.</p>
        </div>

        {/* Order Summary Card */}
        <div className="px-4">
          <div className="bg-white dark:bg-[#2d1b24] p-6 rounded-lg shadow-card flex flex-col gap-6 relative overflow-hidden">
            {/* Decorative brand strip */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary to-brand-blue"></div>
            <div className="flex justify-between items-end border-b border-gray-100 dark:border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-1">Order ID</p>
                <p className="text-xl font-bold dark:text-white">#SW-8291</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 dark:text-white/40 uppercase tracking-wider mb-1">Status</p>
                <div className="flex items-center gap-1 text-primary font-bold text-sm">
                  <span className="material-symbols-outlined text-[16px]">local_laundry_service</span>
                  <span>Scheduled</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              {/* Date Time */}
              <div className="flex items-start gap-4">
                <div className="text-brand-blue flex items-center justify-center rounded-full bg-blue-50 dark:bg-brand-blue/20 shrink-0 size-12">
                  <span className="material-symbols-outlined">calendar_month</span>
                </div>
                <div className="flex-1">
                  <p className="text-[#181114] dark:text-white text-lg font-bold leading-snug">Fri, Oct 24</p>
                  <p className="text-gray-500 dark:text-white/60 text-sm font-medium leading-normal">10:00 AM - 12:00 PM</p>
                </div>
              </div>
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="text-primary flex items-center justify-center rounded-full bg-pink-50 dark:bg-primary/20 shrink-0 size-12">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div className="flex-1">
                  <p className="text-[#181114] dark:text-white text-lg font-bold leading-snug">123 Wash Ave, Apt 4B</p>
                  <p className="text-gray-500 dark:text-white/60 text-sm font-medium leading-normal">New York, NY 10011</p>
                </div>
              </div>
            </div>
            {/* Estimated Total */}
            <div className="bg-background-light dark:bg-white/5 rounded-full p-4 flex justify-between items-center mt-2">
              <span className="text-gray-600 dark:text-white/70 font-medium ml-2">Estimated Total</span>
              <span className="text-primary font-bold text-xl mr-2">$25.00</span>
            </div>
          </div>
        </div>

        {/* Map Snippet / Next Step Visual */}
        <div className="p-4 pt-6">
          <div className="w-full h-32 rounded-lg bg-gray-100 dark:bg-white/5 overflow-hidden relative group cursor-pointer">
            <img 
              className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWYrgiv0aNQUCyg_TZZezGN9tILXkqMQ4ef7zFfE88EgtMFut0GM3AXKXTmbxAlOPwJZZO3FyB-P090Idn598G8CHstNdI9cpljIYiBwv38t5yMk0cWOkTpiJF5JARDjLAzrifqOYgJlL103q7N_uyAxHEi0tEh_jaxATg6ih5yLmidpw-xb95aKC_NUxf_j8WPDO8ky-B3IyOMwOgK8akDG62B8I1474T0nZ43Wfht0JhtgbTH3NPVatIriZ5qgmKzmaA5rZJUgQ"
              alt="Map"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white dark:bg-gray-800 shadow-lg px-4 py-2 rounded-full flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-bold text-gray-800 dark:text-white">Locating Driver...</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-[#221017]/90 backdrop-blur-md border-t border-gray-100 dark:border-white/5 p-4 pb-8 flex flex-col gap-3 z-50">
        <button 
          onClick={() => navigate('/order-history')}
          className="w-full h-14 bg-primary hover:bg-opacity-90 active:scale-[0.98] transition-all rounded-full flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
        >
          <span className="material-symbols-outlined text-white">local_shipping</span>
          <span className="text-white text-lg font-bold">Track Driver</span>
        </button>
        <button 
          onClick={() => navigate('/home')}
          className="w-full h-14 bg-transparent border-2 border-gray-200 dark:border-white/10 text-gray-600 dark:text-white/80 hover:bg-gray-50 dark:hover:bg-white/5 active:scale-[0.98] transition-all rounded-full flex items-center justify-center"
        >
          <span className="text-base font-bold">Return Home</span>
        </button>
        <div className="text-center pt-1">
          <a className="text-xs font-medium text-gray-400 dark:text-white/30 hover:text-brand-blue transition-colors" href="#">Need help with your order?</a>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
