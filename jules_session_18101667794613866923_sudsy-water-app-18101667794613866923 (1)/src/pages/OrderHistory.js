import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderHistory = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-background-light dark:bg-[#101922] font-display">
      <div className="flex items-center bg-white dark:bg-[#1a2632] p-4 pb-2 justify-between sticky top-0 z-20 shadow-sm dark:shadow-none border-b border-transparent dark:border-gray-800">
        <div 
          onClick={() => navigate('/home')}
          className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </div>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">My Account</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-brand-blue hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined">filter_list</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2632] pb-0 pt-2 sticky top-[64px] z-20 shadow-sm">
        <div className="flex border-b border-gray-200 dark:border-gray-700 px-4 justify-between">
          <a className="group flex flex-col items-center justify-center border-b-[3px] border-b-brand-blue pb-[13px] pt-4 flex-1 transition-all" href="#">
            <p className="text-brand-blue text-sm font-bold leading-normal tracking-[0.015em]">Active (1)</p>
          </a>
          <a className="group flex flex-col items-center justify-center border-b-[3px] border-b-transparent pb-[13px] pt-4 flex-1 hover:border-b-gray-300 dark:hover:border-b-gray-600 transition-all" href="#">
            <p className="text-slate-500 dark:text-gray-400 text-sm font-bold leading-normal tracking-[0.015em] group-hover:text-gray-600 dark:group-hover:text-gray-300">History</p>
          </a>
        </div>
      </div>

      <div className="px-4 pt-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-gradient-to-br from-brand-blue/10 to-white dark:from-brand-blue/20 dark:to-[#1a2632] p-4 shadow-sm border border-brand-blue/20 dark:border-brand-blue/30">
          <div className="flex items-center gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-sm shadow-blue-200 dark:shadow-none">
              <span className="material-symbols-outlined text-[20px]">loyalty</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Sudsy+ Subscription</h3>
              <p className="text-slate-500 dark:text-gray-400 text-sm font-medium mt-0.5">Active • Next Pickup Oct 24</p>
            </div>
          </div>
          <button className="shrink-0 rounded-lg bg-brand-blue border border-transparent px-4 py-2 text-sm font-bold text-white shadow-sm hover:opacity-90 transition-all">
            Manage Plan
          </button>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-gradient-to-br from-primary/10 to-white dark:from-primary/20 dark:to-[#1a2632] p-4 shadow-sm border border-primary/20 dark:border-primary/30">
          <div className="flex items-center gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm shadow-pink-200 dark:shadow-none">
              <span className="material-symbols-outlined text-[20px]">card_giftcard</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Refer & Save $20</h3>
              <p className="text-slate-500 dark:text-gray-400 text-sm font-medium mt-0.5">Give $20, Get $20 for every friend</p>
            </div>
          </div>
          <button className="shrink-0 rounded-lg bg-primary border border-transparent px-4 py-2 text-sm font-bold text-white shadow-sm hover:opacity-90 transition-all">
            Invite
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 pt-6 pb-2">
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-left">Current Order</h2>
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-[#1a2632] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-none border border-transparent dark:border-gray-800">
          <div className="flex flex-[2_2_0px] flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold text-brand-blue ring-1 ring-inset ring-brand-blue/20">
                  Cleaning in Progress
                </span>
              </div>
              <div>
                <p className="text-brand-blue text-xl font-bold leading-tight">Order #SW-4022</p>
                <p className="text-slate-500 dark:text-gray-400 text-sm font-normal leading-normal mt-1">12lbs Wash & Fold</p>
              </div>
              <div className="flex items-center gap-2 text-slate-500 dark:text-gray-400 text-sm mt-1">
                <span className="material-symbols-outlined text-[18px]">schedule</span>
                <span>ETA: Tomorrow, 5 PM</span>
              </div>
            </div>
            <button className="flex w-full md:w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-brand-blue text-white hover:opacity-90 transition-colors text-sm font-bold leading-normal shadow-sm shadow-blue-200 dark:shadow-none">
              <span className="truncate">Track Order</span>
            </button>
          </div>
          <div className="w-full md:w-1/3 aspect-video md:aspect-square bg-center bg-no-repeat bg-cover rounded-lg flex-1 relative overflow-hidden" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDnJpz6um4gPZ4gZ_QylK7ajzGKgRGrEyQCHj2htij7_jpOT2qTeJlsXmM2b7oZWlY471h4-Eq6J0rpiH5bMUxGd_Ft_Qc5qPto6Q38EHZh3xWlm4d2xjeM7lcQD29YYwCebAMk4dTN3oPz0Xn14nOaQaHO9zto7w8H14S2-dwD-1gfMsCHwQ6vHx4Dz9ICcU7f-l8HRYcS8x98gN5v5GgjPpJ0tfVa8YIOB9oavnv4iUsDEf5dxtTkNSZQ51hqPG75wHSw9cNKqlI")'}}>
            <div className="absolute inset-0 bg-black/10 dark:bg-black/40"></div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-2 pt-6">
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-left">Past Orders</h2>
      </div>

      <div className="flex flex-col gap-3 px-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-white dark:bg-[#1a2632] px-4 py-4 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-start gap-4 flex-1">
            <div className="text-brand-blue flex items-center justify-center rounded-full bg-brand-blue/10 shrink-0 size-12">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <div className="flex justify-between items-start w-full">
                <p className="text-brand-blue text-base font-bold leading-normal">Order #SW-3910</p>
                <p className="text-slate-900 dark:text-white text-base font-bold leading-normal">$45.00</p>
              </div>
              <p className="text-slate-500 dark:text-gray-400 text-sm font-normal leading-normal">Delivered • Oct 12</p>
              <p className="text-slate-400 dark:text-gray-500 text-xs mt-1">Wash & Fold, Dry Clean</p>
            </div>
          </div>
          <div className="shrink-0 flex justify-end">
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-white dark:bg-gray-800 border border-brand-blue text-brand-blue hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors text-sm font-bold leading-normal shadow-sm">
              <span className="truncate">Reorder</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-white dark:bg-[#1a2632] px-4 py-4 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-start gap-4 flex-1">
            <div className="text-brand-blue flex items-center justify-center rounded-full bg-brand-blue/10 shrink-0 size-12">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <div className="flex justify-between items-start w-full">
                <p className="text-brand-blue text-base font-bold leading-normal">Order #SW-3842</p>
                <p className="text-slate-900 dark:text-white text-base font-bold leading-normal">$22.50</p>
              </div>
              <p className="text-slate-500 dark:text-gray-400 text-sm font-normal leading-normal">Delivered • Sep 28</p>
              <p className="text-slate-400 dark:text-gray-500 text-xs mt-1">Dry Clean Only</p>
            </div>
          </div>
          <div className="shrink-0 flex justify-end">
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-white dark:bg-gray-800 border border-brand-blue text-brand-blue hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors text-sm font-bold leading-normal shadow-sm">
              <span className="truncate">Reorder</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-white dark:bg-[#1a2632] px-4 py-4 shadow-sm border border-gray-100 dark:border-gray-800 opacity-60 grayscale-[0.5]">
          <div className="flex items-start gap-4 flex-1">
            <div className="text-red-500 dark:text-red-400 flex items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20 shrink-0 size-12">
              <span className="material-symbols-outlined">cancel</span>
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <div className="flex justify-between items-start w-full">
                <p className="text-slate-900 dark:text-white text-base font-medium leading-normal line-through decoration-slate-400">Order #SW-3805</p>
                <p className="text-slate-500 dark:text-gray-500 text-base font-medium leading-normal">$0.00</p>
              </div>
              <p className="text-slate-500 dark:text-gray-400 text-sm font-normal leading-normal">Cancelled • Sep 15</p>
            </div>
          </div>
          <div className="shrink-0 flex justify-end">
            <div className="min-w-[84px] h-9"></div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent dark:from-[#101922] dark:via-[#101922] pb-6 pt-12 pointer-events-none flex justify-center z-40">
        <button 
          onClick={() => navigate('/schedule-pickup')}
          className="pointer-events-auto shadow-xl shadow-brand-blue/30 flex min-w-[220px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-gradient-to-r from-brand-blue to-primary text-white text-base font-bold leading-normal hover:opacity-95 hover:scale-[1.02] transition-all active:scale-95 gap-3"
        >
          <span className="material-symbols-outlined">local_laundry_service</span>
          <span className="truncate">Schedule New Pickup</span>
        </button>
      </div>
    </div>
  );
};

export default OrderHistory;
