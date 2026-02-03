import React from 'react';
import { AnalysisResult, RiskLevel } from '../types';
import { AlertCircle, CheckCircle2, HelpCircle, Info } from 'lucide-react';

interface ResultCardProps {
  result: AnalysisResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  // Calm, non-alarmist UI logic
  const getTheme = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.SAFE:
        return {
          borderColor: 'border-status-safe/30',
          textColor: 'text-status-safe',
          icon: <CheckCircle2 className="w-10 h-10 md:w-16 md:h-16 text-status-safe" strokeWidth={1} />,
          title: 'Looks good',
          bgGradient: 'from-status-safe/10 to-transparent'
        };
      case RiskLevel.SUSPICIOUS:
        return {
          borderColor: 'border-status-caution/30',
          textColor: 'text-status-caution',
          icon: <HelpCircle className="w-10 h-10 md:w-16 md:h-16 text-status-caution" strokeWidth={1} />,
          title: 'Be careful here',
          bgGradient: 'from-status-caution/10 to-transparent'
        };
      case RiskLevel.DANGEROUS:
        return {
          borderColor: 'border-status-unsafe/30',
          textColor: 'text-status-unsafe',
          icon: <AlertCircle className="w-10 h-10 md:w-16 md:h-16 text-status-unsafe" strokeWidth={1} />,
          title: 'Better not open this',
          bgGradient: 'from-status-unsafe/10 to-transparent'
        };
      default:
        return {
          borderColor: 'border-text-muted/30',
          textColor: 'text-text-muted',
          icon: <Info className="w-10 h-10 md:w-16 md:h-16 text-text-muted" strokeWidth={1} />,
          title: 'Unsure',
          bgGradient: 'from-text-muted/10 to-transparent'
        };
    }
  };

  const theme = getTheme(result.riskLevel);

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className={`rounded-3xl border ${theme.borderColor} bg-bg-card overflow-hidden relative shadow-2xl`}>
        {/* Soft Gradient Background */}
        <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${theme.bgGradient} opacity-50`} />
        
        <div className="p-6 md:p-8 relative z-10 flex flex-col items-center text-center">
          <div className="mb-4 md:mb-6 p-3 md:p-4 rounded-full bg-bg-main shadow-lg">
            {theme.icon}
          </div>
          
          <h2 className={`text-3xl md:text-4xl font-light mb-3 md:mb-4 ${theme.textColor} tracking-tight`}>{theme.title}</h2>
          <p className="text-lg md:text-xl text-text-main font-light leading-relaxed max-w-2xl">
            {result.summary}
          </p>
        </div>

        <div className="p-6 md:p-8 border-t border-white/5 bg-black/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Softly explained reasons */}
            <div>
              <h3 className="text-xs md:text-sm font-medium text-text-muted uppercase tracking-widest mb-3 md:mb-4">Why we think so</h3>
              <ul className="space-y-3">
                {result.redFlags.length > 0 ? (
                  result.redFlags.map((flag, idx) => (
                    <li key={idx} className="flex items-start text-text-main font-light text-sm md:text-base">
                      <span className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" />
                      {flag}
                    </li>
                  ))
                ) : (
                  <li className="text-text-muted font-light text-sm md:text-base">No specific concerns found.</li>
                )}
              </ul>
            </div>

            {/* Learning moment */}
            <div className="bg-bg-main/50 rounded-2xl p-5 md:p-6 border border-white/5">
              <div className="flex items-center gap-2 mb-2 md:mb-3 text-accent-cyan">
                <Info size={16} />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Tip</span>
              </div>
              <p className="text-text-main font-light italic leading-relaxed text-sm md:text-base">
                "{result.educationalTip}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};