// src/components/CurrencyDropdown.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCoin } from "../features/crypto/cryptoSlice.js";
import { ChevronDown } from "lucide-react";

const CurrencyDropdown = () => {
  const dispatch = useDispatch();
  const selectedCoin = useSelector((state) => state.crypto.selectedCoin);

  // Highlighting the 3-4 types the user mentioned (plus a few more for variety)
  const options = [
    { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
    { id: "ethereum", name: "Ethereum", symbol: "ETH" },
    { id: "binancecoin", name: "BNB", symbol: "BNB" },
    { id: "solana", name: "Solana", symbol: "SOL" },
    { id: "dogecoin", name: "Dogecoin", symbol: "DOGE" },
  ];

  return (
    <div className="relative inline-block">
      <select
        value={selectedCoin}
        onChange={(e) => dispatch(setSelectedCoin(e.target.value))}
        className="appearance-none bg-white/5 border border-white/10 text-white text-sm font-bold rounded-xl px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-accent-primary/50 cursor-pointer hover:bg-white/10 transition-all"
      >
        {options.map((coin) => (
          <option
            key={coin.id}
            value={coin.id}
            className="bg-[#0a0b1e] text-white"
          >
            {coin.name} ({coin.symbol})
          </option>
        ))}
      </select>
      <ChevronDown
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        size={16}
      />
    </div>
  );
};

export default CurrencyDropdown;
