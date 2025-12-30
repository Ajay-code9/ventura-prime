import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRegion } from '../../context/RegionContext';
import Button from '../../components/UI/Button';
import { APP_NAME, ACCOUNT_TYPES_GLOBAL, ACCOUNT_TYPES_INDIA } from '../../constants';

const Register = () => {
  const [step, setStep] = useState(1);
  const { register } = useAuth();
  const { region } = useRegion();
  const navigate = useNavigate();
  
  const accountTypes = region === 'INDIA' ? ACCOUNT_TYPES_INDIA : ACCOUNT_TYPES_GLOBAL;
  
  const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      country: 'United Kingdom',
      phone: '',
      accountType: 'Standard'
  });

  const handleChange = (e) => {
      setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleNext = (e) => {
      e.preventDefault();
      setStep(step + 1);
  };

  const handleSubmit = (e) => {
      e.preventDefault();
      register(formData);
      navigate('/client/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
             <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-900 flex items-center justify-center text-brand-gold font-bold font-serif text-2xl rounded-sm">V</div>
            </Link>
        </div>
        <h2 className="text-center text-3xl font-serif font-bold text-brand-900">Live Account Application</h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Step {step} of 2 - {step === 1 ? 'Personal Information' : 'Account Configuration'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={step === 1 ? handleNext : handleSubmit}>
            
            {step === 1 && (
                <>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">First Name</label>
                            <input name="firstName" type="text" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Last Name</label>
                            <input name="lastName" type="text" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input name="email" type="email" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input name="phone" type="tel" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm" />
                    </div>
                    <div>
                         <Button type="submit" fullWidth>Proceed to Step 2</Button>
                    </div>
                </>
            )}

            {step === 2 && (
                <>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Country of Residence</label>
                        <select name="country" onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm bg-white">
                            <option>United Kingdom</option>
                            <option>Australia</option>
                            <option>Germany</option>
                            <option>Canada</option>
                            <option>Singapore</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Preferred Account Type</label>
                         <select name="accountType" onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm bg-white">
                            {accountTypes.map(acc => <option key={acc.type} value={acc.type}>{acc.type}</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Set Password</label>
                        <input name="password" type="password" required onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold sm:text-sm" />
                    </div>
                    
                    <div className="flex items-start">
                        <input id="terms" type="checkbox" required className="h-4 w-4 text-brand-gold border-gray-300 rounded mt-1" />
                        <label htmlFor="terms" className="ml-2 block text-xs text-gray-500">
                            I confirm I am over 18 years old and I have read, understood, and accepted the <a href="#" className="underline">Client Agreement</a>, <a href="#" className="underline">Risk Disclosure Statement</a>, and <a href="#" className="underline">Privacy Policy</a>.
                        </label>
                    </div>

                    <div className="flex gap-4">
                        <Button type="button" variant="outline" fullWidth onClick={() => setStep(1)}>Previous</Button>
                        <Button type="submit" fullWidth>Complete Application</Button>
                    </div>
                </>
            )}

          </form>
        </div>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already a client? <Link to="/login" className="font-medium text-brand-gold hover:text-brand-900">Access Portal</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;