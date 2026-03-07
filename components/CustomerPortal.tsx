import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, MapPin, Activity, Users, Settings, LogOut, ChevronRight, Bell, CreditCard, Crosshair, Radar, Zap, PhoneMissed, DollarSign } from 'lucide-react';
import { useAuth } from '../src/lib/auth';

const CustomerPortal: React.FC = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<'COMMAND_CENTER' | 'TERRITORY_CONTROL' | 'INTERCEPTS' | 'SETTINGS'>('COMMAND_CENTER');

  if (loading) {
    return (
      <div className="min-h-screen bg-base pt-32 pb-24 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-iron border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-base pt-32 pb-24 flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-panel border border-border p-10 rounded-lg text-center shadow-2xl">
          <ShieldCheck size={48} className="text-iron mx-auto mb-6" />
          <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight mb-4">Access Restricted</h2>
          <p className="text-muted text-sm font-bold uppercase tracking-widest mb-8">
            You must be logged in to access the IronClad Command Center.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base pt-24 pb-24">
      <div className="container mx-auto px-6">
        
        {/* Portal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-border pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iron/10 border border-iron/20 text-iron text-[10px] font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-iron animate-pulse"></span>
              Secure Connection Established
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight leading-none">
              COMMAND <br />
              <span className="text-iron">CENTER</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-panel border border-border flex items-center justify-center text-muted hover:text-white hover:border-iron transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-iron rounded-full animate-pulse"></span>
            </button>
            <div className="h-10 px-4 rounded-full bg-panel border border-border flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-iron/20 flex items-center justify-center text-iron text-xs font-bold">
                {user.displayName?.charAt(0) || 'U'}
              </div>
              <span className="text-xs font-bold text-white truncate max-w-[100px]">{user.email}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3 space-y-2">
            <button 
              onClick={() => setActiveTab('COMMAND_CENTER')}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${activeTab === 'COMMAND_CENTER' ? 'bg-iron/10 border-iron text-white' : 'bg-panel border-border text-muted hover:bg-panel-light hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <Radar size={18} className={activeTab === 'COMMAND_CENTER' ? 'text-iron' : ''} />
                <span className="text-xs font-bold uppercase tracking-widest">Overview</span>
              </div>
              <ChevronRight size={16} className={activeTab === 'COMMAND_CENTER' ? 'text-iron' : 'opacity-0'} />
            </button>
            
            <button 
              onClick={() => setActiveTab('TERRITORY_CONTROL')}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${activeTab === 'TERRITORY_CONTROL' ? 'bg-iron/10 border-iron text-white' : 'bg-panel border-border text-muted hover:bg-panel-light hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <MapPin size={18} className={activeTab === 'TERRITORY_CONTROL' ? 'text-iron' : ''} />
                <span className="text-xs font-bold uppercase tracking-widest">Territory Control</span>
              </div>
              <ChevronRight size={16} className={activeTab === 'TERRITORY_CONTROL' ? 'text-iron' : 'opacity-0'} />
            </button>

            <button 
              onClick={() => setActiveTab('INTERCEPTS')}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${activeTab === 'INTERCEPTS' ? 'bg-iron/10 border-iron text-white' : 'bg-panel border-border text-muted hover:bg-panel-light hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <Crosshair size={18} className={activeTab === 'INTERCEPTS' ? 'text-iron' : ''} />
                <span className="text-xs font-bold uppercase tracking-widest">Intercepted Leads</span>
              </div>
              <ChevronRight size={16} className={activeTab === 'INTERCEPTS' ? 'text-iron' : 'opacity-0'} />
            </button>

            <button 
              onClick={() => setActiveTab('SETTINGS')}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${activeTab === 'SETTINGS' ? 'bg-iron/10 border-iron text-white' : 'bg-panel border-border text-muted hover:bg-panel-light hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <Settings size={18} className={activeTab === 'SETTINGS' ? 'text-iron' : ''} />
                <span className="text-xs font-bold uppercase tracking-widest">System Settings</span>
              </div>
              <ChevronRight size={16} className={activeTab === 'SETTINGS' ? 'text-iron' : 'opacity-0'} />
            </button>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              
              {activeTab === 'COMMAND_CENTER' && (
                <motion.div 
                  key="command_center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {/* Stats Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-panel border border-border p-6 rounded-lg relative overflow-hidden group">
                      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <DollarSign size={100} />
                      </div>
                      <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Revenue Protected (30d)</p>
                      <p className="text-4xl font-display font-black text-white">$24,500</p>
                      <div className="mt-4 text-[10px] font-bold text-iron uppercase tracking-widest flex items-center gap-1">
                        <Activity size={12} />
                        <span>Based on avg ticket value</span>
                      </div>
                    </div>
                    
                    <div className="bg-panel border border-border p-6 rounded-lg relative overflow-hidden group">
                      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Crosshair size={100} />
                      </div>
                      <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Leads Intercepted (30d)</p>
                      <p className="text-4xl font-display font-black text-white">14</p>
                      <div className="mt-4 text-[10px] font-bold text-iron uppercase tracking-widest flex items-center gap-1">
                        <Zap size={12} />
                        <span>Avg routing time: 12.4s</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-panel border border-border p-6 rounded-lg relative overflow-hidden group">
                      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <MapPin size={100} />
                      </div>
                      <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Active Territories</p>
                      <p className="text-2xl font-display font-black text-white mt-2">1 LOCKED</p>
                      <div className="mt-4 text-[10px] font-bold text-muted uppercase tracking-widest flex items-center gap-1">
                        <span>55401 (Downtown Mpls)</span>
                      </div>
                    </div>

                    <div className="bg-panel border border-border p-6 rounded-lg relative overflow-hidden group">
                      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <ShieldCheck size={100} />
                      </div>
                      <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-2">System Status</p>
                      <p className="text-2xl font-display font-black text-white mt-2">ARMED & ACTIVE</p>
                      <div className="mt-4 text-[10px] font-bold text-iron uppercase tracking-widest flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-iron animate-pulse"></span>
                        <span>Monitoring local search traffic</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-panel border border-border rounded-lg overflow-hidden">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                      <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <Activity size={16} className="text-iron" /> Live Intercept Feed
                      </h3>
                    </div>
                    <div className="divide-y divide-border">
                      {[
                        { time: '14 mins ago', zip: '55401', type: 'Emergency Plumbing', status: 'Routed to SMS' },
                        { time: '2 hours ago', zip: '55401', type: 'HVAC Repair', status: 'Routed to SMS' },
                        { time: 'Yesterday', zip: '55401', type: 'Water Heater Install', status: 'Routed to SMS' },
                      ].map((item, i) => (
                        <div key={i} className="p-4 flex items-center justify-between hover:bg-panel-light transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-2 h-2 rounded-full bg-iron"></div>
                            <div>
                              <p className="text-sm font-bold text-white">{item.type}</p>
                              <p className="text-[10px] text-muted uppercase tracking-widest">{item.zip} • {item.time}</p>
                            </div>
                          </div>
                          <div className="text-[10px] font-bold text-iron uppercase tracking-widest border border-iron/20 bg-iron/10 px-2 py-1 rounded">
                            {item.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'TERRITORY_CONTROL' && (
                <motion.div 
                  key="territory_control"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="bg-panel border border-border rounded-lg overflow-hidden">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                      <h3 className="text-sm font-bold text-white uppercase tracking-widest">Locked Territories</h3>
                      <button className="bg-iron text-black px-4 py-2 rounded-sm text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">
                        Request Expansion
                      </button>
                    </div>
                    <div className="p-6">
                      <div className="border border-iron/30 bg-iron/5 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-iron/20 flex items-center justify-center">
                            <MapPin size={20} className="text-iron" />
                          </div>
                          <div>
                            <h4 className="text-lg font-display font-black text-white">55401</h4>
                            <p className="text-[10px] font-bold text-muted uppercase tracking-widest">Downtown Minneapolis</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-iron uppercase tracking-widest bg-iron/10 px-2 py-1 rounded border border-iron/20">
                            <ShieldCheck size={12} /> Exclusively Yours
                          </div>
                          <p className="text-[10px] text-muted uppercase tracking-widest mt-2">Renews: Oct 1, 2026</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-panel border border-border rounded-lg p-6">
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Territory Expansion Request</h3>
                    <p className="text-xs text-muted leading-relaxed mb-6">
                      Enter a zip code below to check availability. If available, you can request to lock it down. We strictly enforce one contractor per trade per zip code.
                    </p>
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        placeholder="Enter 5-digit Zip Code" 
                        className="flex-1 bg-base border border-border rounded px-4 py-3 text-white font-mono focus:border-iron outline-none"
                      />
                      <button className="bg-white text-black px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-iron transition-colors rounded">
                        Check Availability
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'INTERCEPTS' && (
                <motion.div 
                  key="intercepts"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-panel border border-border rounded-lg overflow-hidden"
                >
                  <div className="p-6 border-b border-border flex justify-between items-center">
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest">Intercepted Leads</h3>
                    <div className="flex gap-2">
                      <button className="text-[10px] font-bold text-iron uppercase tracking-widest border border-iron/20 bg-iron/10 px-3 py-1.5 rounded hover:bg-iron hover:text-black transition-colors">
                        Export CSV
                      </button>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border bg-base/50">
                          <th className="p-4 text-[10px] font-bold text-muted uppercase tracking-widest">Date/Time</th>
                          <th className="p-4 text-[10px] font-bold text-muted uppercase tracking-widest">Lead Info</th>
                          <th className="p-4 text-[10px] font-bold text-muted uppercase tracking-widest">Service Needed</th>
                          <th className="p-4 text-[10px] font-bold text-muted uppercase tracking-widest">Zip Code</th>
                          <th className="p-4 text-[10px] font-bold text-muted uppercase tracking-widest">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {[
                          { date: 'Oct 24, 14:22', name: 'J. Smith', phone: '(612) 555-0192', service: 'Emergency Plumbing', zip: '55401', status: 'Contacted' },
                          { date: 'Oct 24, 09:15', name: 'M. Johnson', phone: '(612) 555-8831', service: 'HVAC Repair', zip: '55401', status: 'Won' },
                          { date: 'Oct 23, 16:40', name: 'A. Davis', phone: '(612) 555-4429', service: 'Water Heater Install', zip: '55401', status: 'Pending' },
                          { date: 'Oct 21, 11:05', name: 'R. Wilson', phone: '(612) 555-9910', service: 'Pipe Leak', zip: '55401', status: 'Won' },
                        ].map((lead, i) => (
                          <tr key={i} className="hover:bg-panel-light transition-colors">
                            <td className="p-4 text-xs font-mono text-muted">{lead.date}</td>
                            <td className="p-4">
                              <p className="text-sm font-bold text-white">{lead.name}</p>
                              <p className="text-xs font-mono text-muted">{lead.phone}</p>
                            </td>
                            <td className="p-4 text-sm text-white">{lead.service}</td>
                            <td className="p-4 text-xs font-mono text-muted">{lead.zip}</td>
                            <td className="p-4">
                              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${
                                lead.status === 'Won' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                lead.status === 'Contacted' ? 'bg-iron/10 text-iron border-iron/20' :
                                'bg-white/5 text-muted border-white/10'
                              }`}>
                                {lead.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {activeTab === 'SETTINGS' && (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="bg-panel border border-border rounded-lg overflow-hidden">
                    <div className="p-6 border-b border-border">
                      <h3 className="text-sm font-bold text-white uppercase tracking-widest">Routing Preferences</h3>
                      <p className="text-xs text-muted mt-1">Configure how IronClad routes intercepted leads to your team.</p>
                    </div>
                    <div className="p-6 space-y-6">
                      <div>
                        <label className="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Primary SMS Routing Number</label>
                        <div className="flex gap-4">
                          <input type="tel" defaultValue="(612) 555-0000" className="flex-1 bg-base border border-border rounded px-4 py-2 text-white font-mono focus:border-iron outline-none" />
                          <button className="bg-iron text-black px-4 py-2 font-bold uppercase tracking-widest text-[10px] rounded hover:bg-white transition-colors">Update</button>
                        </div>
                        <p className="text-[10px] text-muted mt-2">Leads are texted to this number within 15 seconds of interception.</p>
                      </div>
                      <hr className="border-border" />
                      <div>
                        <label className="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Backup Email Routing</label>
                        <div className="flex gap-4">
                          <input type="email" defaultValue={user.email || ''} className="flex-1 bg-base border border-border rounded px-4 py-2 text-white font-mono focus:border-iron outline-none" />
                          <button className="bg-iron text-black px-4 py-2 font-bold uppercase tracking-widest text-[10px] rounded hover:bg-white transition-colors">Update</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-panel border border-border rounded-lg overflow-hidden">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                      <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-widest">Billing & Subscription</h3>
                        <p className="text-xs text-muted mt-1">Manage your IronClad subscription.</p>
                      </div>
                      <CreditCard size={24} className="text-muted" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <p className="text-white font-bold text-lg">Pro Tier - 1 Territory</p>
                          <p className="text-muted text-sm">$499 / month</p>
                        </div>
                        <div className="text-[10px] font-bold text-green-500 uppercase tracking-widest bg-green-500/10 border border-green-500/20 px-3 py-1 rounded">
                          Active
                        </div>
                      </div>
                      <button className="text-[10px] font-bold text-white uppercase tracking-widest border border-border bg-base px-4 py-2 rounded hover:border-white transition-colors">
                        Manage Payment Methods
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPortal;
