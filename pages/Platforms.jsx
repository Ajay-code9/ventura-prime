import React from 'react';
import { Monitor, Smartphone, Globe } from 'lucide-react';
import Button from '../components/UI/Button';

const Platforms = () => {
  return (
    <div className="bg-white">
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl font-serif font-bold text-brand-900 mb-4">Technological Infrastructure</h1>
           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Deploy your strategies on the world's most advanced trading ecosystem. Experience low-latency connectivity via Desktop, Web, and Mobile interfaces.
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
         {/* MT5 Section */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1611974765270-ca1258634369?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="MetaTrader 5 Interface" className="rounded-xl shadow-lg" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-serif font-bold text-brand-900 mb-6">MetaTrader 5 (MT5) Terminal</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                The multi-asset platform of choice for modern traders. MT5 offers superior processing speeds, advanced back-testing capabilities for EAs, and a depth of market (DOM) view for transparent pricing.
              </p>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex items-center gap-2"><Monitor size={18} className="text-brand-gold"/> 21 Timeframes for granular analysis</li>
                <li className="flex items-center gap-2"><Monitor size={18} className="text-brand-gold"/> 6 Pending Order Types including Buy/Sell Stop Limit</li>
                <li className="flex items-center gap-2"><Monitor size={18} className="text-brand-gold"/> Integrated Fundamental Economic Calendar</li>
                <li className="flex items-center gap-2"><Monitor size={18} className="text-brand-gold"/> Level II Market Depth & Time and Sales</li>
              </ul>
              <Button>Download MT5 Desktop</Button>
            </div>
         </div>

         {/* WebTrader Section */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-900 mb-6">Cloud WebTrader</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Access the markets directly through your web browser without the need for software installation. Our WebTrader is optimized for all major operating systems (Windows, MacOS, Linux).
              </p>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex items-center gap-2"><Globe size={18} className="text-brand-gold"/> Instant Access via Chrome, Firefox, Safari</li>
                <li className="flex items-center gap-2"><Globe size={18} className="text-brand-gold"/> Secured via SSL Encryption Protocols</li>
                <li className="flex items-center gap-2"><Globe size={18} className="text-brand-gold"/> One-Click Trading Functionality</li>
                <li className="flex items-center gap-2"><Globe size={18} className="text-brand-gold"/> Real-time Price Quotes & Charting</li>
              </ul>
              <Button variant="outline">Launch Web Terminal</Button>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="WebTrader Interface" className="rounded-xl shadow-lg" />
            </div>
         </div>
      </div>
    </div>
  );
};

export default Platforms;