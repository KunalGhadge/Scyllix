import React, { useMemo } from 'react';
import { Shield, Lock, Smartphone, Mail, AlertCircle, Sparkles } from 'lucide-react';
import { HistoryItem } from '../types';

interface EducationProps {
  history?: HistoryItem[];
}

export const Education: React.FC<EducationProps> = ({ history = [] }) => {
  const insights = useMemo(() => {
    if (history.length === 0) return null;

    const dangerousItems = history.filter(h => h.riskLevel === 'DANGEROUS' || h.riskLevel === 'SUSPICIOUS');
    const redFlags = dangerousItems.flatMap(h => h.redFlags);
    
    const flagCounts = redFlags.reduce((acc, flag) => {
      acc[flag] = (acc[flag] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topFlag = (Object.entries(flagCounts) as [string, number][]).sort((a, b) => b[1] - a[1])[0];

    return {
      threatCount: dangerousItems.length,
      topPattern: topFlag ? topFlag[0] : null,
      topPatternCount: topFlag ? topFlag[1] : 0,
      totalScans: history.length
    };
  }, [history]);

  const modules = [
    {
      title: "Fake Login Pages",
      desc: "Sites that look real but aren't. Always check the address bar.",
      icon: <Lock className="text-accent-cyan" size={24} />,
      level: "Basic",
    },
    {
      title: "False Urgency",
      desc: "\"Act now or lose your account!\" Real companies rarely panic you.",
      icon: <AlertCircle className="text-status-caution" size={24} />,
      level: "Basic",
    },
    {
      title: "Text Message Scams",
      desc: "Random delivery issues? It's usually a trick to get you to click.",
      icon: <Smartphone className="text-accent-glow" size={24} />,
      level: "Medium",
    },
    {
      title: "Email Impersonators",
      desc: "Check the sender address carefully. Names can be faked easily.",
      icon: <Mail className="text-status-unsafe" size={24} />,
      level: "Medium",
    }
  ];

  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-light text-white mb-2">Library</h1>
        <p className="text-text-muted font-light max-w-2xl">
          Simple guides to help you recognize tricks before they happen.
        </p>
      </header>

      {/* Dynamic Insights Section */}
      {insights && insights.threatCount > 0 && (
        <div className="mb-12 bg-bg-card rounded-3xl p-8 border border-accent-cyan/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4 text-accent-glow uppercase tracking-widest text-xs font-bold">
                <Sparkles size={14} />
                Insight
              </div>
              <h2 className="text-2xl font-light text-white mb-3">
                You've seen <span className="text-accent-glow">"{insights.topPattern}"</span> quite often.
              </h2>
              <p className="text-text-main font-light leading-relaxed">
                It appeared in {insights.topPatternCount} of your recent checks. Scammers like this trick because it works on many people.
              </p>
            </div>
          </div>
        </div>
      )}

      {(!insights || insights.threatCount === 0) && (
        <div className="mb-12 p-8 bg-bg-card rounded-3xl border border-white/5 flex items-center gap-6">
            <div className="p-4 bg-bg-main rounded-full">
                <Shield className="text-status-safe" size={32} strokeWidth={1} />
            </div>
            <div>
                <h3 className="text-xl font-light text-white mb-1">All clear so far</h3>
                <p className="text-text-muted font-light">You haven't bumped into anything tricky yet. Great job.</p>
            </div>
        </div>
      )}

      <h2 className="text-lg font-medium text-white mb-6">Common Patterns</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((mod, idx) => (
          <div key={idx} className="group p-8 rounded-3xl bg-bg-card border border-white/5 hover:border-accent-cyan/30 hover:bg-bg-card/80 transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-6">
              <div className="p-4 bg-bg-main rounded-2xl group-hover:scale-110 transition-transform">
                {mod.icon}
              </div>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-text-muted">
                {mod.level}
              </span>
            </div>
            <h3 className="text-xl font-light text-white mb-3">{mod.title}</h3>
            <p className="text-text-muted font-light leading-relaxed">{mod.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};