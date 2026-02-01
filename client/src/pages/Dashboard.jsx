import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { BookmarkCheck, Trash2, ExternalLink, Calendar, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, token } = useAuth();
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [schemes, setSchemes] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchSavedSchemes();
  }, [isAuthenticated]);

  const fetchSavedSchemes = async () => {
    try {
      const [savedRes, schemesRes] = await Promise.all([
        fetch('/api/user/saved-schemes', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('/api/schemes')
      ]);

      const savedData = await savedRes.json();
      const schemesData = await schemesRes.json();

      setSavedSchemes(savedData);
      
      const schemesMap = {};
      schemesData.forEach(scheme => {
        schemesMap[scheme.schemeId] = scheme;
      });
      setSchemes(schemesMap);
    } catch (error) {
      console.error('Error fetching saved schemes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (schemeId) => {
    try {
      await fetch(`/api/user/saved-schemes/${schemeId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setSavedSchemes(prev => prev.filter(s => s.schemeId !== schemeId));
    } catch (error) {
      console.error('Error removing scheme:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 size={48} className="text-gov-blue animate-spin" />
      </div>
    );
  }

  return (
    <div className="py-8 bg-gov-light min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-8">
          <BookmarkCheck size={32} className="text-gov-blue mr-3" />
          <h1 className="text-3xl font-bold text-gov-blue">{t('dashboard.title')}</h1>
        </div>

        {savedSchemes.length === 0 ? (
          <div className="card text-center py-12">
            <BookmarkCheck size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">{t('dashboard.noSchemes')}</p>
            <Link to="/eligibility" className="btn-primary">
              Check Eligibility
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedSchemes.map((saved) => {
              const scheme = schemes[saved.schemeId];
              if (!scheme) return null;

              return (
                <div key={saved.schemeId} className="card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={scheme.schemeLevel === 'Central' ? 'badge-central' : 'badge-state'}>
                          {scheme.schemeLevel}
                        </span>
                        <span className="badge-eligible">Eligible</span>
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900">{scheme.name}</h3>
                      <p className="text-gray-600 text-sm mt-1">{scheme.description}</p>
                      
                      <div className="flex items-center text-sm text-gray-500 mt-3">
                        <Calendar size={14} className="mr-1" />
                        {t('dashboard.savedOn')}: {new Date(saved.savedAt).toLocaleDateString()}
                      </div>

                      {saved.eligibilitySnapshot && (
                        <div className="mt-3 bg-gray-50 rounded-lg p-3">
                          <p className="text-xs text-gray-500 mb-2">{t('dashboard.criteriaSnapshot')}:</p>
                          <div className="flex flex-wrap gap-2 text-xs">
                            <span className="bg-white px-2 py-1 rounded">State: {saved.eligibilitySnapshot.state}</span>
                            <span className="bg-white px-2 py-1 rounded">Age: {saved.eligibilitySnapshot.age}</span>
                            <span className="bg-white px-2 py-1 rounded">Category: {saved.eligibilitySnapshot.category}</span>
                            <span className="bg-white px-2 py-1 rounded">Occupation: {saved.eligibilitySnapshot.occupation}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col space-y-2 ml-4">
                      {scheme.officialPortalLink && (
                        <a
                          href={scheme.officialPortalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-sm py-2 px-4 flex items-center"
                        >
                          {t('dashboard.apply')}
                          <ExternalLink size={14} className="ml-1" />
                        </a>
                      )}
                      <button
                        onClick={() => handleRemove(saved.schemeId)}
                        className="flex items-center justify-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
                      >
                        <Trash2 size={14} className="mr-1" />
                        {t('dashboard.remove')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
