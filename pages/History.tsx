import React from 'react';
import { HistoryItem, RiskLevel } from '../types';
import { Link2, Mail, MessageSquare, Trash2, Clock } from 'lucide-react';

interface HistoryProps {
  history: HistoryItem[];
  onClear: () => void;
}

export const History: React.FC<HistoryProps> = ({ history, onClear }) => {
  return (
    <div className="p-6 md:p-12 max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-3xl font-light text-white mb-2">History</h1>
          <p className="text-text-muted font-light">Things you've checked recently.</p>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="flex items-center gap-2 px-4 py-2 text-status-unsafe hover:bg-status-unsafe/10 rounded-lg transition-colors text-sm"
          >
            <Trash2 size={16} />
            Clear
          </button>
        )}
      </div>

      <div className="space-y-4">
        {history.length === 0 ? (
          <div className="text-center py-24 bg-bg-card/30 rounded-3xl border border-white/5 border-dashed">
            <div className="bg-bg-card w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="text-text-muted" size={32} strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">It's quiet here</h3>
            <p className="text-text-muted font-light">Once you start checking items, they will show up here.</p>
          </div>
        ) : (
          history.map((item) => (
            <div key={item.id} className="bg-bg-card p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-6 flex-1">
                  <div className={`mt-1 p-3 rounded-xl shrink-0 ${
                    item.riskLevel === RiskLevel.SAFE ? 'bg-status-safe/10 text-status-safe' :
                    item.riskLevel === RiskLevel.SUSPICIOUS ? 'bg-status-caution/10 text-status-caution' : 'bg-status-unsafe/10 text-status-unsafe'
                  }`}>
                    {item.type === 'link' ? <Link2 size={24} strokeWidth={1.5} /> : 
                     item.type === 'email' ? <Mail size={24} strokeWidth={1.5} /> : <MessageSquare size={24} strokeWidth={1.5} />}
                  </div>
                  
                  <div className="space-y-2 overflow-hidden flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                         item.riskLevel === RiskLevel.SAFE ? 'bg-status-safe/10 text-status-safe' :
                         item.riskLevel === RiskLevel.SUSPICIOUS ? 'bg-status-caution/10 text-status-caution' : 'bg-status-unsafe/10 text-status-unsafe'
                      }`}>
                        {item.riskLevel === 'DANGEROUS' ? 'UNSAFE' : item.riskLevel}
                      </span>
                      <span className="text-xs text-text-muted font-mono">
                        {new Date(item.timestamp).toLocaleString()}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-light text-white group-hover:text-accent-glow transition-colors">{item.summary}</h4>
                    <p className="text-sm text-text-muted truncate max-w-xl font-mono opacity-50">
                      {item.originalContent}
                    </p>
                  </div>
                </div>

                <div className="md:text-right shrink-0 max-w-xs hidden md:block">
                  <p className="text-sm text-text-main italic">"{item.educationalTip}"</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};