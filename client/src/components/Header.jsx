import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, LogOut, BookmarkCheck, Globe } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const { t, i18n } = useTranslation();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'ta', name: 'தமிழ்' }
  ];

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setLangMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm border-b-4 border-gov-orange sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gov-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">SS</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gov-blue">{t('appName')}</h1>
              <p className="text-xs text-gray-500 hidden sm:block">{t('tagline')}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link to="/" className="text-gray-700 hover:text-gov-blue px-3 py-2 font-medium">
              {t('nav.home')}
            </Link>
            
            {isAuthenticated && (
              <Link to="/dashboard" className="text-gray-700 hover:text-gov-blue px-3 py-2 font-medium flex items-center">
                <BookmarkCheck size={18} className="mr-1" />
                {t('nav.savedSchemes')}
              </Link>
            )}

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1 px-3 py-2 text-gray-700 hover:text-gov-blue"
              >
                <Globe size={18} />
                <span>{languages.find(l => l.code === i18n.language)?.name || 'English'}</span>
              </button>
              
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white border rounded-lg shadow-lg py-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
                        i18n.language === lang.code ? 'text-gov-blue font-medium' : 'text-gray-700'
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 flex items-center">
                  <User size={16} className="mr-1" />
                  {user?.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-700 hover:text-gov-red px-3 py-2"
                >
                  <LogOut size={18} className="mr-1" />
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="btn-outline text-sm py-2 px-4">
                  {t('nav.login')}
                </Link>
                <Link to="/signup" className="btn-primary text-sm py-2 px-4">
                  {t('nav.signup')}
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                {t('nav.home')}
              </Link>
              
              {isAuthenticated && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-gray-700 hover:bg-gray-100 rounded flex items-center"
                >
                  <BookmarkCheck size={18} className="mr-2" />
                  {t('nav.savedSchemes')}
                </Link>
              )}

              <div className="px-3 py-2">
                <p className="text-sm text-gray-500 mb-2">Language</p>
                <div className="flex space-x-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setMobileMenuOpen(false);
                      }}
                      className={`px-3 py-1 rounded text-sm ${
                        i18n.language === lang.code
                          ? 'bg-gov-blue text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-2 mt-2">
                {isAuthenticated ? (
                  <>
                    <p className="px-3 py-2 text-sm text-gray-600">{user?.email}</p>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-gov-red hover:bg-gray-100 rounded flex items-center"
                    >
                      <LogOut size={18} className="mr-2" />
                      {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <div className="flex space-x-2 px-3">
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center btn-outline py-2"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center btn-primary py-2"
                    >
                      {t('nav.signup')}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
