import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend
} from 'recharts';
import { TrendingUp, ShieldAlert, DollarSign, Activity, Zap } from 'lucide-react';

const data = [
  { name: 'JAN', leaked: 45000, captured: 12000 },
  { name: 'FEB', leaked: 52000, captured: 15000 },
  { name: 'MAR', leaked: 38000, captured: 28000 },
  { name: 'APR', leaked: 30000, captured: 45000 },
  { name: 'MAY', leaked: 25000, captured: 58000 },
  { name: 'JUN', leaked: 15000, captured: 72000 },
];

const VaultDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 border border-border rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><DollarSign size={48} className="text-iron" /></div>
          <p className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-2">Total Recovery Potential</p>
          <h3 className="text-4xl font-display font-black text-white">$242,500</h3>
          <div className="mt-4 flex items-center gap-2 text-green-500 text-[10px] font-bold uppercase">
            <TrendingUp size={12} /> +14% vs Last Quarter
          </div>
        </div>
        
        <div className="p-8 border border-border rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldAlert size={48} className="text-danger" /></div>
          <p className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-2">Market Competition</p>
          <h3 className="text-4xl font-display font-black text-danger">CRITICAL</h3>
          <div className="mt-4 flex items-center gap-2 text-danger text-[10px] font-bold uppercase">
            <Activity size={12} /> High Competitive Density
          </div>
        </div>

        <div className="p-8 border border-border rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Activity size={48} className="text-iron" /></div>
          <p className="text-[10px] font-black text-muted uppercase tracking-[0.3em] mb-2">Response Rate</p>
          <h3 className="text-4xl font-display font-black text-white">98.4%</h3>
          <div className="mt-4 flex items-center gap-2 text-iron text-[10px] font-bold uppercase">
             <Zap size={12} /> 15s Avg Response Time
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 border border-border rounded-xl">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-white font-display font-black uppercase tracking-widest text-sm">Revenue Recovery Projection</h4>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-danger"></div>
                <span className="text-[9px] font-bold text-muted uppercase">Leaked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-iron"></div>
                <span className="text-[9px] font-bold text-muted uppercase">Captured</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCaptured" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFB300" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFB300" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLeaked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E1E1E" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#4A4A4A" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#8E9299', fontWeight: 'bold' }}
                />
                <YAxis 
                  stroke="#4A4A4A" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#8E9299', fontWeight: 'bold' }}
                  tickFormatter={(value) => `$${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#121212', border: '1px solid #1E1E1E', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                />
                <Area type="monotone" dataKey="leaked" stroke="#FF3B30" fillOpacity={1} fill="url(#colorLeaked)" strokeWidth={2} />
                <Area type="monotone" dataKey="captured" stroke="#FFB300" fillOpacity={1} fill="url(#colorCaptured)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 border border-border rounded-xl">
          <h4 className="text-white font-display font-black uppercase tracking-widest text-sm mb-8">Lead Source Displacement</h4>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E1E1E" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#4A4A4A" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#8E9299', fontWeight: 'bold' }}
                />
                <YAxis 
                  stroke="#4A4A4A" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#8E9299', fontWeight: 'bold' }}
                />
                <Tooltip 
                  cursor={{fill: '#1E1E1E'}}
                  contentStyle={{ backgroundColor: '#121212', border: '1px solid #1E1E1E', borderRadius: '8px' }}
                />
                <Bar dataKey="captured" fill="#FFB300" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaultDashboard;
