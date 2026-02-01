import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Search, FileCheck, BookOpen, Shield, Users, Building2, 
  Stethoscope, GraduationCap, Tractor, Home as HomeIcon,
  ArrowRight, CheckCircle
} from 'lucide-react';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/results?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const features = [
    { icon: Search, title: t('hero.features.personalized'), desc: 'Get schemes based on your profile' },
    { icon: FileCheck, title: t('hero.features.transparent'), desc: 'Know exactly why you qualify' },
    { icon: BookOpen, title: t('hero.features.guidance'), desc: 'Clear application instructions' }
  ];

  const categories = [
    { icon: Tractor, name: 'Agriculture', color: 'bg-green-100 text-green-700' },
    { icon: GraduationCap, name: 'Education', color: 'bg-blue-100 text-blue-700' },
    { icon: Stethoscope, name: 'Healthcare', color: 'bg-red-100 text-red-700' },
    { icon: HomeIcon, name: 'Housing', color: 'bg-purple-100 text-purple-700' },
    { icon: Users, name: 'Social Welfare', color: 'bg-orange-100 text-orange-700' },
    { icon: Building2, name: 'Business', color: 'bg-indigo-100 text-indigo-700' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-pattern py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-gov-orange/10 text-gov-orange rounded-full text-sm font-medium mb-6">
                <Shield size={16} className="mr-2" />
                100% Secure & Private
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gov-blue mb-6 leading-tight">
                {t('hero.title')}
              </h1>
              
              <p className="text-lg text-gray-600 mb-8">
                {t('hero.subtitle')}
              </p>
              
              <div className="mb-8">
                <form onSubmit={handleSearch} className="relative max-w-md">
                  <input
                    type="text"
                    placeholder="Search schemes by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gov-blue/20 focus:border-gov-blue focus:outline-none shadow-sm transition-all"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-gov-blue text-white p-2 rounded-lg hover:bg-gov-blue-dark transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </form>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/eligibility" className="btn-secondary text-lg px-8 py-4 flex items-center justify-center">
                  {t('hero.cta')}
                  <ArrowRight size={20} className="ml-2" />
                </Link>
              </div>

              <div className="mt-8 flex items-center space-x-6 text-sm text-gray-500">
                <span className="flex items-center">
                  <CheckCircle size={16} className="text-gov-green mr-1" />
                  No Login Required
                </span>
                <span className="flex items-center">
                  <CheckCircle size={16} className="text-gov-green mr-1" />
                  10+ Schemes
                </span>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-gov-blue/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-gov-orange/10 rounded-full blur-3xl"></div>
                
                <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                   
                  <img src="src/assets/img.png" alt="Hero Illustration" className="w-full h-auto" />

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gov-blue mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple, transparent, and designed to help you access government benefits easily
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-gov-blue/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={32} className="text-gov-blue" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gov-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gov-blue mb-4">Scheme Categories</h2>
            <p className="text-gray-600">Explore schemes across various sectors</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className={`w-14 h-14 ${cat.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <cat.icon size={28} />
                </div>
                <span className="font-medium text-gray-700">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gov-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Find Your Eligible Schemes?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Answer a few simple questions and discover government benefits you may qualify for.
          </p>
          <Link to="/eligibility" className="inline-flex items-center bg-white text-gov-blue px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            Start Eligibility Check
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
