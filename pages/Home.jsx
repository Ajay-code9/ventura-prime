import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import Button from '../components/UI/Button';
import { FEATURES, INSTRUMENTS_PREVIEW, ACCOUNT_TYPES_GLOBAL } from '../constants';
import { useRegion } from '../context/RegionContext';

const Home = () => {
  const { region } = useRegion();
  const accounts = ACCOUNT_TYPES_GLOBAL;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1611974765270-ca1258634369?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-start justify-center min-h-[600px]">
          <span className="text-brand-gold font-bold tracking-widest uppercase mb-4 animate-fade-in-up flex items-center gap-2">
             Institutional Standards for Retail Traders
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
            Execution. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-goldLight">
               Redefined.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8 leading-relaxed">
            Trade with a regulated broker offering ECN pricing, low latency execution, and no dealing desk intervention. Optimized for automated and manual trading strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/register">
              <Button size="lg" className="shadow-lg shadow-brand-gold/20">
                 Open Live Account
              </Button>
            </Link>
            <Link to="/platforms">
              <Button variant="outline" size="lg" className="border-gray-500 text-white hover:bg-white hover:text-brand-900 hover:border-white">
                View Platforms
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Ticker Tape Simulation */}
        <div className="absolute bottom-0 w-full bg-brand-800/80 backdrop-blur-sm border-t border-brand-700 overflow-hidden py-3">
          <div className="flex whitespace-nowrap animate-marquee gap-12 text-sm font-mono text-gray-300">
             {INSTRUMENTS_PREVIEW.map((inst, i) => (
               <span key={i} className="flex items-center gap-2">
                 <span className="font-bold text-white">{inst.symbol}</span>
                 <span className={i % 2 === 0 ? "text-green-400" : "text-red-400"}>
                   {i % 2 === 0 ? "▲" : "▼"} {(Math.random() * 100 + 1000).toFixed(2)}
                 </span>
               </span>
             ))}
             {INSTRUMENTS_PREVIEW.map((inst, i) => (
               <span key={`dup-${i}`} className="flex items-center gap-2">
                 <span className="font-bold text-white">{inst.symbol}</span>
                 <span className={i % 2 === 0 ? "text-green-400" : "text-red-400"}>
                   {i % 2 === 0 ? "▲" : "▼"} {(Math.random() * 100 + 1000).toFixed(2)}
                 </span>
               </span>
             ))}
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-serif font-bold text-brand-900 mb-4">The Ventura Prime Advantage</h2>
             <p className="text-gray-600 max-w-2xl mx-auto">Our trading infrastructure is built to support the needs of professional traders, offering reliability, transparency, and superior execution speeds.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {FEATURES.map((feature, idx) => (
               <div key={idx} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                 <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-900 mb-6">
                   <feature.icon size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-brand-900 mb-3">{feature.title}</h3>
                 <p className="text-gray-600 leading-relaxed">{feature.text}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Account Types Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-900 mb-4">Trading Account Types</h2>
              <p className="text-gray-600 max-w-xl">
                 Select an account configuration that aligns with your trading strategy. We offer flexible leverage and competitive pricing models.
              </p>
            </div>
            <Link to="/accounts" className="hidden md:flex items-center text-brand-gold font-bold hover:text-brand-900 transition-colors mt-4 md:mt-0">
              View Account Specifications <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {accounts.map((account, idx) => (
              <div key={idx} className={`relative p-8 rounded-xl border ${idx === 1 ? 'border-brand-gold ring-1 ring-brand-gold bg-brand-900 text-white' : 'border-gray-200 bg-white text-brand-900'}`}>
                {idx === 1 && <div className="absolute top-0 right-0 bg-brand-gold text-brand-900 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">MOST POPULAR</div>}
                
                {/* Bonus Badge for India */}
                {region === 'INDIA' && (
                    <div className="mb-4 inline-block bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded uppercase">
                        {account.bonus}
                    </div>
                )}
                
                <h3 className="text-2xl font-serif font-bold mb-2">{account.type}</h3>
                <p className={`mb-6 text-sm ${idx === 1 ? 'text-gray-300' : 'text-gray-500'}`}>{account.desc}</p>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between border-b border-gray-100/10 pb-2">
                    <span className="text-sm opacity-80">Min Deposit</span>
                    <span className="font-bold text-brand-gold">{account.minDeposit}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100/10 pb-2">
                    <span className="text-sm opacity-80">Typical Spread</span>
                    <span className="font-bold">{account.spread}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100/10 pb-2">
                    <span className="text-sm opacity-80">Commission</span>
                    <span className="font-bold">{account.commission}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100/10 pb-2">
                    <span className="text-sm opacity-80">Max Leverage</span>
                    <span className="font-bold">{account.leverage}</span>
                  </div>
                </div>
                
                <Link to="/register">
                  <Button fullWidth variant={idx === 1 ? 'primary' : 'outline'} className={idx === 1 ? '' : 'hover:bg-brand-50'}>
                    Select {account.type}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/accounts" className="inline-flex items-center text-brand-gold font-bold">
              View Account Specifications <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Advanced Trading Infrastructure</h2>
              <p className="text-gray-400 mb-8 text-lg">
                Access international financial markets via the industry-standard MetaTrader 5 suite. Enjoy robust charting, algorithmic trading capabilities, and cross-device synchronization.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Comprehensive technical indicators & graphical objects",
                  "Support for Expert Advisors (EAs) & Algorithmic Trading",
                  "Secure 256-bit encrypted data transmission",
                  "Integrated economic calendar & real-time news feed"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-brand-gold shrink-0 mt-1" size={20} />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/platforms">
                <Button size="lg">Discover Platforms</Button>
              </Link>
            </div>
            <div className="relative">
              {/* Abstract Laptop/Phone Representation */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                 <div className="bg-black rounded-lg overflow-hidden h-64 md:h-80 flex items-center justify-center relative">
                    <img src="https://images.unsplash.com/photo-1642543492481-44e81e3914a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Trading Platform" className="opacity-80 object-cover w-full h-full" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="bg-black/50 px-4 py-2 rounded text-sm text-gray-300 backdrop-blur-md">Professional Charting Suite</span>
                    </div>
                 </div>
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand-800 p-6 rounded-lg shadow-xl hidden md:block border border-gray-700">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-gold/20 p-3 rounded-full text-brand-gold">
                    <Zap size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Execution Speed</div>
                    <div className="text-xl font-bold">&lt; 30ms Avg</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-gold">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-900 mb-6">Ready to Enter the Markets?</h2>
          <p className="text-brand-900/80 text-lg mb-10 max-w-2xl mx-auto">
             Join a global community of traders who rely on Ventura Prime for competitive pricing, reliability, and professional support.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button size="lg" variant="secondary">Create Live Account</Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="border-brand-900 hover:bg-brand-900 hover:text-white">Open Demo Account</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;