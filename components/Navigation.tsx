import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldCheck, LayoutGrid, Clock, BookOpen, Settings2 } from 'lucide-react';

export const Navigation: React.FC = () => {
  const navItems = [
    { to: "/", icon: <LayoutGrid size={20} />, label: "Overview" },
    { to: "/scan", icon: <ShieldCheck size={20} />, label: "Check Link" },
    { to: "/history", icon: <Clock size={20} />, label: "History" },
    { to: "/learn", icon: <BookOpen size={20} />, label: "Library" },
    { to: "/settings", icon: <Settings2 size={20} />, label: "Settings" },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-bg-main text-text-main h-screen fixed left-0 top-0 border-r border-bg-card">
      <div className="p-8 flex items-center space-x-3">
        <div className="text-accent-glow">
          <ShieldCheck size={32} strokeWidth={1.5} />
        </div>
        <span className="text-2xl font-light tracking-wide text-white">Scyllix</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-bg-card text-accent-glow shadow-[0_0_15px_rgba(102,252,241,0.1)]"
                  : "text-text-muted hover:text-white hover:bg-bg-card/50"
              }`
            }
          >
            {item.icon}
            <span className="font-light tracking-wide">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-bg-card/50 rounded-xl p-4 border border-bg-card">
          <p className="text-xs text-text-muted uppercase tracking-widest mb-2">Status</p>
          <div className="flex items-center space-x-2 text-accent-cyan">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-accent-glow opacity-50"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-glow"></span>
            </span>
            <span className="text-sm font-medium">Monitoring</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export const MobileNav: React.FC = () => {
  const navItems = [
    { to: "/", icon: <LayoutGrid size={22} />, label: "Home" },
    { to: "/scan", icon: <ShieldCheck size={22} />, label: "Check" },
    { to: "/history", icon: <Clock size={22} />, label: "History" },
    { to: "/learn", icon: <BookOpen size={22} />, label: "Library" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-bg-main/80 backdrop-blur-xl text-text-muted border-t border-white/5 z-50 pb-safe">
      <div className="flex justify-around items-center p-3 pb-5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                isActive ? "text-accent-glow bg-accent-glow/10 scale-105" : "text-text-muted hover:text-white"
              }`
            }
          >
            {item.icon}
            <span className="text-[10px] mt-1 font-medium tracking-wide">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};