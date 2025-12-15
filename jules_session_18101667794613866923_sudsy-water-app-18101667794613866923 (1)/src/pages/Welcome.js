import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full max-w-md mx-auto flex-col overflow-hidden bg-white dark:bg-background-dark shadow-2xl">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[60%] overflow-hidden z-0 rounded-b-[3rem]">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-20%] w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl"></div>
        <div className="w-full h-full bg-gradient-to-b from-blue-50 to-pink-50 dark:from-slate-900 dark:to-background-dark opacity-80"></div>
      </div>

      {/* Header / Logo Area */}
      <header className="relative z-10 w-full pt-12 pb-4 px-6 flex justify-center items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-brand-blue flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-[20px]">local_laundry_service</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Sudsy Water</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-start pt-6 px-6">
        {/* Hero Image Composition */}
        <div className="relative w-full aspect-[4/5] max-h-[420px] mb-8 group">
          {/* Abstract blobs behind image */}
          <div className="absolute top-4 left-4 w-24 h-24 bg-brand-blue rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-12 right-4 w-16 h-16 bg-primary rounded-full opacity-20"></div>
          
          {/* Main Image Container with rounded shape */}
          <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white dark:border-white/10">
            <div 
              className="w-full h-full bg-center bg-cover" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBLgbKX0_1-AIT4F2j02llcNMHY73SbmNL1MFAyggThAXE_KmM-b0K_RWak_mqWOBLcigOKLTj0gwAUVLlqA_P4CHcM-5wJMAqneh5a4VBz0xBk_RSBjqYMw9BSNMz05VYMpZ8B7qMYAi89gO1VI4N9Jd0fIlv_FJLUqAuBOeOPKBHO4T1mz9bzkxcJcYL1ZtBBE2Plr6eriiulbGsakMX7crfW30Q_GH37AUr6xrKKQKpElUkbN0H4C8bzlhUHG3-WBxg9xUC0wmA")'}}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute bottom-8 -right-2 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce" style={{animationDuration: '3s'}}>
            <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-xl">check_circle</span>
            </div>
            <div className="flex flex-col pr-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Status</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">Clean & Ready</span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full flex flex-col items-center text-center space-y-4">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-extrabold leading-[1.1]">
            Fresh Clothes,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-brand-blue">Zero Effort.</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base font-medium leading-relaxed max-w-[280px]">
            We pick up, clean, and deliver your laundry and dry cleaning. Reclaim your weekend.
          </p>
        </div>

        {/* Pagination Indicators */}
        <div className="flex w-full flex-row items-center justify-center gap-2 py-8">
          <div className="h-2 w-6 rounded-full bg-primary transition-all duration-300"></div>
          <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          <div className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
        </div>
      </main>

      {/* Footer Actions */}
      <footer className="relative z-10 w-full px-6 pb-10 pt-2 flex flex-col gap-4 bg-gradient-to-t from-white via-white to-transparent dark:from-background-dark dark:via-background-dark">
        <button 
          onClick={() => navigate('/onboarding')}
          className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all text-white font-bold text-lg h-14 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 group"
        >
          Get Started
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
        <button 
          onClick={() => navigate('/login')}
          className="w-full bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 font-semibold text-sm py-3 rounded-lg transition-colors"
        >
          Already have an account? <span className="text-brand-blue">Log In</span>
        </button>
      </footer>
    </div>
  );
};

export default Welcome;
