import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Phone, Mail, Languages, Shield } from 'lucide-react';
import ApplicationModal from './ApplicationModal';

interface HeaderProps {
  language: 'ar' | 'en' | 'tr';
  onLanguageChange: (lang: 'ar' | 'en' | 'tr') => void;
}

const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [applicationType, setApplicationType] = useState<'student' | 'representative'>('student');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  const isRTL = language === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMenuOpen(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const content = {
    ar: {
      home: 'الرئيسية',
      about: 'من نحن',
      universities: 'الجامعات',
      faq: 'الأسئلة الشائعة',
      contact: 'تواصل معنا',
      secureScholarship: 'منحة آمنة',
      phone: '+90 123 456 7890',
      languages: {
        ar: 'العربية',
        en: 'English',
        tr: 'Türkçe'
      }
    },
    en: {
      home: 'Home',
      about: 'About Us',
      universities: 'Universities',
      faq: 'FAQ',
      contact: 'Contact Us',
      secureScholarship: 'Secure Scholarship',
      phone: '+90 123 456 7890',
      languages: {
        ar: 'العربية',
        en: 'English',
        tr: 'Türkçe'
      }
    },
    tr: {
      home: 'Ana Sayfa',
      about: 'Hakkımızda',
      universities: 'Üniversiteler',
      faq: 'SSS',
      contact: 'İletişim',
      secureScholarship: 'Güvenli Burs',
      phone: '+90 123 456 7890',
      languages: {
        ar: 'العربية',
        en: 'English',
        tr: 'Türkçe'
      }
    }
  };

  const t = content[language];

  const handleLanguageSelect = (lang: 'ar' | 'en' | 'tr') => {
    onLanguageChange(lang);
    setIsLanguageDropdownOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 transform ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-24 md:h-28">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/#/">
                <img 
                  src="/logo.jpeg"
                  alt="Alaa Educational" 
                  className="h-16 md:h-18 lg:h-20 w-auto hover:scale-105 transition-transform duration-300 drop-shadow-xl" 
                />
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className={`hidden lg:flex items-center space-x-8 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
              <a href="/#/" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">{t.home}</a>
              <a href="/#/#about" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">
                {language === 'ar' ? t.about : language === 'en' ? 'About Us' : 'Hakkımızda'}
              </a>
              <a href="/#/team" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">
                {language === 'ar' ? 'فريقنا' : language === 'en' ? 'Our Team' : 'Ekibimiz'}
              </a>
              <a href="/#/universities" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">
                {language === 'ar' ? t.universities : language === 'en' ? 'Universities' : 'Üniversiteler'}
              </a>
              <a href="/#/partnership" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">
                {language === 'ar' ? 'الشراكات' : language === 'en' ? 'Partnerships' : 'Ortaklıklar'}
              </a>
              <a href="/#/faq" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">
                {language === 'ar' ? t.faq : language === 'en' ? 'FAQ' : 'SSS'}
              </a>
              <a href="/#/contact" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium text-sm">{t.contact}</a>
            </nav>

            {/* Desktop Actions */}
            <div className={`hidden lg:flex items-center space-x-4 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
              <div className={`flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 ${language === 'ar' ? 'space-x-reverse' : ''}`}>
                <Phone className="w-4 h-4" />
                <span>{t.phone}</span>
              </div>
              
              {/* Language Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                  className={`flex items-center ${isRTL ? 'space-x-reverse' : 'space-x-2'} bg-gradient-to-r from-navy-600 to-gold-500 text-white px-3 py-1.5 rounded-full hover:from-navy-700 hover:to-gold-600 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-xs`}
                >
                  <Languages className="w-4 h-4" />
                  <span className="font-medium">{t.languages[language]}</span>
                  <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                {isLanguageDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden z-50">
                    {Object.entries(t.languages).map(([lang, label]) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageSelect(lang as 'ar' | 'en' | 'tr')}
                        className={`w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-sm ${
                          language === lang 
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium' 
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => {
                  setApplicationType('student');
                  setIsApplicationModalOpen(true);
                }}
                className="flex items-center space-x-2 bg-gradient-to-r from-navy-600 to-indigo-700 text-white px-4 py-2 rounded-full hover:from-navy-700 hover:to-indigo-800 transition-all duration-300 font-medium transform hover:scale-105 shadow-md hover:shadow-lg text-xs"
              >
                <Shield className="w-4 h-4" />
                <span>{t.secureScholarship}</span>
              </button>
              
              <button 
                onClick={() => {
                  setApplicationType('representative');
                  setIsApplicationModalOpen(true);
                }}
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-600 text-navy-900 px-4 py-2 rounded-full hover:from-gold-600 hover:to-amber-700 transition-all duration-300 font-medium transform hover:scale-105 shadow-md hover:shadow-lg text-xs"
              >
                <span>كن ممثلاً</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-slate-700 dark:text-slate-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 py-4 transition-all duration-300">
              <nav className="flex flex-col space-y-4">
                <a href="/#/" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>{t.home}</a>
                <a href="/#/#about" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>
                  {language === 'ar' ? t.about : language === 'en' ? 'About Us' : 'Hakkımızda'}
                </a> 
                <a href="/#/team" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>
                  {language === 'ar' ? 'فريقنا' : language === 'en' ? 'Our Team' : 'Ekibimiz'}
                </a>
                <a href="/#/universities" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>
                  {language === 'ar' ? t.universities : language === 'en' ? 'Universities' : 'Üniversiteler'}
                </a>
                <a href="/#/partnership" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>
                  {language === 'ar' ? 'الشراكات' : language === 'en' ? 'Partnerships' : 'Ortaklıklar'}
                </a>
                <a href="/#/faq" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>
                  {language === 'ar' ? t.faq : language === 'en' ? 'FAQ' : 'SSS'}
                </a>
                <a href="/#/contact" className="text-slate-700 dark:text-slate-300 hover:text-navy-600 dark:hover:text-gold-400 transition-colors font-medium px-4 text-sm" onClick={() => setIsMenuOpen(false)}>{t.contact}</a>
                
                {/* Mobile Language Selection */}
                <div className="px-4">
                  <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">اللغة / Language / Dil:</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(t.languages).map(([lang, label]) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageSelect(lang as 'ar' | 'en' | 'tr')}
                        className={`px-3 py-2 rounded-full text-sm transition-all duration-300 ${
                          language === lang 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium' 
                            : 'bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Secure Scholarship Button */}
                <button 
                  onClick={() => {
                    setApplicationType('student');
                    setIsApplicationModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-full mx-4 hover:from-green-700 hover:to-blue-700 transition-all duration-300 font-medium text-sm justify-center"
                >
                  <Shield className="w-4 h-4" />
                  <span>{t.secureScholarship}</span>
                </button>
                
                <button 
                  onClick={() => {
                    setApplicationType('representative');
                    setIsApplicationModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full mx-4 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-medium text-sm justify-center"
                >
                  <span>كن ممثلاً</span>
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Application Modal */}
      <ApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={() => setIsApplicationModalOpen(false)}
        language={language}
        applicationType={applicationType}
      />
    </>
  );
};

export default Header;