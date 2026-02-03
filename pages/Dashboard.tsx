import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { HistoryItem, RiskLevel } from '../types';
import { Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DashboardProps {
  history: HistoryItem[];
}

export const Dashboard: React.FC<DashboardProps> = ({ history }) => {
  const safeCount = history.filter(h => h.riskLevel === RiskLevel.SAFE).length;
  const suspiciousCount = history.filter(h => h.riskLevel === RiskLevel.SUSPICIOUS).length;
  const dangerousCount = history.filter(h => h.riskLevel === RiskLevel.DANGEROUS).length;

  const data = [
    { name: 'Safe', value: safeCount, color: '#45A29E' }, // Cyan
    { name: 'Tricky', value: suspiciousCount, color: '#FCD34D' }, // Amber
    { name: 'Unsafe', value: dangerousCount, color: '#FB923C' }, // Orange
  ].filter(d => d.value > 0);
  
  const chartData = data.length > 0 ? data : [{ name: 'Empty', value: 1, color: '#2C353F' }];

  return (
    <div className="p-4 md:p-12 max-w-7xl mx-auto space-y-8 md:space-y-12">
      <header className="mt-4 md:mt-0">
        <h1 className="text-3xl md:text-4xl font-extralight text-white mb-2">Hello.</h1>
        <p className="text-text-muted text-base md:text-lg font-light">Here is a gentle overview of your digital safety.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-bg-card p-6 md:p-8 rounded-3xl border border-white/5">
          <p className="text-text-muted text-xs md:text-sm font-medium uppercase tracking-widest">Items Checked</p>
          <p className="text-4xl md:text-5xl font-light text-white mt-3 md:mt-4">{history.length}</p>
        </div>
        
        <div className="bg-bg-card p-6 md:p-8 rounded-3xl border border-white/5">
          <p className="text-text-muted text-xs md:text-sm font-medium uppercase tracking-widest">Risks Avoided</p>
          <p className="text-4xl md:text-5xl font-light text-status-caution mt-3 md:mt-4">{dangerousCount + suspiciousCount}</p>
        </div>

        <div className="bg-bg-card p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 md:p-8 opacity-10">
             <Shield className="w-20 h-20 md:w-24 md:h-24" />
          </div>
          <p className="text-text-muted text-xs md:text-sm font-medium uppercase tracking-widest">Safety Score</p>
          <p className="text-4xl md:text-5xl font-light text-accent-glow mt-3 md:mt-4">
            {history.length === 0 ? '100' : Math.round((safeCount / history.length) * 100)}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Simple Donut Chart */}
        <div className="bg-bg-card p-6 md:p-8 rounded-3xl border border-white/5">
          <h3 className="text-lg font-light text-white mb-6 md:mb-8 text-center">What you've seen</h3>
          <div className="h-56 md:h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-text-muted text-sm font-light">Pattern</span>
            </div>
          </div>
        </div>

        {/* Recent Activity List */}
        <div className="bg-bg-card p-6 md:p-8 rounded-3xl border border-white/5 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <h3 className="text-lg font-light text-white">Recent Checks</h3>
            <Link to="/history" className="text-accent-cyan text-sm hover:text-white transition-colors flex items-center gap-2">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-3 md:space-y-4 flex-1">
            {history.slice(0, 4).map((item) => (
              <div key={item.id} className="group flex items-center justify-between p-3 md:p-4 rounded-2xl bg-bg-main/50 border border-transparent hover:border-white/10 transition-all">
                <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                  <div className={`w-1 h-10 md:w-1.5 md:h-12 rounded-full shrink-0 ${
                    item.riskLevel === RiskLevel.SAFE ? 'bg-status-safe' :
                    item.riskLevel === RiskLevel.SUSPICIOUS ? 'bg-status-caution' : 'bg-status-unsafe'
                  }`} />
                  <div className="min-w-0">
                    <p className="text-text-main font-light truncate group-hover:text-white transition-colors text-sm md:text-base">{item.summary}</p>
                    <p className="text-xs text-text-muted truncate font-mono mt-1 opacity-60">{item.originalContent}</p>
                  </div>
                </div>
                <div className="text-[10px] md:text-xs text-text-muted shrink-0 pl-3 md:pl-4">
                  {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}
                </div>
              </div>
            ))}
            {history.length === 0 && (
              <div className="flex-1 flex items-center justify-center text-text-muted font-light italic text-sm">
                Nothing checked yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};