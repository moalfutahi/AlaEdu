import React, { useState } from 'react';
import { Target, Eye, Users, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import GeometricBackground from './GeometricBackground';

interface AboutUsProps {
  language: 'ar' | 'en' | 'tr';
}

const AboutUs: React.FC<AboutUsProps> = ({ language }) => {
  const [activeSection, setActiveSection] = useState<'vision' | 'mission' | null>(null);

  const content = {
    ar: {
      title: 'من نحن',
      subtitle: 'رؤيتنا ورسالتنا',
      visionTitle: 'الرؤية',
      vision: 'أن نكون المحطة الأولى للطالب للتسجيل في أقوى الجامعات في تركيا وقبرص التركية، ونسعى لتقديم استشارة تعليمية شاملة تلتزم بالشفافية التامة وتقدم المعلومات بوضوح ومصداقية.',
      missionTitle: 'الرسالة',
      mission: 'نبني حلقة وصل بين الطلاب وأقوى الجامعات المعتمدة في قبرص التركية ولا نقف عند تقديم الخدمات بل نكون الصاحب لطريق الأمل والعمل. نؤمن بأن العلم هو المفتاح لتحقيق الطموحات وبناء القدرات وتمكين الكفاءات.',
      visionDetails: [
        'تقديم استشارة تعليمية مجانية وشاملة',
        'ضمان الشفافية التامة في جميع التعاملات',
        'توفير معلومات دقيقة وموثوقة',
        'الوصول إلى أقوى الجامعات المعتمدة'
      ],
      missionDetails: [
        'بناء شراكات قوية مع الجامعات المعتمدة',
        'مرافقة الطلاب في رحلتهم الأكاديمية',
        'تمكين الطلاب من تحقيق طموحاتهم',
        'تطوير القدرات والكفاءات الأكاديمية'
      ],
      clickToExpand: 'اضغط للمزيد',
      clickToCollapse: 'اضغط لإخفاء'
    },
    en: {
      title: 'About Us',
      subtitle: 'Our Vision and Mission',
      visionTitle: 'Vision',
      vision: 'To be the first stop for students to register at the strongest universities in Turkey and Northern Cyprus, and we strive to provide comprehensive educational consultation that commits to complete transparency and provides information clearly and credibly.',
      missionTitle: 'Mission',
      mission: 'We build a link between students and the strongest accredited universities in Northern Cyprus and do not stop at providing services but become the companion on the path of hope and work. We believe that knowledge is the key to achieving ambitions, building capabilities, and empowering competencies.',
      visionDetails: [
        'Provide free and comprehensive educational consultation',
        'Ensure complete transparency in all dealings',
        'Provide accurate and reliable information',
        'Access to the strongest accredited universities'
      ],
      missionDetails: [
        'Build strong partnerships with accredited universities',
        'Accompany students on their academic journey',
        'Enable students to achieve their ambitions',
        'Develop academic capabilities and competencies'
      ],
      clickToExpand: 'Click for more',
      clickToCollapse: 'Click to hide'
    },
    tr: {
      title: 'Hakkımızda',
      subtitle: 'Vizyonumuz ve Misyonumuz',
      visionTitle: 'Vizyon',
      vision: 'Türkiye ve Kuzey Kıbrıs\'taki en güçlü üniversitelere kayıt olmak için öğrencilerin ilk durağı olmak ve tam şeffaflığa bağlı kalarak bilgileri açık ve güvenilir bir şekilde sunan kapsamlı eğitim danışmanlığı sağlamaya çalışıyoruz.',
      missionTitle: 'Misyon',
      mission: 'Öğrenciler ile Kuzey Kıbrıs\'taki en güçlü akredite üniversiteler arasında bir bağlantı kuruyoruz ve sadece hizmet sunmakla kalmayıp umut ve çalışma yolunda arkadaş oluyoruz. Bilginin hedeflere ulaşmanın, yetenekleri geliştirmenin ve yetkinlikleri güçlendirmenin anahtarı olduğuna inanıyoruz.',
      visionDetails: [
        'Ücretsiz ve kapsamlı eğitim danışmanlığı sağlamak',
        'Tüm işlemlerde tam şeffaflığı garanti etmek',
        'Doğru ve güvenilir bilgi sağlamak',
        'En güçlü akredite üniversitelere erişim'
      ],
      missionDetails: [
        'Akredite üniversitelerle güçlü ortaklıklar kurmak',
        'Öğrencileri akademik yolculuklarında eşlik etmek',
        'Öğrencilerin hedeflerine ulaşmalarını sağlamak',
        'Akademik yetenekleri ve yetkinlikleri geliştirmek'
      ],
      clickToExpand: 'Daha fazlası için tıklayın',
      clickToCollapse: 'Gizlemek için tıklayın'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const handleSectionClick = (section: 'vision' | 'mission') => {
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <section id="about" className="py-16 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 transition-colors duration-500 overflow-hidden relative">
      <GeometricBackground />
      
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-in" delay={200}>
          <div className="text-center mb-12 relative">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-r from-navy-600 to-gold-500 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-white relative z-10">{t.title}</h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-navy-600 to-gold-500 dark:from-navy-400 dark:to-gold-400 mx-auto mb-6 rounded-full"></div>
            <h3 className="text-lg md:text-xl font-semibold text-navy-600 dark:text-gold-400 mb-4">{t.subtitle}</h3>
          </div>
        </AnimatedSection>

        {/* Vision and Mission Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Vision Card */}
          <AnimatedSection animation="slide-right" delay={400}>
            <div 
              className="group bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md dark:shadow-slate-900/50 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1 relative overflow-hidden cursor-pointer h-full"
              onClick={() => handleSectionClick('vision')}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-navy-500 to-navy-600"></div>
              <div className={`absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 transition-opacity duration-500 ${activeSection === 'vision' ? 'opacity-100' : 'opacity-0'}`}></div>
              
              <div className="relative z-10">
                <div className="text-center mb-4">
                  <div className={`bg-navy-100 dark:bg-navy-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${activeSection === 'vision' ? 'transform scale-110 rotate-12 bg-gradient-to-r from-navy-500 to-navy-600' : ''}`}>
                    <Target className={`w-8 h-8 text-navy-600 dark:text-navy-400 transition-colors duration-500 ${activeSection === 'vision' ? 'text-white' : ''}`} />
                  </div> 
                  <h3 className={`text-lg font-bold text-slate-800 dark:text-white transition-colors duration-300 ${activeSection === 'vision' ? 'text-navy-600 dark:text-gold-400' : ''} mb-2`}>
                    {language === 'ar' ? t.visionTitle : 
                     language === 'en' ? 'Vision' : 
                     'Vizyon'}
                  </h3>
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-300 text-center leading-relaxed mb-4">{t.vision}</p>
                
                {/* Expand/Collapse Indicator */}
                <div className="text-center mb-4">
                  <div className={`inline-flex items-center space-x-2 text-xs font-medium text-navy-600 dark:text-gold-400 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <span>{activeSection === 'vision' ? t.clickToCollapse : t.clickToExpand}</span>
                    {activeSection === 'vision' ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
                
                {/* Expanded Content */}
                <div className={`overflow-hidden transition-all duration-500 ${
                  activeSection === 'vision' ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="bg-gradient-to-r from-navy-50 to-navy-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4">
                    <h4 className="text-base font-bold text-navy-800 dark:text-white mb-4 text-center">
                      {language === 'ar' ? 'تفاصيل الرؤية' : 
                       language === 'en' ? 'Vision Details' : 
                       'Vizyon Detayları'}
                    </h4>
                    <div className="space-y-3">
                      {t.visionDetails.map((detail, index) => (
                        <div key={index} className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                          <div className="w-2 h-2 bg-navy-600 dark:bg-gold-400 rounded-full"></div>
                          <span className="text-slate-700 dark:text-slate-300 text-sm">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Mission Card */}
          <AnimatedSection animation="slide-left" delay={600}>
            <div 
              className="group bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md dark:shadow-slate-900/50 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-1 relative overflow-hidden cursor-pointer h-full"
              onClick={() => handleSectionClick('mission')}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500 to-amber-600"></div>
              <div className={`absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 transition-opacity duration-500 ${activeSection === 'mission' ? 'opacity-100' : 'opacity-0'}`}></div>
              
              <div className="relative z-10">
                <div className="text-center mb-4">
                  <div className={`bg-gold-100 dark:bg-gold-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${activeSection === 'mission' ? 'transform scale-110 rotate-12 bg-gradient-to-r from-gold-500 to-amber-600' : ''}`}>
                    <Eye className={`w-8 h-8 text-gold-600 dark:text-gold-400 transition-colors duration-500 ${activeSection === 'mission' ? 'text-white' : ''}`} />
                  </div> 
                  <h3 className={`text-lg font-bold text-slate-800 dark:text-white transition-colors duration-300 ${activeSection === 'mission' ? 'text-gold-600 dark:text-gold-400' : ''} mb-2`}>
                    {language === 'ar' ? t.missionTitle : 
                     language === 'en' ? 'Mission' : 
                     'Misyon'}
                  </h3>
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-300 text-center leading-relaxed mb-4">{t.mission}</p>
                
                {/* Expand/Collapse Indicator */}
                <div className="text-center mb-4">
                  <div className={`inline-flex items-center space-x-2 text-xs font-medium text-gold-600 dark:text-gold-400 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <span>{activeSection === 'mission' ? t.clickToCollapse : t.clickToExpand}</span>
                    {activeSection === 'mission' ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
                
                {/* Expanded Content */}
                <div className={`overflow-hidden transition-all duration-500 ${
                  activeSection === 'mission' ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="bg-gradient-to-r from-gold-50 to-amber-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4">
                    <h4 className="text-base font-bold text-slate-800 dark:text-white mb-4 text-center">
                      {language === 'ar' ? 'تفاصيل الرسالة' : 
                       language === 'en' ? 'Mission Details' : 
                       'Misyon Detayları'}
                    </h4>
                    <div className="space-y-3">
                      {t.missionDetails.map((detail, index) => (
                        <div key={index} className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                          <div className="w-2 h-2 bg-gold-600 dark:bg-gold-400 rounded-full"></div>
                          <span className="text-slate-700 dark:text-slate-300 text-sm">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Team Image Section */}
        <AnimatedSection animation="scale-in" delay={800}>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md dark:shadow-slate-900/50 relative overflow-hidden">
            {/* Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 animate-pulse"></div>
            
            <div className="relative z-10">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="relative">
                  <div className="team-image-frame">
                    <img 
                      src="https://images.pexels.com/photos/7096/people-woman-coffee-meeting.jpg?auto=compress&cs=tinysrgb&w=800" 
                      alt="Our team" 
                      className="w-full h-64 object-cover shadow-md transition-transform duration-500"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                    {language === 'ar' ? 'فريقنا المتخصص' : 
                     language === 'en' ? 'Our Specialized Team' : 
                     'Uzman Ekibimiz'}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                    {language === 'ar' 
                      ? 'فريقنا المكون من استشاريين تعليميين متخصصين متحمسون وملتزمون في تقديم الأفضل للطالب، يجمعوا بين الخبرة والشغف ويسعوا لمساعدته في رحلته الأكاديمية.'
                      : language === 'en'
                      ? 'Our team of specialized educational consultants is passionate and committed to providing the best for students, combining expertise and passion to help them in their academic journey.'
                      : 'Uzman eğitim danışmanlarından oluşan ekibimiz, öğrencilere en iyisini sunmak için tutkulu ve kararlıdır, uzmanlık ve tutkuyu birleştirerek akademik yolculuklarında onlara yardım eder.'}
                  </p>
                  <div className="space-y-3">
                    {(language === 'ar' 
                      ? ['تسجيل في أفضل الجامعات', 'توفير السكن الجامعي', 'استقبال من المطار', 'استخراج الإقامة']
                      : language === 'en'
                      ? ['Registration at top universities', 'University accommodation', 'Airport reception', 'Residence permit processing']
                      : ['En iyi üniversitelere kayıt', 'Üniversite konaklama', 'Havaalanı karşılama', 'Oturma izni işlemleri']
                    ).map((service, index) => (
                      <div key={index} className={`flex items-center space-x-3 p-2 rounded-lg bg-gradient-to-r from-navy-50 to-gold-50 dark:from-navy-800/50 dark:to-gold-900/20 hover:shadow-sm transition-all duration-300 ${isRTL ? 'space-x-reverse' : ''}`}>
                        <div className="w-2 h-2 bg-navy-600 dark:bg-gold-400 rounded-full"></div>
                        <span className="text-slate-700 dark:text-slate-300 text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutUs;