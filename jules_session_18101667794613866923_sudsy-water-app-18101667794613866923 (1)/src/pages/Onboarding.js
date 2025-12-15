import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full max-w-md mx-auto flex-col bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden font-display transition-colors duration-300">
      {/* Background Decor: Subtle gradient blob to introduce the Blue brand color */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 dark:bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      {/* Header: Skip Button */}
      <div className="flex px-6 py-6 justify-end relative z-10">
        <button 
          onClick={() => navigate('/login')}
          className="flex min-w-[60px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-transparent text-secondary hover:bg-secondary/10 dark:text-secondary dark:hover:bg-secondary/20 transition-colors text-sm font-bold leading-normal tracking-[0.015em]"
        >
          <span className="truncate">Skip</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-center px-6 pb-6 relative z-10">
        {/* Hero Illustration */}
        <div className="@container mb-8">
          <div className="w-full aspect-[4/3] relative">
            {/* Main Image container with rounded corners and shadow */}
            <div 
              className="w-full h-full bg-center bg-contain bg-no-repeat flex flex-col justify-end overflow-hidden rounded-xl bg-white dark:bg-white/5 shadow-sm p-8 border border-white/50 dark:border-white/10" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBV9lU-XCpwM9ToYyhwpPVddMGfdUSsM-2epMHs6M8iOLySqOrT4NU15KzHun5RZvDsrzDB6XBtuk5em8P6EXNAmd6hV0M7oUYxRePW3687vzRWdFs7x-pQqV029nZR8oMbcc7FEpandVF2YZPV4Utc1Eqs1K39XNrLnzPXEhzXdufHeRgmi23H6XVF2nbDxIVe6KfSa-CDxYt3z5Xenq6kYs3S8856QGxcEZ62EIg5mbQBip2He3grOxJ_IPJwP_mSSkW5HyoE0Tw")'}}
            >
            </div>
            {/* Floating Badge/Icon to add dynamism */}
            <div className="absolute -bottom-4 -right-2 bg-secondary text-white p-3 rounded-2xl shadow-lg shadow-secondary/30 transform rotate-3 flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">calendar_clock</span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="flex flex-col items-center text-center space-y-2">
          <h1 className="text-[#181114] dark:text-white tracking-tight text-[32px] font-extrabold leading-[1.15]">
            Laundry Day, <span className="text-primary">Done.</span>
          </h1>
          <p className="text-[#181114]/70 dark:text-white/70 text-base font-medium leading-relaxed max-w-[300px] pt-2">
            Schedule a pickup and delivery right from your phone. We'll be there when you need us.
          </p>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="flex flex-col items-center gap-6 px-6 pb-10 pt-2 relative z-10">
        {/* Page Indicators */}
        <div className="flex w-full flex-row items-center justify-center gap-3">
          <div className="h-2.5 w-2.5 rounded-full bg-[#e6dbdf] dark:bg-white/20"></div>
          {/* Active indicator is the Primary Pink and slightly elongated */}
          <div className="h-2.5 w-8 rounded-full bg-primary shadow-sm shadow-primary/50 transition-all"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-[#e6dbdf] dark:bg-white/20"></div>
        </div>
        {/* Primary Action Button: Next */}
        <button 
          onClick={() => navigate('/login')}
          className="flex w-full cursor-pointer items-center justify-center rounded-full h-14 px-4 bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-lg font-bold leading-normal tracking-[0.015em] group"
        >
          <span className="mr-2">Next</span>
          <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>

      {/* Bottom Spacer for Safe Area */}
      <div className="h-2 w-full"></div>
    </div>
  );
};

export default Onboarding;
