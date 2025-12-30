import React from 'react';
import { Shield, Users, Target, Globe } from 'lucide-react';
import { APP_NAME } from '../constants';

const About = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-brand-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-900 mb-6">Corporate Profile</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Redefining the standards of online trading through technological innovation, deep liquidity, and an unwavering commitment to transparency.
          </p>
        </div>
      </div>

      {/* Corporate Story */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold text-brand-900 mb-6">Our Vision & Mission</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                Established in 2018 by a consortium of financial market professionals and fintech experts, {APP_NAME} was founded with a strategic mandate: to democratize access to institutional-grade trading conditions for retail investors globally.
              </p>
              <p className="mb-4">
                We identified a critical gap in the market for a broker that could offer true transparency coupled with low-latency execution. By investing significantly in our proprietary technology stack and forming strategic partnerships with tier-1 liquidity providers, we have eliminated the common inefficiencies of retail trading.
              </p>
              <p>
                Today, we facilitate billions in monthly trading volume for clients across 100+ jurisdictions. Our operational philosophy remains rooted in the belief that every trader, regardless of capital size, deserves a fair, secure, and technologically advanced trading environment.
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Corporate Headquarters" 
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-brand-900 text-white p-8 rounded-lg shadow-lg max-w-xs hidden md:block">
              <div className="text-4xl font-bold text-brand-gold mb-2">100+</div>
              <div className="text-sm uppercase tracking-wider">Global Jurisdictions</div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-serif font-bold text-brand-900">Corporate Values</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { icon: Shield, title: "Integrity & Safety", text: "We strictly adhere to regulatory standards, ensuring client funds are segregated and secure." },
               { icon: Users, title: "Client Success", text: "Our business model aligns with your success. We provide the tools and education to help you thrive." },
               { icon: Target, title: "Absolute Transparency", text: "No hidden fees, no dealing desk intervention, and clear, auditable execution policies." },
               { icon: Globe, title: "Technological Edge", text: "Continuous investment in infrastructure to provide stable, low-latency connectivity." }
             ].map((val, idx) => (
               <div key={idx} className="bg-white p-8 rounded-lg shadow-sm text-center">
                 <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-50 text-brand-900 rounded-full mb-6">
                   <val.icon size={28} />
                 </div>
                 <h3 className="text-xl font-bold text-brand-900 mb-3">{val.title}</h3>
                 <p className="text-gray-600">{val.text}</p>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default About;