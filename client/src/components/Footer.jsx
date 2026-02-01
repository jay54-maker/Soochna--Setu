import { useTranslation } from 'react-i18next';
import { Shield, Heart } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gov-blue text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-gov-blue font-bold">SS</span>
              </div>
              <span className="font-bold text-lg">{t('appName')}</span>
            </div>
            <p className="text-blue-200 text-sm">{t('tagline')}</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 flex items-center">
              <Shield size={18} className="mr-2" />
              {t('footer.privacy')}
            </h3>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li>No Aadhaar collected</li>
              <li>No data stored</li>
              <li>No external APIs</li>
              <li>Fully transparent</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/eligibility" className="hover:text-white">Check Eligibility</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-400 mt-8 pt-6">
          <p className="text-center text-blue-200 text-sm">
            {t('footer.disclaimer')}
          </p>
          <p className="text-center text-blue-300 text-xs mt-2 flex items-center justify-center">
            Made with <Heart size={14} className="mx-1 text-gov-orange" /> for Indian Citizens
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
