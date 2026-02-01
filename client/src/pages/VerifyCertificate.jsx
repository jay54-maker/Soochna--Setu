import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Shield, CheckCircle, XCircle, ExternalLink, ArrowLeft, Clock, FileText } from 'lucide-react';

const VerifyCertificate = () => {
    const { refId } = useParams();
    const [certificate, setCertificate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCertificate();
    }, [refId]);

    const fetchCertificate = async () => {
        try {
            console.log(`🔍 Fetching certificate ${refId}...`);
            const response = await fetch(`/api/certificates/verify/${refId}`);
            const data = await response.json();

            if (data.success) {
                setCertificate(data.certificate);
                console.log('✅ Certificate verified:', data.certificate);
            } else {
                setError('Certificate not found');
            }
        } catch (err) {
            console.error('❌ Verification failed:', err);
            setError('Failed to verify certificate');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-gov-blue mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Verifying certificate...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                    <XCircle className="mx-auto text-red-500 mb-4" size={64} />
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Verification Failed</h1>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <Link to="/" className="btn-primary inline-flex items-center">
                        <ArrowLeft size={18} className="mr-2" />
                        Go to Homepage
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <Shield className="mx-auto text-gov-blue mb-4" size={56} />
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Certificate Verification</h1>
                    <p className="text-gray-600">Soochna Setu - Digital Welfare Portal</p>
                </div>

                {/* Main Certificate Card */}
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-6">
                    {/* Status Banner */}
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                        <div className="flex items-center justify-center">
                            <CheckCircle size={32} className="mr-3" />
                            <div>
                                <h2 className="text-2xl font-bold">Certificate Verified</h2>
                                <p className="text-green-100">This certificate is valid and authentic</p>
                            </div>
                        </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <p className="text-sm text-gray-500 mb-1 font-medium">Reference ID</p>
                                <p className="font-mono font-bold text-lg text-gray-900">{certificate.refId}</p>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <p className="text-sm text-gray-500 mb-1 font-medium">Scheme Name</p>
                                <p className="font-bold text-lg text-gray-900">{certificate.schemeName}</p>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <p className="text-sm text-gray-500 mb-1 font-medium">Status</p>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-100 text-green-800 border border-green-200">
                                    <CheckCircle size={14} className="mr-1" />
                                    {certificate.status}
                                </span>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <p className="text-sm text-gray-500 mb-1 font-medium">Issue Date</p>
                                <p className="font-bold text-gray-900 flex items-center">
                                    <Clock size={16} className="mr-2 text-gray-400" />
                                    {new Date(certificate.timestamp).toLocaleDateString('en-IN', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Verification Source */}
                        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center">
                                <FileText className="text-blue-600 mr-3" size={24} />
                                <div>
                                    <p className="text-sm text-blue-800 font-medium">Verification Source</p>
                                    <p className="font-bold text-blue-900">{certificate.verificationSource}</p>
                                </div>
                            </div>
                        </div>

                        {/* Blockchain Verification */}
                        {certificate.blockchain && (
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                    <Shield className="mr-2 text-blue-600" size={24} />
                                    Blockchain Verification
                                </h3>
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-xl p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <p className="text-sm text-gray-600 font-medium mb-1">Network</p>
                                            <p className="font-bold text-gray-900">{certificate.blockchain.network}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 font-medium mb-1">Anchoring Status</p>
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${certificate.blockchain.anchored
                                                    ? 'bg-green-100 text-green-800 border border-green-200'
                                                    : 'bg-red-100 text-red-800 border border-red-200'
                                                }`}>
                                                {certificate.blockchain.anchored ? (
                                                    <><CheckCircle size={14} className="mr-1" /> Anchored</>
                                                ) : (
                                                    <><XCircle size={14} className="mr-1" /> Not Anchored</>
                                                )}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-600 font-medium mb-2">Transaction Hash</p>
                                        <div className="bg-white p-3 rounded-lg border border-gray-300 break-all">
                                            <p className="font-mono text-xs text-gray-800">{certificate.blockchain.txHash}</p>
                                        </div>
                                    </div>

                                    {certificate.verification && (
                                        <div className="mt-4 p-3 bg-white rounded-lg border-2 border-green-300">
                                            <p className="text-sm font-bold text-green-800 flex items-center">
                                                <CheckCircle className="mr-2" size={18} />
                                                {certificate.verification.message}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Disclaimer */}
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-sm text-yellow-800 font-medium flex items-center">
                                    <Shield className="mr-2" size={16} />
                                    {certificate.label || 'Sandbox Prototype'}
                                </p>
                                <p className="text-xs text-yellow-700 mt-1">
                                    This is a demonstration certificate. Not for official use.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center gap-4">
                    <Link to="/" className="btn-secondary flex items-center">
                        <ArrowLeft size={18} className="mr-2" />
                        Back to Homepage
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default VerifyCertificate;
