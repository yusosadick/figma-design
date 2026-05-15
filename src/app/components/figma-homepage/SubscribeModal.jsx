import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock } from "lucide-react";











export function SubscribeModal({ isOpen, onClose, event, userTier, isSubscribed = false }) {
  const [notify2h, setNotify2h] = useState(false);
  const [notify1h, setNotify1h] = useState(true);
  const [notify10m, setNotify10m] = useState(false);
  const [notifyRelease, setNotifyRelease] = useState(true);

  const [sendEmail, setSendEmail] = useState(true);
  const [sendBrowser, setSendBrowser] = useState(false);

  if (!isOpen || !event) return null;

  const isBasic = userTier === "basic";
  const isPro = userTier === "pro";
  const isPremium = userTier === "premium";

  return (
    <AnimatePresence>
      {isOpen &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#030213]/80 backdrop-blur-sm"
          onClick={onClose} />
        
          <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#43f8d3]/30 bg-[#101114] shadow-2xl shadow-[#43f8d3]/10">
          
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
              <h3 className="font-['Inter'] text-[18px] font-semibold text-white">Event Subscription</h3>
              <button onClick={onClose} className="rounded-full p-1.5 text-[#8b8f99] transition-colors hover:bg-white/5 hover:text-white">
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Event Info */}
              <div className="mb-8 flex items-center gap-3 rounded-xl border border-white/[0.04] bg-[#18191d] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 font-medium text-white">
                  {event.currency}
                </div>
                <div className="flex flex-col">
                  <span className="font-['Inter'] text-[15px] font-medium text-white">{event.event}</span>
                  <div className="flex items-center gap-2 text-[13px] text-[#8b8f99]">
                    <span>{event.day.split("—")[0].trim()}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>

              {/* Notify me at */}
              <div className="mb-8">
                <h4 className="mb-4 font-['Inter'] text-[14px] font-medium text-white">Notify me at</h4>
                <div className="flex flex-col gap-3">
                  <label className={`flex items-center gap-3 ${isBasic || isPro ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
                    <div className="relative flex items-center justify-center">
                      <input
                      type="checkbox"
                      checked={notify2h}
                      onChange={(e) => setNotify2h(e.target.checked)}
                      disabled={isBasic || isPro}
                      className="peer size-5 appearance-none rounded border border-white/20 bg-transparent checked:border-[#43f8d3] checked:bg-[#43f8d3]" />
                    
                      <svg className="pointer-events-none absolute size-3.5 text-[#101114] opacity-0 peer-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#b1b5c3]">2 hours before</span>
                    {(isBasic || isPro) && <Lock className="ml-auto size-3.5 text-[#8b8f99]" />}
                  </label>

                  <label className="flex cursor-pointer items-center gap-3">
                    <div className="relative flex items-center justify-center">
                      <input
                      type="checkbox"
                      checked={notify1h}
                      onChange={(e) => setNotify1h(e.target.checked)}
                      className="peer size-5 appearance-none rounded border border-white/20 bg-transparent checked:border-[#43f8d3] checked:bg-[#43f8d3]" />
                    
                      <svg className="pointer-events-none absolute size-3.5 text-[#101114] opacity-0 peer-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#b1b5c3]">1 hour before</span>
                  </label>

                  <label className={`flex items-center gap-3 ${isBasic ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
                    <div className="relative flex items-center justify-center">
                      <input
                      type="checkbox"
                      checked={notify10m}
                      onChange={(e) => setNotify10m(e.target.checked)}
                      disabled={isBasic}
                      className="peer size-5 appearance-none rounded border border-white/20 bg-transparent checked:border-[#43f8d3] checked:bg-[#43f8d3]" />
                    
                      <svg className="pointer-events-none absolute size-3.5 text-[#101114] opacity-0 peer-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#b1b5c3]">10 minutes before</span>
                    {isBasic && <Lock className="ml-auto size-3.5 text-[#8b8f99]" />}
                  </label>

                  <label className="flex cursor-pointer items-center gap-3">
                    <div className="relative flex items-center justify-center">
                      <input
                      type="checkbox"
                      checked={notifyRelease}
                      onChange={(e) => setNotifyRelease(e.target.checked)}
                      className="peer size-5 appearance-none rounded border border-white/20 bg-transparent checked:border-[#43f8d3] checked:bg-[#43f8d3]" />
                    
                      <svg className="pointer-events-none absolute size-3.5 text-[#101114] opacity-0 peer-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7.5L5.5 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#b1b5c3]">When data releases</span>
                  </label>
                </div>
              </div>

              {/* Send via */}
              <div className="mb-8">
                <h4 className="mb-4 font-['Inter'] text-[14px] font-medium text-white">Send via</h4>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[14px] text-white">Email</span>
                      <span className="text-[12px] text-[#8b8f99]">user@example.com</span>
                    </div>
                    <button
                    onClick={() => setSendEmail(!sendEmail)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${sendEmail ? 'bg-[#43f8d3]' : 'bg-white/20'}`}>
                    
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${sendEmail ? 'translate-x-4 bg-[#101114]' : 'translate-x-1'}`} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[14px] text-white">Browser notifications</span>
                      <span className="text-[12px] text-[#8b8f99]">Get instant alerts on this device</span>
                    </div>
                    <button
                    onClick={() => setSendBrowser(!sendBrowser)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${sendBrowser ? 'bg-[#43f8d3]' : 'bg-white/20'}`}>
                    
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${sendBrowser ? 'translate-x-4 bg-[#101114]' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-end gap-3">
                  <button onClick={onClose} className="rounded-full px-5 py-2.5 text-[14px] font-medium text-[#b1b5c3] transition-colors hover:bg-white/5 hover:text-white">
                    Cancel
                  </button>
                  <button onClick={onClose} className="rounded-full bg-[#43f8d3] px-6 py-2.5 text-[14px] font-semibold text-[#101114] transition-transform hover:scale-105">
                    Save
                  </button>
                </div>
                {isSubscribed &&
              <button onClick={onClose} className="text-center text-[13px] text-[#ef4444]/80 transition-colors hover:text-[#ef4444]">
                    Unsubscribe from this event
                  </button>
              }
              </div>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}