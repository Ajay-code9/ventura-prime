import React from 'react';
import { INSTRUMENTS_PREVIEW } from '../constants';
import { TrendingUp, Globe, Coins, Bitcoin, DollarSign } from 'lucide-react';

const Instruments = () => {
  const categories = [
    { name: "Forex Pairs", icon: DollarSign, desc: "Trade 60+ Major, Minor, and Exotic currency pairs with ultra-tight spreads." },
    { name: "Global Indices", icon: TrendingUp, desc: "Speculate on the performance of major global economies like the US500, UK100, and GER40." },
    { name: "Spot Commodities", icon: Coins, desc: "Access the Spot Metals and Energy markets, including Gold (XAU), Silver (XAG), and WTI Oil." },
    { name: "Cryptocurrencies", icon: Bitcoin, desc: "Trade CFDs on leading digital assets such as BTC, ETH, and LTC with 24/7 market access." },
    { name: "Equity CFDs", icon: Globe, desc: "Take positions on hundreds of blue-chip stocks from US and EU exchanges." },
  ];

  return (
    <div className="bg-white">
       <div className="bg-brand-900 text-white py-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl font-serif font-bold mb-6">Market Asset Classes</h1>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">
             Diversify your trading portfolio with access to over 300+ financial derivative instruments across 5 major asset classes from a single unified account.
           </p>
         </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
             {categories.map((cat, i) => (
               <div key={i} className="p-6 rounded-lg border border-gray-200 hover:border-brand-gold hover:shadow-lg transition-all group cursor-pointer">
                 <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-brand-900 group-hover:bg-brand-gold group-hover:text-brand-900 transition-colors mb-4">
                    <cat.icon size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-brand-900 mb-2">{cat.name}</h3>
                 <p className="text-gray-600 text-sm">{cat.desc}</p>
               </div>
             ))}
          </div>

          <h2 className="text-2xl font-serif font-bold text-brand-900 mb-8">Popular Instrument Specifications</h2>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 text-sm font-semibold text-gray-600 uppercase tracking-wider">
                   <th className="p-4 border-b">Symbol Code</th>
                   <th className="p-4 border-b">Instrument Name</th>
                   <th className="p-4 border-b">Asset Class</th>
                   <th className="p-4 border-b">Min Spread</th>
                   <th className="p-4 border-b">Max Leverage</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200 text-sm">
                 {INSTRUMENTS_PREVIEW.concat(INSTRUMENTS_PREVIEW).map((inst, i) => (
                   <tr key={i} className="hover:bg-gray-50">
                     <td className="p-4 font-bold text-brand-900">{inst.symbol}</td>
                     <td className="p-4 text-gray-600">{inst.name}</td>
                     <td className="p-4"><span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium text-gray-700">{inst.type}</span></td>
                     <td className="p-4 font-medium">{inst.spread}</td>
                     <td className="p-4 text-gray-600">{inst.leverage}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
          <p className="mt-4 text-xs text-gray-500 italic">* Spreads indicated are floating and may widen during periods of high volatility or low liquidity. Leverage is subject to regulatory restrictions and account equity.</p>
       </div>
    </div>
  );
};

export default Instruments;