import React from 'react';
import { AnalysisResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, TooltipProps } from 'recharts';
import { TrendingUp, DollarSign, Recycle, ArrowRightCircle, CheckCircle2, Factory } from 'lucide-react';

interface DashboardProps {
  data: AnalysisResult;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
        <p className="font-semibold text-slate-800">{label || payload[0].name}</p>
        <p className="text-sm text-emerald-600">
          {payload[0].value} {label ? 'USD' : '%'}
        </p>
      </div>
    );
  }
  return null;
};

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const financialData = [
    { name: 'Current Cost', value: data.financials.currentDisposalCost, fill: '#ef4444' },
    { name: 'Est. Savings', value: data.financials.potentialSavings, fill: '#10b981' },
    { name: 'Revenue', value: data.financials.potentialRevenue, fill: '#3b82f6' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Summary */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <span className="px-2 py-1 text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-600 rounded">
               Analysis Complete
             </span>
             <span className="text-sm text-slate-400">ID: #WO-{Math.floor(Math.random() * 10000)}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800">{data.wasteType} Optimization</h2>
          <p className="text-slate-500 max-w-2xl mt-1">{data.summary}</p>
        </div>
        <div className="flex items-center gap-4 bg-emerald-50 px-6 py-4 rounded-lg border border-emerald-100">
           <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
             <TrendingUp size={24} />
           </div>
           <div>
             <p className="text-sm text-emerald-800 font-medium">Net Annual Benefit</p>
             <p className="text-2xl font-bold text-emerald-700">${data.financials.netBenefit.toLocaleString()}</p>
           </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">CO2e Reduction</h3>
            <LeafIcon className="text-emerald-500 w-5 h-5" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{data.environmentalImpact.co2Reduction} <span className="text-sm font-normal text-slate-400">tons</span></p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">Waste Diverted</h3>
            <Recycle className="text-blue-500 w-5 h-5" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{data.environmentalImpact.landfillDiverted} <span className="text-sm font-normal text-slate-400">tons</span></p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">Potential Revenue</h3>
            <DollarSign className="text-amber-500 w-5 h-5" />
          </div>
          <p className="text-2xl font-bold text-slate-800">${data.financials.potentialRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-medium text-slate-500">Top Partner</h3>
            <Factory className="text-purple-500 w-5 h-5" />
          </div>
          <p className="text-lg font-bold text-slate-800 truncate">{data.partners[0]?.name || "None"}</p>
          <p className="text-xs text-slate-400">Match Score: {data.partners[0]?.matchScore || 0}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composition Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-1">
          <h3 className="font-semibold text-slate-800 mb-4">Material Composition</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.composition}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.composition.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || '#cbd5e1'} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3Rs Strategy List */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="font-semibold text-slate-800 mb-4">3Rs Optimization Plan</h3>
          <div className="space-y-4">
            {data.optimizationPlan.map((item, index) => (
              <div key={index} className="group p-4 border border-slate-100 rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors flex flex-col sm:flex-row gap-4 items-start">
                <div className={`p-2 rounded-lg shrink-0 ${
                  item.category === 'Reduce' ? 'bg-amber-100 text-amber-700' :
                  item.category === 'Reuse' ? 'bg-blue-100 text-blue-700' :
                  'bg-emerald-100 text-emerald-700'
                }`}>
                  <Recycle size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                       item.category === 'Reduce' ? 'bg-amber-100 text-amber-800' :
                       item.category === 'Reuse' ? 'bg-blue-100 text-blue-800' :
                       'bg-emerald-100 text-emerald-800'
                    }`}>{item.category}</span>
                    <h4 className="font-semibold text-slate-800">{item.title}</h4>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{item.description}</p>
                  <div className="flex gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><ArrowRightCircle size={12}/> Feasibility: {item.feasibility}</span>
                    <span className="flex items-center gap-1"><DollarSign size={12}/> Est. Impact: ${item.estimatedValue.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-4">Financial Projections</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financialData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Partners List */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-4">Recommended Partners</h3>
          <div className="space-y-3">
            {data.partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500">
                    <Factory size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-800">{partner.name}</h4>
                    <p className="text-xs text-slate-500">{partner.type} • {partner.location}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                   <div className="text-emerald-600 font-bold text-sm">{partner.matchScore}% Match</div>
                   <button className="text-xs text-blue-600 hover:underline mt-1">Connect</button>
                </div>
              </div>
            ))}
            {data.partners.length === 0 && (
              <p className="text-slate-400 text-sm text-center py-4">No specific partners found for this material.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for icon
const LeafIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>
)

export default Dashboard;