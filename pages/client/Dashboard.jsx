import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/UI/Button';
import { DollarSign, TrendingUp, AlertCircle, Upload } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
         <h1 className="text-2xl font-bold text-gray-900">Client Portal Overview</h1>
         <div className="flex gap-3 mt-4 md:mt-0">
             <Button variant="outline" size="sm">Deposit Funds</Button>
             <Button size="sm">Create Additional Account</Button>
         </div>
       </div>

       {user?.kycStatus !== 'Verified' && (
           <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="text-orange-500 shrink-0 mt-0.5" />
              <div>
                  <h3 className="font-bold text-orange-900">Compliance Action Required</h3>
                  <p className="text-sm text-orange-800 mb-2">Your trading privileges are currently limited. Please submit your Proof of Identity (POI) and Proof of Residence (POR) to lift restrictions.</p>
                  <Button size="sm" variant="outline" className="border-orange-300 text-orange-800 hover:bg-orange-100">Submit Documents</Button>
              </div>
           </div>
       )}

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Summary Cards */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="text-gray-500 text-sm font-medium mb-1">Total Balance</div>
               <div className="text-3xl font-bold text-gray-900">${user?.balance.toLocaleString()}</div>
               <div className="text-xs text-green-600 mt-2 flex items-center"><TrendingUp size={12} className="mr-1"/> +0.0% PnL</div>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="text-gray-500 text-sm font-medium mb-1">Account Equity</div>
               <div className="text-3xl font-bold text-gray-900">${user?.equity.toLocaleString()}</div>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="text-gray-500 text-sm font-medium mb-1">Available Free Margin</div>
               <div className="text-3xl font-bold text-gray-900">${(user.equity - user.margin).toLocaleString()}</div>
           </div>
       </div>

       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
           <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
               <h3 className="font-bold text-gray-900">Trading Accounts Summary</h3>
               <a href="#" className="text-sm text-brand-gold font-medium hover:underline">View Full Report</a>
           </div>
           <table className="w-full text-left">
               <thead>
                   <tr className="bg-gray-50 text-xs text-gray-500 uppercase">
                       <th className="px-6 py-3 font-medium">Login ID</th>
                       <th className="px-6 py-3 font-medium">Platform / Type</th>
                       <th className="px-6 py-3 font-medium">Leverage</th>
                       <th className="px-6 py-3 font-medium">Balance</th>
                       <th className="px-6 py-3 font-medium">Status</th>
                       <th className="px-6 py-3 font-medium">Actions</th>
                   </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                   <tr>
                       <td className="px-6 py-4 font-mono font-medium text-gray-900">{user?.accountNumber}</td>
                       <td className="px-6 py-4 text-gray-600">MT5 Standard</td>
                       <td className="px-6 py-4 text-gray-600">1:500</td>
                       <td className="px-6 py-4 font-medium text-gray-900">${user?.balance.toLocaleString()}</td>
                       <td className="px-6 py-4">
                           <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user?.accountStatus === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                               {user?.accountStatus}
                           </span>
                       </td>
                       <td className="px-6 py-4">
                           <Button size="sm" variant="ghost">Options</Button>
                       </td>
                   </tr>
                   {/* Dummy rows */}
                   <tr>
                       <td className="px-6 py-4 font-mono font-medium text-gray-900">20019483</td>
                       <td className="px-6 py-4 text-gray-600">MT5 ECN</td>
                       <td className="px-6 py-4 text-gray-600">1:500</td>
                       <td className="px-6 py-4 font-medium text-gray-900">$0.00</td>
                       <td className="px-6 py-4">
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                               Active
                           </span>
                       </td>
                       <td className="px-6 py-4">
                           <Button size="sm" variant="ghost">Options</Button>
                       </td>
                   </tr>
               </tbody>
           </table>
       </div>
    </div>
  );
};

export default Dashboard;