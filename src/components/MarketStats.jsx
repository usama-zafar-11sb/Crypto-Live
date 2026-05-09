import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Activity, BarChart3, Globe } from "lucide-react";
import { useSelector } from "react-redux";

const MarketStats = () => {
  const { coins } = useSelector((state) => state.crypto);

  const totalMarketCap = coins.reduce((acc, coin) => acc + coin.market_cap, 0);
  const totalVolume = coins.reduce((acc, coin) => acc + coin.total_volume, 0);
  const avgChange =
    coins.reduce((acc, coin) => acc + coin.price_change_percentage_24h, 0) /
    (coins.length || 1);

  const stats = [
    {
      label: "Market Cap",
      value: `$${(totalMarketCap / 1e12).toFixed(2)}T`,
      change: "+2.4%",
      icon: Globe,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      label: "24h Volume",
      value: `$${(totalVolume / 1e9).toFixed(2)}B`,
      change: "-5.1%",
      icon: Activity,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      label: "Dominance",
      value: "52.4%",
      change: "+0.8%",
      icon: BarChart3,
      color: "text-orange-400",
      bg: "bg-orange-400/10",
    },
    {
      label: "Market Avg",
      value: `${avgChange.toFixed(2)}%`,
      change: avgChange > 0 ? "Bullish" : "Bearish",
      icon: TrendingUp,
      color: avgChange > 0 ? "text-green-400" : "text-red-400",
      bg: avgChange > 0 ? "bg-green-400/10" : "bg-red-400/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          className="glass-card flex items-center gap-4 hover:translate-y-[-4px]"
        >
          <div className={`p-3 rounded-xl ${stat.bg}`}>
            <stat.icon className={stat.color} size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
              {stat.label}
            </p>
            <div className="flex items-baseline gap-2">
              <h4 className="text-xl font-bold text-white">{stat.value}</h4>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  stat.change.startsWith("+") || stat.change === "Bullish"
                    ? "bg-green-400/10 text-green-400"
                    : "bg-red-400/10 text-red-400"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default MarketStats;
