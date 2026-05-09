import React from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  TrendingUp,
  PieChart,
  Settings,
  Wallet,
  Zap,
  X,
  ChevronLeft,
  Menu,
} from "lucide-react";

const Sidebar = ({ onClose, isCollapsed, onToggleCollapse }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: TrendingUp, label: "Markets", active: false },
    { icon: PieChart, label: "Portfolio", active: false },
    { icon: Wallet, label: "Assets", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <aside className={`border-r border-white/[0.05] bg-background lg:bg-white/[0.01] backdrop-blur-xl flex flex-col h-full shadow-2xl lg:shadow-none transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-[280px] lg:w-64'}`}>
      <div className="p-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 bg-gradient-to-tr from-accent-primary to-accent-secondary rounded-xl flex items-center justify-center shadow-lg shadow-accent-primary/20">
            <Zap className="text-white fill-white" size={24} />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              CryptoNext
            </span>
          )}
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white"
        >
          <X size={20} />
        </button>
        
        {/* Desktop Collapse Toggle */}
        <button 
          onClick={onToggleCollapse}
          className="hidden lg:flex p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all absolute -right-3 top-20 z-50 shadow-xl"
        >
          {isCollapsed ? <Menu size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      <nav className={`flex-1 px-4 space-y-2 mt-8 ${isCollapsed ? 'flex flex-col items-center' : ''}`}>
        {menuItems.map((item, idx) => (
          <motion.button
            key={idx}
            whileHover={{ x: isCollapsed ? 0 : 4, scale: isCollapsed ? 1.1 : 1 }}
            onClick={() => {
              if (window.innerWidth < 1024) onClose();
            }}
            className={`flex items-center gap-4 rounded-xl transition-all duration-200 group relative ${
              isCollapsed ? 'p-3 justify-center' : 'w-full p-3.5'
            } ${
              item.active
                ? "bg-accent-primary text-white shadow-lg shadow-accent-primary/20"
                : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            <item.icon
              size={22}
              className={
                item.active
                  ? "text-white"
                  : "group-hover:text-accent-primary transition-colors"
              }
            />
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
            
            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-white/10 shadow-2xl">
                {item.label}
              </div>
            )}
          </motion.button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        {isCollapsed ? (
          <div className="w-10 h-10 mx-auto bg-white/5 rounded-xl flex items-center justify-center text-accent-primary cursor-pointer border border-white/10">
            <Zap size={20} />
          </div>
        ) : (
          <div className="glass-card p-4 rounded-xl overflow-hidden relative group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <p className="text-xs font-semibold text-accent-primary uppercase tracking-wider mb-1">
                Upgrade Plan
              </p>
              <p className="text-sm text-slate-300 mb-3">
                Get real-time alerts and advanced charts.
              </p>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-colors text-white">
                Pro Access
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
