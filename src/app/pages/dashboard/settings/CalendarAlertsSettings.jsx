import React, { useState } from "react";
import { Pencil, Pause, Trash2, Mail, Monitor, Clock, CalendarDays } from "lucide-react";

export function CalendarAlertsSettings() {
  const [quietHours, setQuietHours] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [browserAlerts, setBrowserAlerts] = useState(true);

  return (
    <div className="mx-auto max-w-[1000px] p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-['Inter'] text-[28px] font-semibold text-white">Calendar Alerts</h1>
        <p className="mt-2 text-[15px] text-[#8b8f99]">Manage your macroeconomic event subscriptions and notification preferences.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Subscription Counter Card */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#18191d]/50 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium uppercase tracking-wider text-[#8b8f99]">Usage</span>
              <div className="flex items-baseline gap-2">
                <span className="font-['JetBrains_Mono'] text-[32px] font-semibold leading-none text-white">5</span>
                <span className="font-['JetBrains_Mono'] text-[20px] text-[#6b7080]">/ 20</span>
                <span className="ml-2 text-[14px] text-[#b1b5c3]">subscriptions used</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/5 bg-[#1F2128] px-3 py-1">
                <div className="size-2 rounded-full bg-[#43f8d3]" />
                <span className="text-[13px] font-medium text-white">Pro plan</span>
              </div>
              <button className="text-[13px] font-medium text-[#43f8d3] hover:underline">Upgrade limits</button>
            </div>
          </div>
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/5">
            <div className="h-full w-[25%] rounded-full bg-[#43f8d3]" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Quiet Hours Card */}
          <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.06] bg-[#18191d]/50 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-['Inter'] text-[16px] font-medium text-white">Quiet hours</h3>
                <p className="text-[13px] text-[#8b8f99]">Pause alerts during quiet hours</p>
              </div>
              <button
                onClick={() => setQuietHours(!quietHours)}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${quietHours ? 'bg-[#43f8d3]' : 'bg-white/20'}`}>
                
                <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${quietHours ? 'translate-x-4 bg-[#101114]' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className={`flex flex-col gap-4 transition-opacity ${quietHours ? 'opacity-100' : 'pointer-events-none opacity-50'}`}>
              <div className="flex items-center gap-4">
                <div className="flex flex-1 flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#8b8f99]">From</label>
                  <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#101114] px-3 py-2">
                    <Clock className="size-4 text-[#6b7080]" />
                    <select className="w-full bg-transparent text-[14px] text-white outline-none">
                      <option>10:00 PM</option>
                      <option>11:00 PM</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#8b8f99]">To</label>
                  <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#101114] px-3 py-2">
                    <Clock className="size-4 text-[#6b7080]" />
                    <select className="w-full bg-transparent text-[14px] text-white outline-none">
                      <option>6:00 AM</option>
                      <option>7:00 AM</option>
                    </select>
                  </div>
                </div>
              </div>
              <p className="text-[12px] text-[#6b7080]">Your timezone: Africa/Dar es Salaam (auto-detected)</p>
            </div>
          </div>

          {/* Channels Cards */}
          <div className="flex flex-col gap-6">
            {/* Email Preferences */}
            <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-[#18191d]/50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Mail className="size-4 text-[#b1b5c3]" />
                    <h3 className="font-['Inter'] text-[16px] font-medium text-white">Email alerts</h3>
                  </div>
                  <p className="text-[13px] text-[#8b8f99]">Send calendar alerts to my email</p>
                </div>
                <button
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${emailAlerts ? 'bg-[#43f8d3]' : 'bg-white/20'}`}>
                  
                  <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${emailAlerts ? 'translate-x-4 bg-[#101114]' : 'translate-x-1'}`} />
                </button>
              </div>
              <p className="text-[12px] text-[#6b7080]">Alerts bundle into digests if multiple events trigger within 10 minutes</p>
            </div>

            {/* Browser Notifications */}
            <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-[#18191d]/50 p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Monitor className="size-4 text-[#b1b5c3]" />
                    <h3 className="font-['Inter'] text-[16px] font-medium text-white">Browser notifications</h3>
                  </div>
                  <p className="text-[13px] text-[#8b8f99]">Push notifications to your devices</p>
                </div>
              </div>
              
              <div className="flex flex-col gap-3 rounded-xl border border-white/[0.04] bg-[#101114] p-3">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[14px] font-medium text-white">Chrome on macOS</span>
                    <span className="text-[12px] text-[#6b7080]">Last seen: Today, 10:42 AM</span>
                  </div>
                  <button className="text-[13px] font-medium text-[#ef4444]/80 hover:text-[#ef4444]">Remove</button>
                </div>
              </div>

              <button className="flex w-fit items-center gap-2 text-[13px] font-medium text-[#43f8d3] hover:underline">
                Enable on this device
              </button>
            </div>
          </div>
        </div>

        {/* Active Subscriptions Table */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-[#18191d]/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-['Inter'] text-[18px] font-medium text-white">Active Subscriptions</h3>
            <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/10">
              <CalendarDays className="size-4" />
              Browse Calendar
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wider text-[#8b8f99]">
                  <th className="pb-3 pl-2 font-medium">Event</th>
                  <th className="pb-3 font-medium">Currency</th>
                  <th className="pb-3 font-medium">Lead Times</th>
                  <th className="pb-3 font-medium">Channels</th>
                  <th className="pb-3 pr-2 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {[
                { event: "CPI y/y", currency: "USD", times: ["1h", "Release"], channels: ["email", "browser"] },
                { event: "ECB Rate Decision", currency: "EUR", times: ["2h", "10m", "Release"], channels: ["browser"] },
                { event: "Non-Farm Employment Change", currency: "USD", times: ["1h"], channels: ["email"] }].
                map((sub, i) =>
                <tr key={i} className="group transition-colors hover:bg-white/[0.015]">
                    <td className="py-4 pl-2">
                      <span className="font-medium text-white">{sub.event}</span>
                    </td>
                    <td className="py-4">
                      <div className="inline-flex items-center justify-center rounded-full bg-white/5 px-2.5 py-1 text-[12px] font-medium text-[#b1b5c3]">
                        {sub.currency}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {sub.times.map((t) =>
                      <span key={t} className="rounded-md bg-[#43f8d3]/10 px-2 py-0.5 text-[11px] font-medium text-[#43f8d3]">
                            {t}
                          </span>
                      )}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 text-[#8b8f99]">
                        {sub.channels.includes("email") && <Mail className="size-4" />}
                        {sub.channels.includes("browser") && <Monitor className="size-4" />}
                      </div>
                    </td>
                    <td className="py-4 pr-2 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <button className="rounded p-1.5 text-[#8b8f99] hover:bg-white/5 hover:text-white" title="Edit">
                          <Pencil className="size-4" />
                        </button>
                        <button className="rounded p-1.5 text-[#8b8f99] hover:bg-white/5 hover:text-white" title="Pause">
                          <Pause className="size-4" />
                        </button>
                        <button className="rounded p-1.5 text-[#ef4444]/80 hover:bg-[#ef4444]/10 hover:text-[#ef4444]" title="Remove">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>);

}