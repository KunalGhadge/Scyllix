import React from 'react';
import { UserSettings } from '../types';
import { Shield, Trash2, Bell } from 'lucide-react';

interface SettingsProps {
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  onClearHistory: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, updateSettings, onClearHistory }) => {
  return (
    <div className="p-6 md:p-12 max-w-4xl mx-auto">
      <h1 className="text-3xl font-light text-white mb-2">Preferences</h1>
      <p className="text-text-muted font-light mb-12">Customize how Scyllix works for you.</p>

      <div className="space-y-8">
        
        {/* Sensitivity */}
        <section className="bg-bg-card rounded-3xl border border-white/5 p-8">
          <div className="flex items-start gap-4 mb-6">
            <Shield className="text-accent-cyan mt-1" size={24} strokeWidth={1.5} />
            <div>
              <h2 className="text-xl font-light text-white">Caution Level</h2>
              <p className="text-text-muted font-light text-sm mt-1">How strict should we be?</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <button 
                onClick={() => updateSettings({ sensitivity: 'standard' })}
                className={`p-4 rounded-xl border text-left transition-all ${settings.sensitivity === 'standard' ? 'border-accent-cyan bg-accent-cyan/10' : 'border-white/10 bg-bg-main hover:border-white/20'}`}
             >
                <div className={`font-medium mb-1 ${settings.sensitivity === 'standard' ? 'text-accent-cyan' : 'text-white'}`}>Standard</div>
                <div className="text-xs text-text-muted">Balanced. Good for most people.</div>
             </button>

             <button 
                onClick={() => updateSettings({ sensitivity: 'high' })}
                className={`p-4 rounded-xl border text-left transition-all ${settings.sensitivity === 'high' ? 'border-accent-cyan bg-accent-cyan/10' : 'border-white/10 bg-bg-main hover:border-white/20'}`}
             >
                <div className={`font-medium mb-1 ${settings.sensitivity === 'high' ? 'text-accent-cyan' : 'text-white'}`}>Extra Careful</div>
                <div className="text-xs text-text-muted">Flags anything remotely suspicious.</div>
             </button>
          </div>
        </section>

        {/* Notifications (Mock) */}
        <section className="bg-bg-card rounded-3xl border border-white/5 p-8 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <Bell className="text-text-muted" size={24} strokeWidth={1.5} />
              <div>
                <h2 className="text-lg font-light text-white">Alerts</h2>
                <p className="text-text-muted font-light text-sm">Notify me about new patterns.</p>
              </div>
           </div>
           
           <button 
              onClick={() => updateSettings({ notifications: !settings.notifications })}
              className={`w-14 h-8 rounded-full transition-colors relative ${settings.notifications ? 'bg-accent-cyan' : 'bg-bg-main border border-white/10'}`}
            >
              <div className={`w-6 h-6 bg-white rounded-full absolute top-1 shadow-md transition-transform ${settings.notifications ? 'left-7' : 'left-1'}`} />
            </button>
        </section>

        {/* Data */}
        <section className="bg-bg-card rounded-3xl border border-white/5 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div className="flex items-center gap-4">
              <Trash2 className="text-status-unsafe" size={24} strokeWidth={1.5} />
              <div>
                <h2 className="text-lg font-light text-white">Reset Data</h2>
                <p className="text-text-muted font-light text-sm">Delete all your local history.</p>
              </div>
           </div>
           
           <button 
              onClick={() => {
                if (window.confirm("Are you sure? This will delete all your scan history.")) {
                  onClearHistory();
                }
              }}
              className="px-6 py-3 border border-white/10 hover:bg-status-unsafe hover:border-status-unsafe hover:text-white text-text-muted rounded-xl transition-all font-light text-sm"
            >
              Clear History
            </button>
        </section>

        <div className="text-center pt-8">
            <p className="text-[10px] text-text-muted/30 uppercase tracking-widest">Scyllix v1.0 • Privacy First</p>
        </div>
      </div>
    </div>
  );
};