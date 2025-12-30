import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/UI/Button';
import { ShieldCheck, Clock, FileText } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Account Verification & Profile</h1>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">Registered Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Full Legal Name</label>
                    <div className="text-gray-900 font-medium">{user?.firstName} {user?.lastName}</div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                    <div className="text-gray-900 font-medium">{user?.email}</div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Client ID</label>
                    <div className="text-gray-900 font-medium">{user?.id}</div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Phone Number</label>
                    <div className="text-gray-900 font-medium">+44 *******78</div>
                </div>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">KYC Status (Know Your Customer)</h2>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${user?.kycStatus === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {user?.kycStatus === 'Verified' ? <ShieldCheck size={16} className="mr-2" /> : <Clock size={16} className="mr-2" />}
                    {user?.kycStatus}
                </span>
             </div>

             <div className="space-y-6">
                 <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                     <FileText className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                     <h3 className="font-medium text-gray-900">Proof of Identity (POI)</h3>
                     <p className="text-sm text-gray-500 mb-4">Valid International Passport, Driver's License or National ID Card.</p>
                     <Button size="sm" variant="outline">Upload POI</Button>
                 </div>
                 <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                     <FileText className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                     <h3 className="font-medium text-gray-900">Proof of Residence (POR)</h3>
                     <p className="text-sm text-gray-500 mb-4">Utility Bill or Bank Statement (Issued within the last 90 days).</p>
                     <Button size="sm" variant="outline">Upload POR</Button>
                 </div>
             </div>
        </div>
    </div>
  );
};

export default Profile;