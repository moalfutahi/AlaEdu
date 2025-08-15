import React, { useState } from 'react';
import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import CompanyOverview from './components/CompanyOverview';
import WhyCyprus from './components/WhyCyprus';
import Specializations from './components/Specializations';
import RegistrationSteps from './components/RegistrationSteps'; 
import FAQ from './components/FAQ'; 
import ClosingPhrase from './components/ClosingPhrase';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import FAQPage from './pages/FAQPage';
import UniversitiesPage from './pages/UniversitiesPage';
import TeamPage from './pages/TeamPage';
import PartnershipPage from './pages/PartnershipPage';

// Lazy load the SpecializationsPage
const SpecializationsPage = React.lazy(() => import('./pages/SpecializationsPage'));

function App() {
  const [language, setLanguage] = useState<'ar' | 'en' | 'tr'>('ar');
  const [isLoading, setIsLoading] = useState(true);

  const handleLanguageChange = (lang: 'ar' | 'en' | 'tr') => {
    setLanguage(lang);
  };

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  // Always use dark mode
  const isDarkMode = true;

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-500 ${language === 'ar' ? 'rtl' : 'ltr'} dark`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {isLoading ? (
          <div className="min-h-screen bg-slate-900 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <img 
                src="/logo.jpeg" 
                alt="Alaa Educational" 
                className="h-32 w-auto mb-8 animate-pulse"
              />
              <div className="flex space-x-3">
                <div className="w-4 h-4 bg-gold-500 rounded-full animate-bounce"></div>
                <div className="w-4 h-4 bg-navy-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-4 h-4 bg-gold-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
              <div className="mt-4 text-white text-xl">
                {language === 'ar' ? 'جاري التحميل...' : language === 'en' ? 'Loading...' : 'Yükleniyor...'}
              </div>
            </div>
          </div>
        ) : (
          <div className="dark:bg-slate-900 dark:text-white transition-colors duration-500">
            <Header language={language} onLanguageChange={handleLanguageChange} />
            
            <Suspense fallback={
              <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <div className="text-white text-xl">
                  {language === 'ar' ? 'جاري التحميل...' : language === 'en' ? 'Loading...' : 'Yükleniyor...'}
                </div>
              </div>
            }>
              <Routes>
                <Route path="/" element={
                  <>
                    <Hero language={language} />
                    <AboutUs language={language} />
                    <WhyChooseUs language={language} />
                    <CompanyOverview language={language} />
                    <WhyCyprus language={language} />
                    <Specializations language={language} /> 
                    <RegistrationSteps language={language} />
                    <ClosingPhrase language={language} />
                    <Contact language={language} />
                  </>
                } />
                <Route path="/faq" element={<FAQPage language={language} />} />
                <Route path="/universities" element={<UniversitiesPage language={language} />} />
                <Route path="/specializations" element={<SpecializationsPage language={language} />} />
                <Route path="/team" element={<TeamPage language={language} />} />
                <Route path="/contact" element={<Contact language={language} />} />
                <Route path="/partnership" element={<PartnershipPage language={language} />} />
              </Routes>
            </Suspense>
            
            <Footer language={language} />
            <FloatingButtons isDarkMode={isDarkMode} language={language} />
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;