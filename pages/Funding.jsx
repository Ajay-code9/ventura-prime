import React from 'react';
import { AlertCircle } from 'lucide-react';
import { FUNDING_METHODS_GLOBAL } from '../constants';
import { useRegion } from '../context/RegionContext';

const Funding = () => {
  const { region } = useRegion();
  const methods = FUNDING_METHODS_GLOBAL;

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-brand-900 mb-6">Deposit & Withdrawal Operations</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Manage your funds with confidence. We offer a diverse range of secure payment methods, ensuring efficient capital flow for your trading activities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
           {methods.map((method, i) => (
             <div key={i} className="flex items-start p-6 border border-gray-200 rounded-lg shadow-sm hover:border-brand-gold transition-colors">
                <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-900 shrink-0 mr-6">
                  <method.icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-brand-900 mb-2">{method.name}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block text-gray-500 text-xs uppercase tracking-wider">Processing Time</span>
                      <span className="font-medium text-gray-800">{method.processTime}</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 text-xs uppercase tracking-wider">Transaction Fee</span>
                      <span className="font-medium text-green-600">{method.fees}</span>
                    </div>
                    <div className="col-span-2">
                       <span className="block text-gray-500 text-xs uppercase tracking-wider">Accepted Currencies</span>
                       <span className="font-medium text-gray-800">{method.currencies}</span>
                    </div>
                  </div>
                </div>
             </div>
           ))}
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
           <div className="flex items-start gap-3">
             <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
             <div>
               <h4 className="font-bold text-blue-900 mb-2">Important Compliance Notice</h4>
               <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                 <li><strong>Third-Party Payments:</strong> In strict adherence to Anti-Money Laundering (AML) regulations, we do not accept deposits from or process withdrawals to third-party accounts. The name on the funding source must match the name on the trading account.</li>
                 <li><strong>Return of Funds:</strong> Withdrawals are generally processed back to the original source of funds up to the deposited amount. Profits may be withdrawn via Bank Wire.</li>
                 <li><strong>International Wires:</strong> Intermediary banks may charge fees which are outside of our control. Please verify with your banking institution.</li>
               </ul>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Funding;