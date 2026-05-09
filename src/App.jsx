// src/App.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMarketData,
  fetchCryptoHistory,
} from "./features/crypto/cryptoSlice.js";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import CryptoChart from "./components/CryptoChart.jsx";
import CoinTable from "./components/CoinTable.jsx";
import MarketStats from "./components/MarketStats.jsx";
import CurrencyDropdown from "./components/CurrencyDropdown.jsx";
import { motion } from "framer-motion";
import { Search, Bell, ChevronDown, Circle } from "lucide-react";

const App = () => {
  const dispatch = useDispatch();
  const { selectedCoin, status, coins } = useSelector((state) => state.crypto);

  useEffect(() => {
    dispatch(fetchMarketData());
    const interval = setInterval(() => {
      dispatch(fetchMarketData());
    }, 60000); // Update market every minute
    return () => clearInterval(interval);
  }, [dispatch]);

  useEffect(() => {
    if (selectedCoin) {
      dispatch(fetchCryptoHistory({ coinId: selectedCoin, days: 7 }));
    }
  }, [dispatch, selectedCoin]);

  if (status === "loading" && coins.length === 0) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-background gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-accent-primary/20 border-t-accent-primary rounded-full"
        />
        <p className="text-slate-400 font-medium animate-pulse">
          Analyzing Market Data...
        </p>
      </div>
    );
  }

  const currentCoin = coins.find((c) => c.id === selectedCoin) || coins[0];

  return (
    <DashboardLayout>
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Market Dashboard
            </h1>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent-success/10 border border-accent-success/20">
              <Circle
                size={8}
                className="fill-accent-success text-accent-success animate-pulse"
              />
              <span className="text-[10px] font-bold text-accent-success uppercase tracking-widest">
                Live
              </span>
            </div>
          </div>
          <p className="text-slate-500 text-sm md:text-base">
            Track your favorite digital assets in real-time.
          </p>
        </motion.div>

        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="relative group hidden sm:block">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent-primary transition-colors"
              size={18}
            />
            <input
              type="text"
              placeholder="Search assets..."
              className="bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/50 transition-all w-64"
            />
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Bell size={20} className="text-slate-400" />
          </button>
          <div className="h-10 w-[1px] bg-white/10 mx-2 hidden sm:block" />
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-accent-primary to-accent-secondary flex items-center justify-center text-[10px] font-bold text-white">
              JD
            </div>
            <span className="text-sm font-medium text-slate-300 hidden lg:block">
              John Doe
            </span>
            <ChevronDown size={14} className="text-slate-500" />
          </div>
        </motion.div>
      </header>

      {/* Market Stats Grid */}
      <MarketStats />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div
            className="glass-card !p-4 md:!p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-col gap-6 mb-8">
              {/* Row 1: Coin Info — all in one row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {currentCoin && (
                  <img
                    src={currentCoin.image}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-full shadow-2xl shadow-black/40 border-2 border-white/10 shrink-0"
                    alt=""
                  />
                )}
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                      {currentCoin?.name || "Loading..."}
                    </h2>
                    <span className="text-xs uppercase font-bold px-2 py-1 bg-white/10 border border-white/10 rounded-lg text-slate-400">
                      {currentCoin?.symbol}
                    </span>
                  </div>
                  
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl md:text-3xl font-black text-white tracking-tighter">
                      ${currentCoin?.current_price?.toLocaleString() || "0.00"}
                    </span>
                    <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">USD</span>
                  </div>

                  <span
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl whitespace-nowrap ${
                      currentCoin?.price_change_percentage_24h > 0
                        ? "bg-accent-success/10 text-accent-success border border-accent-success/20"
                        : "bg-accent-danger/10 text-accent-danger border border-accent-danger/20"
                    }`}
                  >
                    {currentCoin?.price_change_percentage_24h > 0 ? "+" : ""}
                    {currentCoin?.price_change_percentage_24h?.toFixed(2) || "0.00"}%
                  </span>
                </div>
              </div>

              {/* Row 2: Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div className="w-full sm:w-auto">
                  <CurrencyDropdown />
                </div>
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 w-full sm:w-auto overflow-x-auto no-scrollbar">
                  {["1H", "24H", "7D", "1M", "1Y"].map((range) => (
                    <button
                      key={range}
                      className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                        range === "7D"
                          ? "bg-accent-primary text-white shadow-lg shadow-accent-primary/20"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-[300px] md:h-[400px] lg:h-[450px] w-full">
              <CryptoChart />
            </div>
          </motion.div>

          {/* Quick Actions / More Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
            <motion.div
              className="glass-card !p-6"
              whileHover={{ scale: 1.01 }}
            >
              <h4 className="text-sm font-bold text-white mb-6 flex items-center justify-between">
                Volume Activity
                <span className="text-[10px] text-slate-500 font-medium">
                  Real-time
                </span>
              </h4>
              <div className="flex items-end gap-2 h-24">
                {[40, 70, 45, 90, 65, 80, 55, 75, 50, 85].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-accent-primary/20 hover:bg-accent-primary rounded-t-lg transition-all cursor-pointer group relative"
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      {h}k vol
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="glass-card !p-6 flex items-center justify-between"
              whileHover={{ scale: 1.01 }}
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">
                  Portfolio Balance
                </h4>
                <p className="text-2xl md:text-3xl font-black text-white">
                  $12,450.00
                </p>
                <div className="flex items-center gap-2 text-xs text-accent-success font-bold mt-2">
                  <span className="flex items-center justify-center w-4 h-4 rounded-full bg-accent-success/20">
                    ↑
                  </span>
                  +12.5% this month
                </div>
              </div>
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-accent-primary/10 border-t-accent-primary animate-spin-slow" />
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-400">
                  85%
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sidebar / Table Section */}
        <div className="space-y-8 lg:sticky lg:top-10">
          <CoinTable />

          <div className="glass-card">
            <h3 className="font-bold text-lg text-white mb-6">
              Recent Activity
            </h3>
            <div className="space-y-5">
              {[
                {
                  title: "BTC Price Alert",
                  desc: "Bitcoin crossed $65,000 threshold",
                  time: "2m ago",
                },
                {
                  title: "New Signal",
                  desc: "Ethereum bullish trend detected",
                  time: "15m ago",
                },
                {
                  title: "Market Update",
                  desc: "Total market cap up 2.4% today",
                  time: "1h ago",
                },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-accent-primary transition-all duration-300 shadow-lg">
                    <Bell
                      size={18}
                      className="text-slate-400 group-hover:text-white"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white group-hover:text-accent-primary transition-colors">
                      {activity.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {activity.desc}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] text-slate-600 font-medium">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default App;
