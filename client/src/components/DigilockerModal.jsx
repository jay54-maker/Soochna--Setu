import React, { useState } from 'react';
import { X, Shield, Smartphone, Lock, CheckCircle, AlertCircle } from 'lucide-react';

const DigilockerModal = ({ isOpen, onClose, onVerified }) => {
  const [step, setStep] = useState(1); // 1: Login, 2: OTP, 3: Success
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (mobileNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/mock-digilocker/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobileNumber, otp })
      });

      const data = await response.json();

      if (data.success) {
        setStep(3);
        // Fetch documents after successful mock login
        const docsResponse = await fetch('/api/mock-digilocker/documents');
        const docsData = await docsResponse.json();
        
        setTimeout(() => {
          onVerified(docsData.documents);
          onClose();
          setStep(1);
          setMobileNumber('');
          setOtp('');
        }, 2000);
      } else {
        setError(data.message || 'Invalid OTP');
      }
    } catch (err) {
      setError('Connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Shield size={24} />
            <h2 className="text-xl font-bold">DigiLocker <span className="text-blue-200 text-sm font-normal">(Sandbox)</span></h2>
          </div>
          <button onClick={onClose} className="hover:bg-blue-700 p-1 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Sign In to DigiLocker</h3>
                <p className="text-gray-500 mt-2">Enter your mobile number to continue</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    maxLength="10"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 10 digit number"
                    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                {error && <p className="text-red-500 text-sm flex items-center"><AlertCircle size={14} className="mr-1" />{error}</p>}
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                  Send OTP
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Verify OTP</h3>
                <p className="text-gray-500 mt-2">Enter the 6-digit OTP sent to {mobileNumber}</p>
                <p className="text-xs text-blue-600 mt-1 font-medium italic">Hint: Use 123456 for Sandbox</p>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
                  <input
                    type="text"
                    maxLength="6"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-center text-2xl tracking-widest"
                  />
                </div>
                {error && <p className="text-red-500 text-sm flex items-center"><AlertCircle size={14} className="mr-1" />{error}</p>}
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:bg-blue-300 shadow-lg shadow-blue-200"
                >
                  {loading ? 'Verifying...' : 'Verify & Link'}
                </button>
                <button type="button" onClick={() => setStep(1)} className="w-full text-blue-600 text-sm font-medium hover:underline">
                  Change Mobile Number
                </button>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8 space-y-4">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="text-green-500" size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Authentication Successful!</h3>
              <p className="text-gray-500">Fetching documents from your DigiLocker account...</p>
              <div className="flex justify-center mt-6">
                <div className="animate-bounce h-2 w-2 bg-blue-600 rounded-full mx-1"></div>
                <div className="animate-bounce h-2 w-2 bg-blue-600 rounded-full mx-1 animation-delay-200"></div>
                <div className="animate-bounce h-2 w-2 bg-blue-600 rounded-full mx-1 animation-delay-400"></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 text-center border-t">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            DigiLocker-Ready Sandbox Prototype
          </p>
        </div>
      </div>
    </div>
  );
};

export default DigilockerModal;
