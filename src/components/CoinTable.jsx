import React from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCoin } from '../features/crypto/cryptoSlice';
import { TrendingUp, TrendingDown } from 'lucide-react';

const CoinTable = () => {
  const dispatch = useDispatch();
  const { coins, selectedCoin } = useSelector((state) => state.crypto);

  return (
    <div className="glass-card overflow-hidden !p-0">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <h3 className="font-bold text-lg text-white">Market Overview</h3>
        <button className="text-xs font-semibold text-accent-primary hover:underline">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-semibold">Coin</th>
              <th className="px-6 py-4 font-semibold text-right">Price</th>
              <th className="px-6 py-4 font-semibold text-right">24h Change</th>
              <th className="px-6 py-4 font-semibold text-right hidden md:table-cell">Market Cap</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {coins.slice(0, 10).map((coin) => (
              <motion.tr
                key={coin.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', x: 4 }}
                onClick={() => dispatch(setSelectedCoin(coin.id))}
                className={`cursor-pointer transition-all duration-200 border-l-2 ${
                  selectedCoin === coin.id 
                    ? 'bg-accent-primary/10 border-accent-primary' 
                    : 'border-transparent hover:border-white/10'
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full shadow-lg shadow-black/20" />
                    <div>
                      <div className="font-bold text-white text-sm flex items-center gap-2">
                        {coin.name}
                        {selectedCoin === coin.id && (
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
                        )}
                      </div>
                      <div className="text-slate-500 text-xs uppercase font-medium">{coin.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="font-bold text-white text-sm">
                    ${coin.current_price.toLocaleString()}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className={`flex items-center justify-end gap-1 text-sm font-bold ${
                    coin.price_change_percentage_24h > 0 ? 'text-accent-success' : 'text-accent-danger'
                  }`}>
                    {coin.price_change_percentage_24h > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </div>
                </td>
                <td className="px-6 py-4 text-right hidden md:table-cell">
                  <div className="text-slate-400 text-sm font-medium">
                    ${(coin.market_cap / 1e9).toFixed(2)}B
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CoinTable;
