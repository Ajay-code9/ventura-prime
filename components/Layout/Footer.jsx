import React from 'react';
import { Link } from 'react-router-dom';
import { RISK_DISCLOSURE_LONG, APP_NAME } from '../../constants';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-900 text-gray-300 text-sm">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Company Info */}
        <div>
          <h3 className="text-white font-serif text-lg font-bold mb-4">{APP_NAME}</h3>
          <p className="mb-4 text-gray-400">
            A leading international Forex and CFD broker, providing premium trading conditions, advanced technology, and superior client support to retail and institutional clients globally.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-brand-gold"><Facebook size={20} /></a>
            <a href="#" className="hover:text-brand-gold"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-gold"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-brand-gold"><Instagram size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Trading Services</h4>
          <ul className="space-y-2">
            <li><Link to="/accounts" className="hover:text-brand-gold transition-colors">Account Specifications</Link></li>
            <li><Link to="/instruments" className="hover:text-brand-gold transition-colors">Market Instruments</Link></li>
            <li><Link to="/platforms" className="hover:text-brand-gold transition-colors">Trading Platforms</Link></li>
            <li><Link to="/funding" className="hover:text-brand-gold transition-colors">Deposit & Withdrawal</Link></li>
          </ul>
        </div>

        {/* Legal & Support */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Legal & Operations</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-brand-gold transition-colors">Corporate Profile</Link></li>
            <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Client Support</Link></li>
            <li><Link to="/legal" className="hover:text-brand-gold transition-colors">Legal Documents</Link></li>
            <li><Link to="/privacy" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
            <li><Link to="/education" className="hover:text-brand-gold transition-colors">Trading Academy</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" />
              <span>Level 24, One Canada Square, Canary Wharf, London, E14 5AB</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-gold shrink-0" />
              <span>+44 20 1234 5678</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-gold shrink-0" />
              <span>support@venturaprime.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Risk Warning Section */}
      <div className="bg-brand-950 border-t border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           <p className="text-xs text-gray-500 leading-relaxed text-justify">
             {RISK_DISCLOSURE_LONG}
           </p>
           <div className="mt-6 pt-6 border-t border-brand-800 text-center text-xs text-gray-600">
             &copy; {new Date().getFullYear()} {APP_NAME} (Global) Ltd. All rights reserved.
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;