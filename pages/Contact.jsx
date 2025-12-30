import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Button from '../components/UI/Button';

const Contact = () => {
  return (
    <div className="bg-white">
      <div className="bg-brand-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Client Support</h1>
          <p className="text-lg text-gray-300">Our multilingual support team is available 24/5 to assist with your trading inquiries.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
             <h2 className="text-2xl font-bold text-brand-900 mb-6">Submit an Inquiry</h2>
             <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-sm font-medium text-gray-700">First Name</label>
                     <input type="text" className="w-full h-10 px-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-medium text-gray-700">Last Name</label>
                     <input type="text" className="w-full h-10 px-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-700">Email Address</label>
                   <input type="email" className="w-full h-10 px-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none" />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-700">Department</label>
                   <select className="w-full h-10 px-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none bg-white">
                     <option>General Support</option>
                     <option>Technical Desk</option>
                     <option>Accounts & Funding</option>
                     <option>Institutional Sales</option>
                     <option>Compliance</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-700">Message</label>
                   <textarea rows={4} className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none"></textarea>
                </div>
                <Button fullWidth>Submit Ticket</Button>
             </form>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-bold text-brand-900 mb-6">Contact Information</h2>
            <div className="space-y-8">
               <div className="flex items-start gap-4">
                  <div className="bg-brand-50 p-3 rounded-lg text-brand-900"><Phone size={24} /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Telephone</h3>
                    <p className="text-gray-600 mb-1">+44 20 1234 5678 (Global HQ)</p>
                    <p className="text-gray-600">+61 2 8000 9000 (APAC Office)</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-brand-50 p-3 rounded-lg text-brand-900"><Mail size={24} /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email Correspondence</h3>
                    <p className="text-gray-600 mb-1">support@venturaprime.com</p>
                    <p className="text-gray-600">compliance@venturaprime.com</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-brand-50 p-3 rounded-lg text-brand-900"><MapPin size={24} /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Registered Office</h3>
                    <p className="text-gray-600">
                      Level 24, One Canada Square,<br/>
                      Canary Wharf, London,<br/>
                      E14 5AB, United Kingdom
                    </p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-brand-50 p-3 rounded-lg text-brand-900"><Clock size={24} /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Operating Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 24 Hours</p>
                    <p className="text-gray-600">Saturday - Sunday: System Maintenance</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;