
import React, { useState, useCallback, useEffect } from 'react';
import type { VisitorData } from './types';
import InputField from './components/InputField';
import TextareaField from './components/TextareaField';
import { logoDataUri } from './logo';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx5z7w2mKXwFdK2_wHujqie8U_gwbEWAzrL_gj-olkUuLiYZEB9Egw7FWwy-Ow7mYPvRw/exec';
const COMPANY_NAME = '';

const initialFormState: VisitorData = {
  fullName: '',
  comingFrom: '',
  visitorCompany: '',
  purpose: '',
  personToMeet: '',
  entryTime: '',
  duration: '',
  visitDate: '',
};

const App: React.FC = () => {
  const [formData, setFormData] = useState<VisitorData>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    await new Promise(res => setTimeout(res, 500));

    try {
      // FIX: The GOOGLE_SCRIPT_URL is a constant, so the check against a placeholder was always false and caused a build error.
      // The conditional logic has been removed to directly submit the form.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      setSubmitStatus('success');
      setFormData(initialFormState);

    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  }, [formData]);

  const StatusMessage = () => {
    if (submitStatus === 'idle') return null;
    const isSuccess = submitStatus === 'success';
    const bgColor = isSuccess ? 'bg-green-100' : 'bg-red-100';
    const textColor = isSuccess ? 'text-green-800' : 'text-red-800';
    const message = isSuccess ? '✅ Form submitted successfully!' : '❌ Error submitting form.';
    
    return (
      <div className={`mt-6 p-4 rounded-md text-center font-medium transition-all duration-300 ${bgColor} ${textColor}`}>
        {message}
      </div>
    );
  };
  
  return (
    <div className={`w-full min-h-screen flex flex-col items-center justify-between transition-opacity duration-700 ease-in-out ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
      <main className="w-full flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-3xl bg-white rounded-lg shadow-xl overflow-hidden">
          <header className="px-6 sm:px-10 py-5 bg-white border-b border-gray-200 flex items-center space-x-4">
            <img src={logoDataUri} alt={`${COMPANY_NAME} Logo`} className="h-10 w-auto" />
            <span className="text-xl font-semibold text-gray-700">{COMPANY_NAME}</span>
          </header>
          
          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-800">Visitor Entry Form</h1>
              <p className="mt-2 text-slate-600">
                Welcome! Please fill out your details before entering the premises.
              </p>
            </div>
            
            <div className="space-y-6">
              <InputField id="fullName" name="fullName" label="Full Name" type="text" placeholder="e.g., Jane Doe" value={formData.fullName} onChange={handleChange} />
              <InputField id="comingFrom" name="comingFrom" label="Coming From (Place / City / Branch)" type="text" placeholder="e.g., New York" value={formData.comingFrom} onChange={handleChange} />
              <InputField id="visitorCompany" name="visitorCompany" label="Visitor’s Company Name" type="text" placeholder="e.g., Innovations Inc." value={formData.visitorCompany} onChange={handleChange} />
              <TextareaField id="purpose" name="purpose" label="Purpose of Meeting" placeholder="Briefly describe the reason for your visit..." value={formData.purpose} onChange={handleChange} />
              <InputField id="personToMeet" name="personToMeet" label="Person/Department to Meet" type="text" placeholder="e.g., John Smith / Marketing" value={formData.personToMeet} onChange={handleChange} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField id="entryTime" name="entryTime" label="Entry Time" type="time" placeholder="" value={formData.entryTime} onChange={handleChange} />
                <InputField id="visitDate" name="visitDate" label="Date of Visit" type="date" placeholder="" value={formData.visitDate} onChange={handleChange} />
              </div>
              
              <InputField id="duration" name="duration" label="Expected Duration of Meeting" type="text" placeholder="e.g., 1 hour" value={formData.duration} onChange={handleChange} />
            </div>

            <div className="mt-10">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  'Submit Registration'
                )}
              </button>
            </div>
            
            <StatusMessage />

          </form>
        </div>
      </main>

      <footer className="w-full bg-slate-800 text-slate-300 py-12 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">About {COMPANY_NAME}</h3>
            <p className="text-slate-400">
              We have Strategy for Serving Right.
Our experts are ready to help. Get in touch and we'll find the solution you need.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <ul className="space-y-2 text-slate-400">
              <li>JSV Prime Tower, No.156, K H Road, Nungampakkam,</li>
              <li>Chennai- 600 034, Tamil Nadu, India.</li>
              <li>Email: info@worldtronlogistics.com</li>
              <li>Phone: +91 - 44 3505 2115 </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.336 8.905H4.002v-8.59h2.671v8.59zM17.638 2H6.362A4.362 4.362 0 002 6.362v11.276A4.362 4.362 0 006.362 22h11.276A4.362 4.362 0 0022 17.638V6.362A4.362 4.362 0 0017.638 2z" clipRule="evenodd"></path></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-700 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
