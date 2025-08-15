import React, { useState } from 'react';
import { ArrowRight, Star, Users, Award, Globe } from 'lucide-react';
import GeometricBackground from './GeometricBackground';
import AnimatedSection from './AnimatedSection';
import ApplicationModal from './ApplicationModal';

interface HeroProps {
  language: 'ar' | 'en' | 'tr';
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [applicationType, setApplicationType] = useState<'student' | 'representative'>('student');

  const content = {
    ar: {
      companyName: 'علاء للاستشارات التعليمية',
      catchPhrase: 'جسرك للتعليم القوي ولمستقبل مهني دولياً',
      slogan: 'نحن رفيق السفر ورحلة البحث عن المعرفة والتعلم',
      description: 'هنا بداية تحقيق حلم الدراسة في الجامعات الرائدة. علاء الوكالة الرسمية للدراسة في جامعات تركيا وقبرص التركية ثقة وإنجاز وسرعة.',
      secureScholarship: 'منحة آمنة',
      browse: 'تصفح الجامعات',
      students: 'طالب مسجل',
      universities: 'جامعة معتمدة',
      guarantee: 'ضمان القبول',
      startJourney: 'ابدأ رحلتك الأكاديمية اليوم',
      joinThousands: 'انضم إلى آلاف الطلاب الذين حققوا أحلامهم الأكاديمية معنا',
      guaranteedAdmission: '✓ قبول مضمون',
      scholarships: '✓ منح دراسية',
      fullSupport: '✓ دعم شامل'
    },
    en: {
      companyName: 'Alaa Educational Consultancy',
      catchPhrase: 'Your Bridge to Quality Education and International Professional Future',
      slogan: 'We are your travel companion on the journey of seeking knowledge and learning',
      description: 'Here begins the realization of your dream to study at leading universities. Alaa is the official agency for studying at universities in Turkey and Northern Cyprus - trust, achievement, and speed.',
      secureScholarship: 'Secure Scholarship',
      browse: 'Browse Universities',
      students: 'Registered Students',
      universities: 'Accredited Universities',
      guarantee: 'Admission Guarantee',
      startJourney: 'Start Your Academic Journey Today',
      joinThousands: 'Join thousands of students who have achieved their academic dreams with us',
      guaranteedAdmission: '✓ Guaranteed Admission',
      scholarships: '✓ Scholarships',
      fullSupport: '✓ Full Support'
    },
    tr: {
      companyName: 'Alaa Eğitim Danışmanlığı',
      catchPhrase: 'Kaliteli Eğitime ve Uluslararası Mesleki Geleceğe Köprünüz',
      slogan: 'Bilgi ve öğrenme arayışı yolculuğunda seyahat arkadaşınızız',
      description: 'Önde gelen üniversitelerde okuma hayalinizi gerçekleştirmenin başlangıcı burada. Alaa, Türkiye ve Kuzey Kıbrıs üniversitelerinde eğitim için resmi ajans - güven, başarı ve hız.',
      secureScholarship: 'Güvenli Burs',
      browse: 'Üniversiteleri İncele',
      students: 'Kayıtlı Öğrenci',
      universities: 'Akredite Üniversite',
      guarantee: 'Kabul Garantisi',
      startJourney: 'Akademik Yolculuğunuzu Bugün Başlatın',
      joinThousands: 'Bizimle akademik hayallerini gerçekleştiren binlerce öğrenciye katılın',
      guaranteedAdmission: '✓ Garantili Kabul',
      scholarships: '✓ Burslar',
      fullSupport: '✓ Tam Destek'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const scrollToUniversities = () => {
    const universitiesSection = document.getElementById('universities');
    if (universitiesSection) {
      universitiesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="home" className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900 overflow-hidden transition-colors duration-500">
        <GeometricBackground />
        
        <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'}`}>
              {/* Company Logo */}
              <AnimatedSection animation="fade-in" delay={200}>
                <div className="flex justify-center lg:justify-start mb-8">
                  <img 
                    src="/logo.jpeg" 
                    alt="Alaa Educational" 
                    className="h-32 w-auto hover:scale-105 transition-transform duration-300 drop-shadow-2xl" 
                  />
                </div>
              </AnimatedSection>
              
              {/* Company Name */}
              <AnimatedSection animation="slide-up" delay={400}>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-3 leading-tight">
                  {t.companyName}
                </h1>
              </AnimatedSection>
              
              {/* Catch Phrase */}
              <AnimatedSection animation="slide-up" delay={600}>
                <h2 className="text-xl lg:text-2xl font-bold text-navy-600 dark:text-gold-400 mb-4 leading-tight gold-gradient-text">
                  {t.catchPhrase}
                </h2>
              </AnimatedSection>
              
              {/* Slogan */}
              <AnimatedSection animation="slide-up" delay={800}>
                <p className="text-base lg:text-lg text-slate-600 dark:text-slate-300 mb-4 leading-relaxed font-medium italic">
                  {t.slogan}
                </p>
              </AnimatedSection>
              
              {/* Description */}
              <AnimatedSection animation="slide-up" delay={1000}>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {t.description}
                </p>
              </AnimatedSection>
              
              {/* Action Buttons */}
              <AnimatedSection animation="slide-up" delay={1200}>
                <div className={`flex flex-col sm:flex-row gap-4 ${isRTL ? 'justify-center lg:justify-end' : 'justify-center lg:justify-start'} mb-12`}>
                  <button 
                    onClick={() => {
                      setApplicationType('student');
                      setIsApplicationModalOpen(true);
                    }}
                    className="bg-gradient-to-r from-navy-600 to-indigo-700 text-white px-6 py-3 rounded-full hover:from-navy-700 hover:to-indigo-800 transition-all duration-300 font-semibold text-sm shadow-md hover:shadow-lg transform hover:-translate-y-1 btn-animate hover-bounce"
                  >
                    {t.secureScholarship}
                    <ArrowRight className={`inline w-5 h-5 ${isRTL ? 'mr-2' : 'ml-2'}`} />
                  </button>
                  <button 
                    onClick={scrollToUniversities}
                    className="border border-gold-500 text-gold-500 dark:text-gold-400 dark:border-gold-400 px-6 py-3 rounded-full hover:bg-gold-500 hover:text-navy-900 dark:hover:bg-gold-400 dark:hover:text-slate-900 transition-all duration-300 font-semibold text-sm btn-animate"
                  >
                    {t.browse}
                  </button>
                </div>
              </AnimatedSection>
              
              {/* Statistics */}
              <AnimatedSection animation="slide-up" delay={1400}>
                <div className="grid grid-cols-3 gap-8 text-center">
                  <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 card-hover hover-lift">
                    <Users className="w-8 h-8 text-navy-600 dark:text-navy-400 mx-auto mb-2" />
                    <div className="text-lg font-bold text-slate-800 dark:text-white">400+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">{t.students}</div>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 card-hover hover-lift">
                    <Award className="w-8 h-8 text-gold-500 dark:text-gold-400 mx-auto mb-2" />
                    <div className="text-lg font-bold text-slate-800 dark:text-white">50+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      {language === 'ar' ? t.universities : 
                       language === 'en' ? 'Universities' : 
                       'Üniversite'}
                    </div>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 card-hover hover-lift">
                    <Globe className="w-8 h-8 text-navy-600 dark:text-navy-400 mx-auto mb-2" />
                    <div className="text-lg font-bold text-slate-800 dark:text-white">100%</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      {language === 'ar' ? t.guarantee : 
                       language === 'en' ? 'Admission Guarantee' : 
                       'Kabul Garantisi'}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
            
            {/* Right Side Content */}
            <AnimatedSection animation="slide-left" delay={1600}>
              <div className="relative">
                <div className="relative z-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 card-hover">
                  <img 
                    src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Students studying" 
                    className="w-full h-96 object-cover rounded-2xl mb-6 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">{t.startJourney}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6">{t.joinThousands}</p>
                    <div className={`flex items-center justify-center space-x-4 text-sm text-slate-500 dark:text-slate-400 ${isRTL ? 'space-x-reverse' : ''}`}>
                      <span className="hover:text-green-500 transition-colors duration-300">{t.guaranteedAdmission}</span>
                      <span className="hover:text-blue-500 transition-colors duration-300">{t.scholarships}</span>
                      <span className="hover:text-purple-500 transition-colors duration-300">{t.fullSupport}</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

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

export default Hero;