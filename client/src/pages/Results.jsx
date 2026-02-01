import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEligibility } from '../context/EligibilityContext';
import { useAuth } from '../context/AuthContext';
import {
  CheckCircle, XCircle, Star, FileText, HelpCircle,
  ExternalLink, ChevronDown, ChevronUp, ArrowLeft, RefreshCw,
  Filter, Search as SearchIcon, Download, Shield
} from 'lucide-react';
import DigilockerModal from '../components/DigilockerModal';
import CertificatePreview from '../components/CertificatePreview';

const SchemeCard = ({ result, isEligible, onSave, isSaved, userProfile }) => {
  const { t, i18n } = useTranslation();
  const { isAuthenticated } = useAuth();
  const [showHowToApply, setShowHowToApply] = useState(false);
  const [showEligibility, setShowEligibility] = useState(false);

  // Certificate download states
  const [isDigilockerOpen, setIsDigilockerOpen] = useState(false);
  const [digilockerDocs, setDigilockerDocs] = useState([]);
  const [certificate, setCertificate] = useState(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);

  const scheme = result.scheme;
  const lang = i18n.language;

  const getName = () => lang === 'hi' ? scheme.nameHi || scheme.name : lang === 'ta' ? scheme.nameTa || scheme.name : scheme.name;
  const getDescription = () => lang === 'hi' ? scheme.descriptionHi || scheme.description : lang === 'ta' ? scheme.descriptionTa || scheme.description : scheme.description;
  const getBenefits = () => lang === 'hi' ? scheme.benefitsHi || scheme.benefits : lang === 'ta' ? scheme.benefitsTa || scheme.benefits : scheme.benefits;

  const getIconBg = () => {
    const icons = {
      agriculture: 'bg-green-100 text-green-600',
      education: 'bg-blue-100 text-blue-600',
      healthcare: 'bg-red-100 text-red-600',
      housing: 'bg-purple-100 text-purple-600',
      insurance: 'bg-indigo-100 text-indigo-600',
      welfare: 'bg-orange-100 text-orange-600',
      skill: 'bg-cyan-100 text-cyan-600',
      savings: 'bg-yellow-100 text-yellow-600',
      business: 'bg-pink-100 text-pink-600',
      disability: 'bg-teal-100 text-teal-600'
    };
    return icons[scheme.iconType] || 'bg-gray-100 text-gray-600';
  };

  // Handle DigiLocker verification and certificate generation
  const handleDigilockerVerified = async (docs) => {
    setDigilockerDocs(docs);
    setIsGeneratingCert(true);

    try {
      const verifiedDocNames = docs.map(d => d.type);

      const response = await fetch('/api/certificates/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemeName: getName(),
          userProfile: userProfile || { age: 25, incomeSlab: '1l-2.5l' },
          verifiedDocuments: verifiedDocNames
        })
      });

      const data = await response.json();

      if (data.success) {
        setCertificate(data.certificate);
        setShowCertificate(true);
      }
    } catch (error) {
      console.error('Error generating certificate:', error);
      alert('Failed to generate certificate. Please try again.');
    } finally {
      setIsGeneratingCert(false);
    }
  };

  return (
    <div className={`card border-l-4 ${isEligible ? 'border-l-gov-green' : 'border-l-gov-red'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconBg()}`}>
            <FileText size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{getName()}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={scheme.schemeLevel === 'Central' ? 'badge-central' : 'badge-state'}>
                {scheme.schemeLevel === 'Central' ? t('results.central') : t('results.state')}
              </span>
              {isEligible ? (
                <span className="badge-eligible">
                  <CheckCircle size={14} className="mr-1" />
                  Eligible
                </span>
              ) : (
                <span className="badge-not-eligible">
                  <XCircle size={14} className="mr-1" />
                  Not Eligible
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4">{getDescription()}</p>

      {isEligible && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-green-800"><strong>Benefits:</strong> {getBenefits()}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {isEligible && (
          <>
            <button
              onClick={() => onSave(scheme.schemeId)}
              disabled={isSaved}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isSaved
                ? 'bg-yellow-100 text-yellow-700 cursor-default'
                : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                }`}
            >
              <Star size={16} className={`mr-1 ${isSaved ? 'fill-yellow-500' : ''}`} />
              {isSaved ? t('results.saved') : t('results.save')}
            </button>

            <button
              onClick={() => setIsDigilockerOpen(true)}
              disabled={isGeneratingCert}
              className="flex items-center px-3 py-2 rounded-lg text-sm font-medium bg-gov-green/10 text-gov-green hover:bg-gov-green/20 transition-colors border border-gov-green/20"
            >
              <Download size={16} className="mr-1" />
              {isGeneratingCert ? 'Generating...' : 'Download Certificate'}
            </button>
          </>
        )}

        <button
          onClick={() => setShowEligibility(!showEligibility)}
          className="flex items-center px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
        >
          <HelpCircle size={16} className="mr-1" />
          {isEligible ? t('results.whyEligible') : t('results.whyNotEligible')}
          {showEligibility ? <ChevronUp size={16} className="ml-1" /> : <ChevronDown size={16} className="ml-1" />}
        </button>

        {isEligible && (
          <button
            onClick={() => setShowHowToApply(!showHowToApply)}
            className="flex items-center px-3 py-2 rounded-lg text-sm font-medium bg-gov-blue/10 text-gov-blue hover:bg-gov-blue/20"
          >
            <FileText size={16} className="mr-1" />
            {t('results.howToApply')}
            {showHowToApply ? <ChevronUp size={16} className="ml-1" /> : <ChevronDown size={16} className="ml-1" />}
          </button>
        )}

        <Link
          to={`/scheme/${scheme.schemeId}`}
          state={{ result, userProfile }}
          className="flex items-center px-3 py-2 rounded-lg text-sm font-medium bg-gov-orange/10 text-gov-orange hover:bg-gov-orange/20"
        >
          {t('results.viewDetails')}
          <ExternalLink size={16} className="ml-1" />
        </Link>
      </div>

      {/* Eligibility Explanation */}
      {showEligibility && (
        <div className="border-t pt-4 mt-4">
          <h4 className="font-medium text-gray-900 mb-3">{t('scheme.eligibilityExplanation')}</h4>

          {result.matchedConditions?.length > 0 && (
            <div className="mb-3">
              <p className="text-sm font-medium text-gov-green mb-2">{t('scheme.matched')}:</p>
              <div className="space-y-2">
                {result.matchedConditions.map((cond, idx) => (
                  <div key={idx} className="bg-green-50 rounded p-2 text-sm">
                    <p className="text-green-800">
                      <strong>{cond.field}:</strong> {lang === 'hi' ? cond.descriptionHi || cond.description : lang === 'ta' ? cond.descriptionTa || cond.description : cond.description}
                    </p>
                    <p className="text-green-600 text-xs mt-1">
                      {t('scheme.yourValue')}: {String(cond.userValue)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.failedConditions?.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gov-red mb-2">{t('scheme.failed')}:</p>
              <div className="space-y-2">
                {result.failedConditions.map((cond, idx) => (
                  <div key={idx} className="bg-red-50 rounded p-2 text-sm">
                    <p className="text-red-800">
                      <strong>{cond.field}:</strong> {lang === 'hi' ? cond.descriptionHi || cond.description : lang === 'ta' ? cond.descriptionTa || cond.description : cond.description}
                    </p>
                    <p className="text-red-600 text-xs mt-1">
                      {t('scheme.required')}: {JSON.stringify(cond.requiredValue)} | {t('scheme.yourValue')}: {String(cond.userValue)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* How to Apply */}
      {showHowToApply && isEligible && (
        <div className="border-t pt-4 mt-4">
          <h4 className="font-medium text-gray-900 mb-3">{t('scheme.applicationSteps')}</h4>
          <div className="space-y-3">
            {scheme.applicationSteps?.map((step, idx) => (
              <div key={idx} className="flex items-start">
                <div className="w-8 h-8 bg-gov-blue text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                  {step.stepNumber}
                </div>
                <div className="ml-3">
                  <p className="text-gray-800">
                    {lang === 'hi' ? step.instructionHi || step.instruction : lang === 'ta' ? step.instructionTa || step.instruction : step.instruction}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    {t('scheme.hint')}: {lang === 'hi' ? step.hintHi || step.hint : lang === 'ta' ? step.hintTa || step.hint : step.hint}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {scheme.officialPortalLink && (
            <a
              href={scheme.officialPortalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center btn-primary text-sm"
            >
              {t('scheme.officialPortal')}
              <ExternalLink size={16} className="ml-2" />
            </a>
          )}
        </div>
      )}

      {/* DigiLocker Modal */}
      <DigilockerModal
        isOpen={isDigilockerOpen}
        onClose={() => setIsDigilockerOpen(false)}
        onVerified={handleDigilockerVerified}
      />

      {/* Certificate Preview Modal */}
      {showCertificate && (
        <CertificatePreview
          certificate={certificate}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};

const Results = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');

  const { results, setResults, userProfile, clearResults } = useEligibility();
  const { isAuthenticated, token } = useAuth();
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [saveError, setSaveError] = useState('');
  const [loading, setLoading] = useState(false);

  // Filters state
  const [filters, setFilters] = useState({
    category: 'All',
    gender: 'All',
    state: 'All',
    incomeRange: 'All'
  });

  useEffect(() => {
    if (searchQuery) {
      handleSearchFetch(searchQuery);
    }
  }, [searchQuery]);

  const handleSearchFetch = async (query) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/schemes?search=${encodeURIComponent(query)}`);
      const data = await response.json();

      // Mock an eligibility result for search results
      // In a real app, we might want to skip this or use a default profile
      const mockResults = {
        eligible: data.map(s => ({ scheme: s, eligible: true, matchedConditions: [], failedConditions: [] })),
        notEligible: []
      };
      setResults(mockResults);
    } catch (error) {
      console.error('Error searching schemes:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredResults = useMemo(() => {
    if (!results) return null;

    const processResults = (list) => {
      return list
        .filter(item => {
          const s = item.scheme;
          const catMatch = filters.category === 'All' || s.category === filters.category;
          const stateMatch = filters.state === 'All' || s.schemeLevel === 'Central' || s.applicableStates?.includes(filters.state);
          // Simplified gender/income filter as examples
          return catMatch && stateMatch;
        })
        .sort((a, b) => (b.scheme.benefitScore || 0) - (a.scheme.benefitScore || 0));
    };

    return {
      eligible: processResults(results.eligible || []),
      notEligible: processResults(results.notEligible || [])
    };
  }, [results, filters]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gov-blue"></div>
      </div>
    );
  }

  if (!results && !loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-lg text-gray-600 mb-4">No eligibility check performed yet.</p>
        <Link to="/eligibility" className="btn-primary">
          {t('hero.cta')}
        </Link>
      </div>
    );
  }

  const handleSave = async (schemeId) => {
    if (!isAuthenticated) {
      setSaveError(t('auth.loginRequired'));
      return;
    }

    try {
      const response = await fetch('/api/user/save-scheme', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ schemeId, eligibilitySnapshot: userProfile })
      });

      if (response.ok) {
        setSavedSchemes(prev => [...prev, schemeId]);
        setSaveError('');
      }
    } catch (error) {
      console.error('Error saving scheme:', error);
    }
  };

  const handleCheckAgain = () => {
    clearResults();
    navigate('/eligibility');
  };

  return (
    <div className="py-8 bg-gov-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gov-blue">{t('results.title')}</h1>
            <p className="text-gray-600 mt-1">
              Found {filteredResults.eligible?.length || 0} eligible and {filteredResults.notEligible?.length || 0} not eligible schemes
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center bg-white border rounded-lg px-3 py-1">
              <Filter size={18} className="text-gray-400 mr-2" />
              <select
                className="bg-transparent border-none focus:ring-0 text-sm"
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              >
                <option value="All">All Categories</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Housing">Housing</option>
                <option value="Social Welfare">Social Welfare</option>
                <option value="Insurance">Insurance</option>
              </select>
            </div>
            <button onClick={handleCheckAgain} className="btn-outline flex items-center">
              <RefreshCw size={18} className="mr-2" />
              {t('results.modifyAnswers')}
            </button>
          </div>
        </div>

        {saveError && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center justify-between">
            <p className="text-yellow-800">{saveError}</p>
            <Link to="/login" className="btn-primary text-sm py-2">
              {t('auth.loginToSave')}
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Eligible Schemes */}
          <div>
            <div className="flex items-center mb-4">
              <CheckCircle size={24} className="text-gov-green mr-2" />
              <h2 className="text-xl font-bold text-gray-900">{t('results.eligible')}</h2>
              <span className="ml-2 bg-gov-green text-white px-2 py-0.5 rounded-full text-sm">
                {filteredResults.eligible?.length || 0}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{t('results.eligibleDesc')}</p>

            {filteredResults.eligible?.length > 0 ? (
              <div className="space-y-4">
                {filteredResults.eligible.map((result, idx) => (
                  <SchemeCard
                    key={idx}
                    result={result}
                    isEligible={true}
                    onSave={handleSave}
                    isSaved={savedSchemes.includes(result.scheme.schemeId)}
                    userProfile={userProfile}
                  />
                ))}
              </div>
            ) : (
              <div className="card bg-gray-50 text-center py-8">
                <p className="text-gray-500">{t('results.noEligible')}</p>
              </div>
            )}
          </div>

          {/* Not Eligible Schemes */}
          <div>
            <div className="flex items-center mb-4">
              <XCircle size={24} className="text-gov-red mr-2" />
              <h2 className="text-xl font-bold text-gray-900">{t('results.notEligible')}</h2>
              <span className="ml-2 bg-gov-red text-white px-2 py-0.5 rounded-full text-sm">
                {filteredResults.notEligible?.length || 0}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{t('results.notEligibleDesc')}</p>

            {filteredResults.notEligible?.length > 0 ? (
              <div className="space-y-4">
                {filteredResults.notEligible.map((result, idx) => (
                  <SchemeCard
                    key={idx}
                    result={result}
                    isEligible={false}
                    onSave={handleSave}
                    isSaved={false}
                    userProfile={userProfile}
                  />
                ))}
              </div>
            ) : (
              <div className="card bg-green-50 text-center py-8">
                <CheckCircle size={32} className="text-gov-green mx-auto mb-2" />
                <p className="text-gov-green font-medium">{t('results.noNotEligible')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
