import { createContext, useContext, useState } from 'react';

const EligibilityContext = createContext(null);

export const useEligibility = () => {
  const context = useContext(EligibilityContext);
  if (!context) {
    throw new Error('useEligibility must be used within EligibilityProvider');
  }
  return context;
};

export const EligibilityProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkEligibility = async (profile) => {
    setLoading(true);
    setUserProfile(profile);
    
    try {
      const response = await fetch('/api/schemes/check-eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to check eligibility');
      }
      
      setResults(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setResults(null);
    setUserProfile(null);
  };

  const value = {
    userProfile,
    results,
    setResults,
    loading,
    checkEligibility,
    clearResults
  };

  return (
    <EligibilityContext.Provider value={value}>
      {children}
    </EligibilityContext.Provider>
  );
};
