import React from 'react';
import { Download, Share2, CheckCircle, Shield, QrCode, X, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import jsPDF from 'jspdf';

const CertificatePreview = ({ certificate, onClose }) => {
  if (!certificate) return null;

  const verificationUrl = `${window.location.origin}/verify/${certificate.refId}`;

  const handleDownload = () => {
    try {
      const doc = new jsPDF();

      // Header
      doc.setFontSize(22);
      doc.setFont(undefined, 'bold');
      doc.text('Soochna Setu', 105, 20, { align: 'center' });

      doc.setFontSize(16);
      doc.text('Digital Welfare Portal', 105, 28, { align: 'center' });

      doc.setFontSize(18);
      doc.setTextColor(34, 139, 34); // Green
      doc.text('Eligibility Certificate', 105, 40, { align: 'center' });

      // Horizontal line
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 45, 190, 45);

      // Certificate Details
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont(undefined, 'bold');
      doc.text('Scheme Name:', 20, 55);
      doc.setFont(undefined, 'normal');
      doc.text(certificate.schemeName, 60, 55);

      doc.setFont(undefined, 'bold');
      doc.text('Reference ID:', 20, 65);
      doc.setFont(undefined, 'normal');
      doc.text(certificate.refId, 60, 65);

      doc.setFont(undefined, 'bold');
      doc.text('Issue Date:', 20, 75);
      doc.setFont(undefined, 'normal');
      doc.text(new Date(certificate.timestamp).toLocaleDateString(), 60, 75);

      doc.setFont(undefined, 'bold');
      doc.text('Status:', 20, 85);
      doc.setFont(undefined, 'normal');
      doc.text(certificate.status, 60, 85);

      doc.setFont(undefined, 'bold');
      doc.text('Verification Source:', 20, 95);
      doc.setFont(undefined, 'normal');
      doc.text(certificate.verificationSource, 60, 95);

      // Verified Documents
      doc.setFont(undefined, 'bold');
      doc.text('Verified Documents:', 20, 110);
      doc.setFont(undefined, 'normal');
      let yPos = 120;
      certificate.verifiedDocuments?.forEach((doc_name, idx) => {
        doc.text(`${idx + 1}. ${doc_name}`, 25, yPos);
        yPos += 8;
      });

      // Blockchain Info
      if (certificate.blockchain) {
        yPos += 5;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(0, 51, 153); // Blue
        doc.text('Blockchain Verification', 20, yPos);

        yPos += 10;
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Network:', 25, yPos);
        doc.setFont(undefined, 'normal');
        doc.text(certificate.blockchain.network, 50, yPos);

        yPos += 7;
        doc.setFont(undefined, 'bold');
        doc.text('Status:', 25, yPos);
        doc.setFont(undefined, 'normal');
        doc.text(certificate.blockchain.anchored ? 'Anchored' : 'Not Anchored', 50, yPos);

        yPos += 7;
        doc.setFont(undefined, 'bold');
        doc.text('Tx Hash:', 25, yPos);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(8);
        doc.text(certificate.blockchain.txHash?.substring(0, 50) + '...', 50, yPos);
      }

      // QR Code section
      doc.setFontSize(10);
      doc.setFont(undefined, 'bold');
      doc.text('Scan to Verify:', 20, 250);
      doc.setFont(undefined, 'normal');
      doc.setFontSize(8);
      doc.text(verificationUrl, 20, 256);

      // Disclaimer
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.setFont(undefined, 'italic');
      doc.text('* Sandbox Prototype - Not for Official Use', 105, 280, { align: 'center' });

      // Save PDF
      doc.save(`SoochnaSetu-Certificate-${certificate.refId}.pdf`);

      console.log('✅ PDF downloaded successfully');
    } catch (error) {
      console.error('❌ PDF generation failed:', error);
      alert('PDF download failed. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <Shield className="text-gov-blue mr-2" size={24} />
            Eligibility Certificate Preview
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Certificate Body */}
        <div className="p-8 bg-gray-50 overflow-y-auto max-h-[70vh]">
          <div className="bg-white border-8 border-double border-gov-blue/20 p-8 rounded-lg shadow-inner relative overflow-hidden">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-45 text-9xl font-bold select-none">
              PROTOTYPE
            </div>

            <div className="text-center space-y-4 mb-8">
              <div className="bg-gov-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                <Shield className="text-gov-blue" size={32} />
              </div>
              <h1 className="text-2xl font-black text-gov-blue uppercase tracking-tighter">Government of India</h1>
              <h2 className="text-lg font-bold text-gray-700">Soochna Setu - Digital Welfare Portal</h2>
              <div className="h-1 w-32 bg-gov-orange mx-auto"></div>
              <h3 className="text-xl font-bold text-gov-green mt-4 underline underline-offset-8 decoration-2">Scheme Eligibility Certificate</h3>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
              <div className="space-y-4">
                <div>
                  <p className="text-gray-500 font-medium">Scheme Name</p>
                  <p className="text-lg font-bold text-gray-900">{certificate.schemeName}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-medium">Reference ID</p>
                  <p className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">#{certificate.refId}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-medium">Timestamp</p>
                  <p className="font-semibold text-gray-800">{new Date(certificate.timestamp).toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-500 font-medium">Verification Source</p>
                  <p className="font-bold text-gray-900 flex items-center">
                    {certificate.verificationSource}
                    <CheckCircle size={14} className="ml-1 text-gov-green" />
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 font-medium">Verification Status</p>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase border border-green-200">
                    {certificate.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm font-bold text-gray-900 mb-3">Verified Documents List:</p>
              <div className="grid grid-cols-2 gap-2">
                {certificate.verifiedDocuments?.map((doc, idx) => (
                  <div key={idx} className="flex items-center text-xs bg-gray-50 p-2 rounded border border-gray-200">
                    <CheckCircle size={12} className="text-gov-green mr-2" />
                    <span className="font-medium text-gray-700">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Blockchain Verification Section */}
            {certificate.blockchain && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                    <Shield className="mr-2 text-blue-600" size={20} />
                    Blockchain Verification
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 font-medium mb-1">Network</p>
                      <p className="font-bold text-gray-900">{certificate.blockchain.network}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-medium mb-1">Status</p>
                      <p className={`font-bold ${certificate.blockchain.anchored ? 'text-green-600' : 'text-red-600'}`}>
                        {certificate.blockchain.anchored ? '✓ Anchored' : '✗ Not Anchored'}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-600 font-medium mb-1">Transaction Hash</p>
                      <div className="bg-white p-2 rounded border border-gray-200 break-all">
                        <p className="font-mono text-xs text-gray-800">{certificate.blockchain.txHash}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* QR Code Section */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-1">Scan to Verify</h4>
                  <p className="text-xs text-gray-500">Verify this certificate on blockchain</p>
                </div>
                <div className="bg-white p-3 rounded-lg border-2 border-gray-200">
                  <QRCodeSVG
                    value={verificationUrl}
                    size={100}
                    level="H"
                    includeMargin={false}
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center font-mono break-all">
                {verificationUrl}
              </p>
            </div>

            <div className="mt-12 text-center text-[10px] text-gray-400 italic">
              * This is a sandbox prototype generated for demonstration purposes. No real government claims are made.
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t flex flex-wrap gap-4 justify-between items-center">
          <div className="text-sm text-gray-500 italic">
            Sandbox Prototype • Not for Official Use
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center btn-primary px-6 py-2 rounded-xl font-bold"
            >
              <Download size={18} className="mr-2" />
              Download PDF
            </button>
            <button className="flex items-center btn-secondary px-6 py-2 rounded-xl font-bold">
              <Share2 size={18} className="mr-2" />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePreview;
