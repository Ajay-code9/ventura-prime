import React from 'react';
import { Check, X } from 'lucide-react';
import { ACCOUNT_TYPES_GLOBAL } from '../constants';
import Button from '../components/UI/Button';
import { Link } from 'react-router-dom';
import { useRegion } from '../context/RegionContext';

const Accounts = () => {
  const { region } = useRegion();
  const accounts = ACCOUNT_TYPES_GLOBAL;

  const accountFeatures = [
    { label: "Trading Platform", standard: "MT4 / MT5", ecn: "MT4 / MT5", pro: "MT4 / MT5 / FIX API" },
    { label: "Execution Model", standard: "STP (Straight Through Processing)", ecn: "True ECN / DMA", pro: "True ECN" },
    { label: "Minimum Contract Size", standard: "0.01 Lots (Micro)", ecn: "0.01 Lots (Micro)", pro: "0.1 Lots" },
    { label: "Margin Call / Stop Out Level", standard: "100% / 50%", ecn: "100% / 50%", pro: "100% / 50%" },
    { label: "Dedicated Account Manager", standard: false, ecn: true, pro: true },
    { label: "VPS Hosting Service", standard: false, ecn: false, pro: true },
    { label: "Technical Analysis Reports", standard: true, ecn: true, pro: true },
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-brand-900 mb-4">Account Specifications</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Our trading accounts are engineered to meet the rigorous demands of modern traders, offering flexible leverage and transparent pricing.
          </p>
        </div>

        {/* Mobile Cards (Visible only on small screens) */}
        <div className="grid grid-cols-1 md:hidden gap-8 mb-12">
            {accounts.map((acc, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-6 shadow-sm relative overflow-hidden">
                    <h3 className="text-2xl font-bold text-brand-900 mb-2">{acc.type}</h3>
                    <p className="text-gray-600 mb-4">{acc.desc}</p>
                    <div className="space-y-3 text-sm border-t border-gray-100 pt-4 mb-6">
                        <div className="flex justify-between"><span>Typical Spread</span><span className="font-semibold">{acc.spread}</span></div>
                        <div className="flex justify-between"><span>Commission</span><span className="font-semibold">{acc.commission}</span></div>
                        <div className="flex justify-between"><span>Initial Deposit</span><span className="font-semibold text-brand-gold">{acc.minDeposit}</span></div>
                    </div>
                    <Link to="/register"><Button fullWidth>Select {acc.type}</Button></Link>
                </div>
            ))}
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden md:block overflow-hidden border border-gray-200 rounded-xl shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-6 border-b border-gray-200 w-1/4"></th>
                {accounts.map((acc, i) => (
                  <th key={i} className="p-6 border-b border-gray-200 text-center w-1/4">
                    <div className="text-xl font-bold text-brand-900 mb-1">{acc.type}</div>
                    <div className="text-sm font-normal text-gray-500 mb-6 h-10">{acc.desc}</div>
                    <Link to="/register"><Button size="sm" variant={i===1 ? 'primary' : 'outline'}>Open Account</Button></Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {/* Primary Stats */}
              <tr>
                <td className="p-6 font-semibold text-gray-700">Initial Deposit</td>
                {accounts.map((acc, i) => <td key={i} className="p-6 text-center text-brand-900 font-bold text-lg">{acc.minDeposit}</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-700">Typical Spread</td>
                {accounts.map((acc, i) => <td key={i} className="p-6 text-center text-brand-900 font-medium">{acc.spread}</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-700">Commission Structure</td>
                {accounts.map((acc, i) => <td key={i} className="p-6 text-center text-brand-900 font-medium">{acc.commission}</td>)}
              </tr>
              <tr>
                <td className="p-6 font-semibold text-gray-700">Maximum Leverage</td>
                {accounts.map((acc, i) => <td key={i} className="p-6 text-center text-brand-900 font-medium">{acc.leverage}</td>)}
              </tr>

              {/* Detailed Features */}
              {accountFeatures.map((feat, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="p-6 text-gray-600">{feat.label}</td>
                  <td className="p-6 text-center text-gray-800">
                     {typeof feat.standard === 'boolean' 
                        ? (feat.standard ? <Check size={20} className="inline text-green-500"/> : <X size={20} className="inline text-gray-300"/>) 
                        : feat.standard}
                  </td>
                  <td className="p-6 text-center text-gray-800 bg-brand-50/30">
                     {typeof feat.ecn === 'boolean' 
                        ? (feat.ecn ? <Check size={20} className="inline text-green-500"/> : <X size={20} className="inline text-gray-300"/>) 
                        : feat.ecn}
                  </td>
                  <td className="p-6 text-center text-gray-800">
                     {typeof feat.pro === 'boolean' 
                        ? (feat.pro ? <Check size={20} className="inline text-green-500"/> : <X size={20} className="inline text-gray-300"/>) 
                        : feat.pro}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Additional Info */}
        <div className="mt-16 bg-brand-900 text-white rounded-xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-serif font-bold mb-4">Institutional Liquidity Solutions</h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                We provide bespoke API connectivity and white-label solutions for Hedge Funds, Family Offices, and Asset Managers. Contact our institutional desk for a consultation.
            </p>
            <Link to="/contact">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-900">Contact Institutional Desk</Button>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Accounts;