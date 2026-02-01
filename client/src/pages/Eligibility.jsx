import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEligibility } from '../context/EligibilityContext';
import { Shield, Loader2, ChevronRight } from 'lucide-react';

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh'
];

const Eligibility = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { checkEligibility, loading } = useEligibility();

  const [formData, setFormData] = useState({
    state: '',
    age: '',
    gender: '',
    category: '',
    incomeSlab: '',
    occupation: '',
    disability: false,
    minority: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.state) newErrors.state = 'Please select your state';
    if (!formData.age || formData.age < 1 || formData.age > 120) newErrors.age = 'Please enter valid age';
    if (!formData.gender) newErrors.gender = 'Please select gender';
    if (!formData.category) newErrors.category = 'Please select category';
    if (!formData.incomeSlab) newErrors.incomeSlab = 'Please select income slab';
    if (!formData.occupation) newErrors.occupation = 'Please select occupation';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await checkEligibility(formData);
      navigate('/results');
    } catch (error) {
      console.error('Error checking eligibility:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 size={48} className="text-gov-blue animate-spin mb-4" />
        <p className="text-lg text-gray-600">{t('eligibility.checking')}</p>
      </div>
    );
  }

  return (
    <div className="py-8 bg-gov-light min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gov-blue mb-2">{t('eligibility.title')}</h1>
          <p className="text-gray-600">{t('eligibility.subtitle')}</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.state')} <span className="text-red-500">*</span>
              </label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={`select-field ${errors.state ? 'border-red-500' : ''}`}
              >
                <option value="">{t('eligibility.selectState')}</option>
                {STATES.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.age')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="age"
                min="1"
                max="120"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                className={`input-field ${errors.age ? 'border-red-500' : ''}`}
              />
              {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.gender')} <span className="text-red-500">*</span>
              </label>
              <div className="flex space-x-4">
                {[
                  { value: 'male', label: t('eligibility.male') },
                  { value: 'female', label: t('eligibility.female') },
                  { value: 'other', label: t('eligibility.other') }
                ].map(opt => (
                  <label key={opt.value} className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value={opt.value}
                      checked={formData.gender === opt.value}
                      onChange={handleChange}
                      className="w-4 h-4 text-gov-blue"
                    />
                    <span className="ml-2 text-gray-700">{opt.label}</span>
                  </label>
                ))}
              </div>
              {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.category')} <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`select-field ${errors.category ? 'border-red-500' : ''}`}
              >
                <option value="">{t('eligibility.selectCategory')}</option>
                <option value="General">{t('eligibility.general')}</option>
                <option value="SC">{t('eligibility.sc')}</option>
                <option value="ST">{t('eligibility.st')}</option>
                <option value="OBC">{t('eligibility.obc')}</option>
                <option value="EWS">{t('eligibility.ews')}</option>
              </select>
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>

            {/* Income Slab */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.income')} <span className="text-red-500">*</span>
              </label>
              <select
                name="incomeSlab"
                value={formData.incomeSlab}
                onChange={handleChange}
                className={`select-field ${errors.incomeSlab ? 'border-red-500' : ''}`}
              >
                <option value="">{t('eligibility.selectIncome')}</option>
                <option value="below-1l">{t('eligibility.below1l')}</option>
                <option value="1l-2.5l">{t('eligibility.1l25l')}</option>
                <option value="2.5l-5l">{t('eligibility.25l5l')}</option>
                <option value="5l-8l">{t('eligibility.5l8l')}</option>
                <option value="above-8l">{t('eligibility.above8l')}</option>
              </select>
              {errors.incomeSlab && <p className="text-red-500 text-sm mt-1">{errors.incomeSlab}</p>}
            </div>

            {/* Occupation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.occupation')} <span className="text-red-500">*</span>
              </label>
              <select
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                className={`select-field ${errors.occupation ? 'border-red-500' : ''}`}
              >
                <option value="">{t('eligibility.selectOccupation')}</option>
                <option value="student">{t('eligibility.student')}</option>
                <option value="farmer">{t('eligibility.farmer')}</option>
                <option value="employed">{t('eligibility.employed')}</option>
                <option value="self-employed">{t('eligibility.selfEmployed')}</option>
                <option value="unemployed">{t('eligibility.unemployed')}</option>
                <option value="senior-citizen">{t('eligibility.seniorCitizen')}</option>
              </select>
              {errors.occupation && <p className="text-red-500 text-sm mt-1">{errors.occupation}</p>}
            </div>

            {/* Disability */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.disability')}
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="disability"
                    checked={formData.disability === true}
                    onChange={() => setFormData(prev => ({ ...prev, disability: true }))}
                    className="w-4 h-4 text-gov-blue"
                  />
                  <span className="ml-2 text-gray-700">{t('eligibility.yes')}</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="disability"
                    checked={formData.disability === false}
                    onChange={() => setFormData(prev => ({ ...prev, disability: false }))}
                    className="w-4 h-4 text-gov-blue"
                  />
                  <span className="ml-2 text-gray-700">{t('eligibility.no')}</span>
                </label>
              </div>
            </div>

            {/* Minority */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('eligibility.minority')}
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="minority"
                    checked={formData.minority === true}
                    onChange={() => setFormData(prev => ({ ...prev, minority: true }))}
                    className="w-4 h-4 text-gov-blue"
                  />
                  <span className="ml-2 text-gray-700">{t('eligibility.yes')}</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="minority"
                    checked={formData.minority === false}
                    onChange={() => setFormData(prev => ({ ...prev, minority: false }))}
                    className="w-4 h-4 text-gov-blue"
                  />
                  <span className="ml-2 text-gray-700">{t('eligibility.no')}</span>
                </label>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
              <Shield size={20} className="text-gov-blue mt-0.5 mr-3 flex-shrink-0" />
              <p className="text-sm text-gray-600">{t('eligibility.privacy')}</p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-secondary text-lg py-4 flex items-center justify-center"
            >
              {t('eligibility.checkEligibility')}
              <ChevronRight size={20} className="ml-2" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Eligibility;
