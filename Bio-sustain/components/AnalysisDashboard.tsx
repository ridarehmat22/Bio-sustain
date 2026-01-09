
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  FlaskConical, 
  TrendingUp, 
  Leaf, 
  Settings, 
  ChevronRight,
  Activity,
  Globe,
  Award,
  Zap
} from 'lucide-react';
import { MicrobeAnalysis } from '../types';

interface Props {
  results: MicrobeAnalysis[];
  active: MicrobeAnalysis | null;
  onSelect: (m: MicrobeAnalysis) => void;
}

const COLORS = ['#059669', '#10b981', '#34d399', '#6ee7b7'];

const AnalysisDashboard: React.FC<Props> = ({ results, active, onSelect }) => {
  if (!active) return null;

  const yieldGraphData = active.yields.map(y => ({
    name: y.name,
    score: y.potentialScore
  }));

  const pieData = [
    { name: 'Eco Score', value: active.environmentalImpact.ecoScore },
    { name: 'Impact', value: 100 - active.environmentalImpact.ecoScore },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-in fade-in duration-500 pb-12">
      {/* List of Microbes */}
      <div className="lg:col-span-1 space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Research Inventory</h3>
        <div className="space-y-2.5 overflow-y-auto max-h-[75vh] pr-2 custom-scrollbar">
          {results.map((res, i) => (
            <button
              key={i}
              onClick={() => onSelect(res)}
              className={`w-full p-5 rounded-[1.5rem] text-left border transition-all flex items-center justify-between group ${
                active.microbeName === res.microbeName 
                ? 'bg-white border-emerald-500 shadow-lg shadow-emerald-500/5 text-slate-900 ring-2 ring-emerald-500/10' 
                : 'bg-white/40 border-slate-200 text-slate-500 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <FlaskConical className={`w-5 h-5 ${active.microbeName === res.microbeName ? 'text-emerald-600' : 'text-slate-300'}`} />
                <span className="font-black text-sm tracking-tight truncate max-w-[140px]">{res.microbeName}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${active.microbeName === res.microbeName ? 'text-emerald-500' : 'text-slate-300'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Main Analysis Display */}
      <div className="lg:col-span-3 space-y-8">
        
        {/* Header Summary */}
        <div className="glass-card p-10 rounded-[3rem] bg-gradient-to-br from-white to-emerald-50/30 border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-3">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter">{active.microbeName}</h2>
              <p className="text-slate-600 font-medium text-lg leading-relaxed max-w-2xl">
                {active.generalDescription}
              </p>
            </div>
            <div className="flex items-center gap-4 bg-emerald-600 p-5 rounded-[2rem] shadow-xl shadow-emerald-600/20">
              <Activity className="text-white w-8 h-8" />
              <div>
                <p className="text-[9px] font-black text-emerald-100 uppercase tracking-widest">Lab Status</p>
                <p className="text-lg font-black text-white tracking-tight uppercase">Optimal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Graphs Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Growth Curve Graph */}
          <div className="glass-card p-8 rounded-[2.5rem] border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[11px] font-black text-slate-400 flex items-center gap-2 uppercase tracking-widest">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                Growth Trajectory
              </h3>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={active.simulatedGrowth}>
                  <defs>
                    <linearGradient id="colorDen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} dy={10} />
                  <YAxis hide />
                  <Tooltip contentStyle={{backgroundColor: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                  <Area type="monotone" dataKey="density" stroke="#059669" fillOpacity={1} fill="url(#colorDen)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Yield Potential Graph */}
          <div className="glass-card p-8 rounded-[2.5rem] border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[11px] font-black text-slate-400 flex items-center gap-2 uppercase tracking-widest">
                <Award className="w-4 h-4 text-amber-500" />
                Yield Benchmarks
              </h3>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldGraphData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} axisLine={false} tickLine={false} dy={10} />
                  <YAxis hide />
                  <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} contentStyle={{backgroundColor: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '16px'}} />
                  <Bar dataKey="score" radius={[10, 10, 10, 10]} barSize={32}>
                    {yieldGraphData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Detailed Yield Cards */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2.5 px-2">
            <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
            Metabolic Outputs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {active.yields.map((y, i) => (
              <div key={i} className="glass-card p-8 rounded-[2.5rem] border-slate-100 hover:border-emerald-200 hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start mb-5">
                  <h4 className="text-lg font-black text-slate-800 group-hover:text-emerald-700 transition-colors uppercase tracking-tight">{y.name}</h4>
                  <span className="text-[10px] font-black px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg">{y.marketValue}</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Description</p>
                    <p className="text-xs text-slate-600 font-bold leading-relaxed">{y.whatIsThis}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Applications</p>
                    <p className="text-xs text-slate-500 italic font-medium leading-relaxed">"{y.howItsUsed}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environmental & Optimization Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Optimization Tips */}
          <div className="glass-card p-10 rounded-[3rem] border-emerald-100">
            <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2.5 uppercase tracking-tight">
              <Settings className="w-5 h-5 text-emerald-600" />
              Cultivation Protocol
            </h3>
            <div className="space-y-5">
              {active.optimizationTips.map((tip, i) => (
                <div key={i} className="flex gap-5 p-5 bg-emerald-50/50 rounded-[1.8rem] border border-emerald-100/50 hover:bg-white hover:shadow-md transition-all">
                  <div className="bg-emerald-600 p-2.5 h-fit rounded-xl text-white font-black text-xs shadow-lg shadow-emerald-600/10">0{i+1}</div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{tip.focus}</p>
                    <p className="text-sm font-black text-slate-800">{tip.action}</p>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{tip.whyItWorks}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="glass-card p-10 rounded-[3rem] border-emerald-100">
            <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2.5 uppercase tracking-tight">
              <Leaf className="w-5 h-5 text-emerald-600" />
              Eco Stewardship
            </h3>
            <div className="flex flex-col sm:flex-row gap-10 items-center mb-8">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={50} outerRadius={65} paddingAngle={8} dataKey="value" stroke="none">
                      <Cell fill="#059669" />
                      <Cell fill="#f1f5f9" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black text-emerald-600 leading-none">{active.environmentalImpact.ecoScore}%</span>
                  <span className="text-[8px] font-black text-slate-400 uppercase mt-1 tracking-widest">Eco Grade</span>
                </div>
              </div>
              <div className="flex-1 space-y-4 w-full">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-tight">Resource Drain</span>
                  <span className="text-xs font-black text-slate-800">{active.environmentalImpact.carbonLevel}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-tight">Hydration Need</span>
                  <span className="text-xs font-black text-slate-800">{active.environmentalImpact.waterUsage}</span>
                </div>
              </div>
            </div>
            <div className="p-6 bg-emerald-50 rounded-[1.8rem] border border-emerald-100 shadow-sm shadow-emerald-600/5">
              <div className="flex items-center gap-2.5 mb-2.5">
                <Globe className="w-4 h-4 text-emerald-600" />
                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Sustainability Directive</span>
              </div>
              <p className="text-xs text-slate-600 font-bold leading-relaxed italic">
                "{active.environmentalImpact.greenTip}"
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalysisDashboard;