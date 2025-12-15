import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden font-display">
      {/* Decorative Background Elements (Bubbles) */}
      <div className="absolute top-0 left-0 w-full h-64 overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-secondary/10 blur-2xl"></div>
        <div className="absolute top-10 -left-10 w-32 h-32 rounded-full bg-primary/10 blur-2xl"></div>
      </div>

      {/* Header / Navigation */}
      <div className="flex items-center p-4 pb-2 justify-between">
        <div 
          onClick={() => navigate('/')}
          className="text-[#181114] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </div>
        {/* Empty div to balance flex layout if needed, or simple title */}
        <div className="flex-1"></div>
        <div className="size-12"></div> {/* Spacer for balance */}
      </div>

      {/* Logo & Headline Section */}
      <div className="flex flex-col items-center px-4 pt-4 pb-2">
        <div className="w-24 h-24 mb-4 rounded-3xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center p-4">
          {/* Abstract Suds/Water Logo Representation */}
          <div 
            className="relative w-full h-full" 
            style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdctjf3dNyyNFWvP_ncVh0_Kvo57KtfPUS_O91yhOQxTqBPUG8pz-JeG204LUiXEGUZn1xfWqbKzgQXIsJ_Vk6qfjWtPG-0kv-8Gu0-O38SOuFbeZjKYuKdE5miZa4hm7tJY2dpuld9BFV6yzVJt33KQX3ZAkH4JjknvmLz8TxefnycY2TzdGq3Kp-I-VLMZl42WV-Zda62cwy8XD8c0ZdTAaWp8HVzDVIYuguyqIGoioxZH02dx_aBkS-F3AcopqfnAlKf5EQV74')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}
          ></div>
        </div>
        <h1 className="text-[#181114] dark:text-white tracking-tight text-[28px] font-bold leading-tight text-center">
          Welcome back to <br/><span className="text-primary">Sudsy Water!</span>
        </h1>
        <p className="text-[#896172] dark:text-gray-400 text-base font-normal leading-normal text-center pt-2">
          Let's get your laundry spinning.
        </p>
      </div>

      {/* Form Section */}
      <div className="w-full max-w-[480px] mx-auto flex flex-col gap-4 px-6 py-6">
        {/* Email Field */}
        <div className="flex flex-col gap-2">
          <label className="text-[#181114] dark:text-white text-base font-medium leading-normal pl-2">Email Address</label>
          <div className="relative">
            <input 
              className="form-input flex w-full resize-none overflow-hidden rounded-full text-[#181114] dark:text-white dark:bg-gray-800 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#e6dbe0] dark:border-gray-700 bg-white focus:border-primary h-14 placeholder:text-[#896172] dark:placeholder:text-gray-500 px-6 text-base font-normal leading-normal transition-all" 
              placeholder="jane@example.com" 
              type="email"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#896172] dark:text-gray-500 pointer-events-none flex items-center">
              <span className="material-symbols-outlined">mail</span>
            </div>
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-2">
          <label className="text-[#181114] dark:text-white text-base font-medium leading-normal pl-2">Password</label>
          <div className="relative">
            <input 
              className="form-input flex w-full resize-none overflow-hidden rounded-full text-[#181114] dark:text-white dark:bg-gray-800 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#e6dbe0] dark:border-gray-700 bg-white focus:border-primary h-14 placeholder:text-[#896172] dark:placeholder:text-gray-500 px-6 text-base font-normal leading-normal transition-all" 
              placeholder="••••••••" 
              type="password"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#896172] dark:text-gray-500 cursor-pointer flex items-center">
              <span className="material-symbols-outlined">visibility_off</span>
            </div>
          </div>
        </div>

        {/* Forgot Password Link */}
        <div className="flex justify-end pr-2">
          <a className="text-secondary text-sm font-bold hover:underline" href="#">Forgot Password?</a>
        </div>

        {/* Spacer */}
        <div className="h-4"></div>

        {/* Login Button */}
        <button 
          onClick={() => navigate('/home')}
          className="flex w-full items-center justify-center rounded-full bg-primary hover:bg-[#d41c68] active:bg-[#b01655] h-14 px-6 transition-colors shadow-lg shadow-primary/30"
        >
          <span className="text-white text-lg font-bold leading-normal tracking-wide">Log In</span>
        </button>

        {/* Create Account Link */}
        <div className="flex items-center justify-center gap-1 pt-4 pb-8">
          <p className="text-[#896172] dark:text-gray-400 text-base">New to Sudsy Water?</p>
          <span onClick={() => navigate('/register')} className="text-primary font-bold text-base hover:underline cursor-pointer">Create Account</span>
        </div>
      </div>

      {/* Bottom Wave/Bubble Decoration */}
      <div className="flex-1 min-h-[40px] w-full mt-auto relative overflow-hidden">
        {/* SVG Wave Shape */}
        <svg className="absolute bottom-0 left-0 w-full h-auto text-secondary/10 dark:text-secondary/5" preserveAspectRatio="none" viewBox="0 0 1440 320">
          <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="currentColor" fillOpacity="1"></path>
        </svg>
      </div>
    </div>
  );
};

export default Login;
