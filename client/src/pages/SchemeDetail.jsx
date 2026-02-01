import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, ExternalLink, CheckCircle, XCircle,
  FileText, BookOpen, ClipboardList, Info,
  HelpCircle, AlertTriangle, Clock, Shield
} from 'lucide-react';


const SchemeDetail = () => {
  const { schemeId } = useParams();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [scheme, setScheme] = useState(null);
  const [eligibilityResult, setEligibilityResult] = useState(null);
  const [loading, setLoading] = useState(true);

  // New features state
  const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
  const [documentProgress, setDocumentProgress] = useState({});
  const [digilockerDocs, setDigilockerDocs] = useState([]);
  const [isDigilockerModalOpen, setIsDigilockerModalOpen] = useState(false);
  const [generatedCertificate, setGeneratedCertificate] = useState(null);
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState(false);
  const [showCertificatePreview, setShowCertificatePreview] = useState(false);

  const lang = i18n.language;

  useEffect(() => {
    if (location.state?.result) {
      setScheme(location.state.result.scheme);
      setEligibilityResult(location.state.result);
      setLoading(false);
    } else {
      fetchScheme();
    }
  }, [schemeId, location.state]);

  const fetchScheme = async () => {
    try {
      const response = await fetch(`/api/schemes/${schemeId}`);
      const data = await response.json();
      setScheme(data);
    } catch (error) {
      console.error('Error fetching scheme:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleIndividualCheck = async () => {
    setIsCheckingEligibility(true);
    try {
      // For sandbox, we use a default profile or ask user (simplified here)
      const mockProfile = { age: 25, incomeSlab: '1l-2.5l', occupation: 'farmer', state: 'Tamil Nadu' };
      const response = await fetch(`/api/schemes/${schemeId}/check-eligibility`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mockProfile)
      });
      const data = await response.json();
      setEligibilityResult(data);
      setActiveTab('eligibility');
    } catch (error) {
      console.error('Error checking eligibility:', error);
    } finally {
      setIsCheckingEligibility(false);
    }
  };

  const handleDocumentResponse = (docName, hasIt) => {
    setDocumentProgress(prev => ({ ...prev, [docName]: hasIt }));
  };

  const isDocumentVerified = (docName) => {
    return digilockerDocs.some(d => d.type.toLowerCase().includes(docName.toLowerCase())) ||
      digilockerDocs.some(d => docName.toLowerCase().includes(d.type.toLowerCase()));
  };

  const allDocumentsReady = () => {
    if (!scheme?.requiredDocuments) return false;
    return scheme.requiredDocuments.every(doc =>
      documentProgress[doc.name] === true || isDocumentVerified(doc.name)
    );
  };

  const handleGenerateCertificate = async () => {
    setIsGeneratingCertificate(true);
    try {
      const verifiedList = scheme.requiredDocuments
        .filter(doc => isDocumentVerified(doc.name))
        .map(doc => doc.name);

      const response = await fetch('/api/certificates/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemeName: getName(),
          userProfile: { age: 25, incomeSlab: '1l-2.5l' }, // Mock
          verifiedDocuments: verifiedList
        })
      });
      const data = await response.json();
      if (data.success) {
        setGeneratedCertificate(data.certificate);
        setShowCertificatePreview(true);
      }
    } catch (error) {
      console.error('Error generating certificate:', error);
    } finally {
      setIsGeneratingCertificate(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gov-blue"></div>
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-lg text-gray-600 mb-4">Scheme not found</p>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    );
  }

  const getName = () => lang === 'hi' ? scheme.nameHi || scheme.name : lang === 'ta' ? scheme.nameTa || scheme.name : scheme.name;
  const getDescription = () => lang === 'hi' ? scheme.descriptionHi || scheme.description : lang === 'ta' ? scheme.descriptionTa || scheme.description : scheme.description;
  const getBenefits = () => lang === 'hi' ? scheme.benefitsHi || scheme.benefits : lang === 'ta' ? scheme.benefitsTa || scheme.benefits : scheme.benefits;
  const getDepartment = () => lang === 'hi' ? scheme.departmentHi || scheme.department : lang === 'ta' ? scheme.departmentTa || scheme.department : scheme.department;

  const tabs = [
    { id: 'overview', label: t('scheme.overview'), icon: Info },
    { id: 'eligibility', label: t('scheme.eligibility'), icon: CheckCircle },
    { id: 'documents', label: t('scheme.documents'), icon: FileText },
    { id: 'howToApply', label: t('scheme.howToApply'), icon: ClipboardList }
  ];

  return (
    <div className="py-8 bg-gov-light min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/results" className="inline-flex items-center text-gov-blue hover:underline mb-6">
          <ArrowLeft size={18} className="mr-1" />
          {t('common.back')}
        </Link>

        {/* Header */}
        <div className="card mb-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className={scheme.schemeLevel === 'Central' ? 'badge-central' : 'badge-state'}>
                  {scheme.schemeLevel}
                </span>
                {eligibilityResult && (
                  eligibilityResult.eligible ? (
                    <span className="badge-eligible">
                      <CheckCircle size={14} className="mr-1" />
                      Eligible
                    </span>
                  ) : (
                    <span className="badge-not-eligible">
                      <XCircle size={14} className="mr-1" />
                      Not Eligible
                    </span>
                  )
                )}
              </div>
              <h1 className="text-2xl font-bold text-gov-blue mb-2">{getName()}</h1>
              <p className="text-gray-600">{getDepartment()}</p>
            </div>

            <div className="flex flex-col gap-2">
              {!eligibilityResult && (
                <button
                  onClick={handleIndividualCheck}
                  disabled={isCheckingEligibility}
                  className="btn-primary flex items-center justify-center"
                >
                  <HelpCircle size={18} className="mr-2" />
                  {isCheckingEligibility ? 'Checking...' : 'Check Eligibility'}
                </button>
              )}
              {scheme.officialPortalLink && (
                <a
                  href={scheme.officialPortalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center"
                >
                  {t('scheme.officialPortal')}
                  <ExternalLink size={16} className="ml-2" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Sandbox Warning */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-r-xl flex items-center">
          <AlertTriangle className="text-yellow-700 mr-3" size={24} />
          <div>
            <p className="text-sm text-yellow-800 font-bold uppercase tracking-wider">Sandbox Prototype</p>
            <p className="text-xs text-yellow-700">This is a demonstration of the advanced eligibility workflow. No real applications are processed.</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl border-b">
          <div className="flex overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                  ? 'border-gov-blue text-gov-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                <tab.icon size={18} className="mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="card rounded-t-none">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">About this Scheme</h3>
                <p className="text-gray-600">{getDescription()}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{t('scheme.benefits')}</h3>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800">{getBenefits()}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{t('scheme.department')}</h3>
                <p className="text-gray-600">{getDepartment()}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Category</h3>
                <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                  {scheme.category}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'eligibility' && (
            <div className="space-y-6">
              <h3 className="font-semibold text-lg text-gray-900">{t('scheme.eligibilityExplanation')}</h3>

              {eligibilityResult ? (
                <>
                  {eligibilityResult.matchedConditions?.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gov-green mb-3 flex items-center">
                        <CheckCircle size={18} className="mr-2" />
                        {t('scheme.matched')}
                      </h4>
                      <div className="space-y-3">
                        {eligibilityResult.matchedConditions.map((cond, idx) => (
                          <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <p className="font-medium text-green-800 mb-1">
                              {lang === 'hi' ? cond.descriptionHi || cond.description : lang === 'ta' ? cond.descriptionTa || cond.description : cond.description}
                            </p>
                            <div className="flex items-center text-sm text-green-600 mt-2">
                              <span className="mr-4">{t('scheme.yourValue')}: <strong>{String(cond.userValue)}</strong></span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {eligibilityResult.failedConditions?.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gov-red mb-3 flex items-center">
                        <XCircle size={18} className="mr-2" />
                        {t('scheme.failed')}
                      </h4>
                      <div className="space-y-3">
                        {eligibilityResult.failedConditions.map((cond, idx) => (
                          <div key={idx} className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <p className="font-medium text-red-800 mb-1">
                              {lang === 'hi' ? cond.descriptionHi || cond.description : lang === 'ta' ? cond.descriptionTa || cond.description : cond.description}
                            </p>
                            <div className="text-sm text-red-600 mt-2">
                              <p>{t('scheme.required')}: <strong>{JSON.stringify(cond.requiredValue)}</strong></p>
                              <p>{t('scheme.yourValue')}: <strong>{String(cond.userValue)}</strong></p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-3">
                  {scheme.eligibilityRules?.map((rule, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-800">
                        {lang === 'hi' ? rule.descriptionHi || rule.description : lang === 'ta' ? rule.descriptionTa || rule.description : rule.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="mb-4">
                <h3 className="font-semibold text-lg text-gray-900">{t('scheme.requiredDocuments')}</h3>
              </div>

              <div className="space-y-4">
                {scheme.requiredDocuments?.map((doc, idx) => {
                  const isVerified = isDocumentVerified(doc.name);
                  const hasResponse = documentProgress[doc.name] !== undefined;
                  const responseValue = documentProgress[doc.name];

                  return (
                    <div key={idx} className={`border rounded-xl p-5 transition-all ${isVerified ? 'bg-green-50 border-green-200' : 'bg-white'}`}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-bold text-gray-900 flex items-center">
                            {lang === 'hi' ? doc.nameHi || doc.name : lang === 'ta' ? doc.nameTa || doc.name : doc.name}
                            {isVerified && (
                              <span className="ml-2 bg-gov-green text-white text-[10px] px-2 py-0.5 rounded-full flex items-center font-bold uppercase tracking-tighter">
                                <CheckCircle size={10} className="mr-1" /> Verified via DigiLocker
                              </span>
                            )}
                          </h4>
                          <p className="text-gray-600 text-sm mt-1">
                            {lang === 'hi' ? doc.descriptionHi || doc.description : lang === 'ta' ? doc.descriptionTa || doc.description : doc.description}
                          </p>
                        </div>

                        {!isVerified && (
                          <div className="flex bg-gray-100 p-1 rounded-lg">
                            <button
                              onClick={() => handleDocumentResponse(doc.name, true)}
                              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${responseValue === true ? 'bg-white text-gov-green shadow-sm' : 'text-gray-500'}`}
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => handleDocumentResponse(doc.name, false)}
                              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${responseValue === false ? 'bg-white text-gov-red shadow-sm' : 'text-gray-500'}`}
                            >
                              No
                            </button>
                          </div>
                        )}
                      </div>

                      {responseValue === false && !isVerified && (
                        <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 mt-2 animate-in slide-in-from-top-2 duration-200">
                          <p className="text-xs font-bold text-orange-800 uppercase mb-2">How to get this document:</p>
                          <p className="text-sm text-orange-700 mb-3">
                            {lang === 'hi' ? doc.howToObtainHi || doc.howToObtain : lang === 'ta' ? doc.howToObtainTa || doc.howToObtain : doc.howToObtain}
                          </p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center text-orange-600 font-medium">
                              <Shield size={14} className="mr-1" /> {doc.issuingAuthority}
                            </div>
                            <div className="flex items-center text-orange-600 font-medium">
                              <Clock size={14} className="mr-1" /> {doc.timeRequired || '7-15 days'}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="mt-3 flex gap-4 text-[11px] text-gray-400">
                        <span className="flex items-center"><Shield size={12} className="mr-1" /> {doc.issuingAuthority}</span>
                        <span className="flex items-center"><Clock size={12} className="mr-1" /> {doc.timeRequired || '7-15 days'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>


            </div>
          )}

          {activeTab === 'howToApply' && (
            <div className="space-y-6">
              <h3 className="font-semibold text-lg text-gray-900">{t('scheme.applicationSteps')}</h3>

              <div className="space-y-4">
                {scheme.applicationSteps?.map((step, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="w-10 h-10 bg-gov-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {step.stepNumber}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="bg-white border rounded-lg p-4">
                        <p className="font-medium text-gray-900 mb-2">
                          {lang === 'hi' ? step.instructionHi || step.instruction : lang === 'ta' ? step.instructionTa || step.instruction : step.instruction}
                        </p>
                        <div className="bg-yellow-50 border border-yellow-200 rounded p-2 text-sm">
                          <span className="text-yellow-700 font-medium">{t('scheme.hint')}:</span>
                          <span className="text-yellow-800 ml-1">
                            {lang === 'hi' ? step.hintHi || step.hint : lang === 'ta' ? step.hintTa || step.hint : step.hint}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {scheme.officialPortalLink && (
                <div className="bg-gov-blue/5 border border-gov-blue/20 rounded-lg p-6 text-center">
                  <p className="text-gray-700 mb-4">Ready to apply? Visit the official portal to start your application.</p>
                  <a
                    href={scheme.officialPortalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center"
                  >
                    {t('scheme.officialPortal')}
                    <ExternalLink size={18} className="ml-2" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default SchemeDetail;
