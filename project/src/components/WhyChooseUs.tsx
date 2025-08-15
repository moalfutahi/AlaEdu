import React, { useState, useEffect } from 'react';
import { CheckCircle, Users, Award, Globe, Heart, Shield, Zap, Star, Target } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import ApplicationModal from './ApplicationModal';

interface WhyChooseUsProps {
  language: 'ar' | 'en' | 'tr';
}

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ language }) => {
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const content = {
    ar: {
      title: 'لماذا وكالة علاء خيارك الأول والأفضل للدراسة في الخارج',
      subtitle: 'رحلتك الأكاديمية تبدأ معنا',
      description: 'تأسست علاء في 2023 لتكون مع الطالب خطوة بخطوة في الاختيار والتسجيل في جامعات تركيا وقبرص التركية المعتمدة وكواحدة من الشركات الرائدة لتقديم الخدمات الطلابية والاستشارية للطلاب.',
      features: [
        {
          title: 'استشارة مجانية',
          shortDesc: 'خدمة استشارية شاملة بدون رسوم',
          description: 'نقدم الاستشارة المجانية ونعمل على استخراج القبول الجامعي للطالب في أحدى أفضل الجامعات',
          highlights: ['استشارة مجانية 100%', 'خبراء متخصصون', 'متابعة شخصية']
        },
        {
          title: 'خدمة شاملة',
          shortDesc: 'نتولى جميع الإجراءات من الألف إلى الياء',
          description: 'نتولى إنجاز كافة الأمور المتعلقة بالطالب من تعميد وترجمة وثائق حتى الحجز الفندقي والسكن الجامعي',
          highlights: ['ترجمة وتعميد الوثائق', 'حجز السكن', 'الحجز الفندقي']
        },
        {
          title: 'استقبال في المطار',
          shortDesc: 'خدمة استقبال واستخراج الإقامة',
          description: 'نقوم باستقبال الطالب في المطار واستخراج الإقامة في قبرص التركية',
          highlights: ['استقبال مطار مجاني', 'مساعدة في الإقامة', 'توجيه ومرافقة']
        },
        {
          title: 'جامعات معتمدة',
          shortDesc: 'شراكات مع أفضل الجامعات المعتمدة',
          description: 'التسجيل في جامعات تركيا وقبرص التركية المعتمدة دولياً وعربياً',
          highlights: ['اعتماد دولي', 'اعتماد عربي', 'جودة تعليمية عالية']
        },
        {
          title: 'رفيق السفر',
          shortDesc: 'مرافقة مستمرة في رحلة التعلم',
          description: 'لسنا مجرد وكالة استشارات تعليمية. نحن رفيق السفر ورحلة البحث عن المعرفة والتعلم',
          highlights: ['مرافقة مستمرة', 'دعم أكاديمي', 'إرشاد مهني']
        },
        {
          title: 'ثقة وإنجاز',
          shortDesc: 'نجاحكم هو نجاحنا',
          description: 'تأسسنا على ثقة بأن نجاحنا وتطورنا يبدأ من نجاح الطالب وتفوقه الأكاديمي',
          highlights: ['سجل حافل بالنجاحات', 'ثقة الطلاب', 'التزام بالتميز']
        }
      ],
      bottomTitle: 'خدماتنا لا تتعدى التسجيل',
      bottomDescription: 'بل بتقديم الخدمة شاملة كاملة من أولى مراحل تقديم الخبرة التعليمية الاستشارية والقبول الجامعي حتى التخرج والتفوق الأكاديمي',
      startJourney: 'ابدأ رحلتك معنا',
      clickToExpand: 'اضغط للمزيد',
      clickToCollapse: 'اضغط لإخفاء'
    },
    en: {
      title: 'Why Alaa Agency is Your First and Best Choice for Studying Abroad',
      subtitle: 'Your Academic Journey Starts With Us',
      description: 'Alaa was established in 2023 to be with students step by step in choosing and registering at accredited universities in Turkey and Northern Cyprus, as one of the leading companies providing student and consulting services.',
      features: [
        {
          title: 'Free Consultation',
          shortDesc: 'Comprehensive consulting service at no cost',
          description: 'We provide free consultation and work to obtain university admission for students at one of the best universities',
          highlights: ['100% Free Consultation', 'Specialized Experts', 'Personal Follow-up']
        },
        {
          title: 'Comprehensive Service',
          shortDesc: 'We handle all procedures from A to Z',
          description: 'We handle all student-related matters from document authentication and translation to hotel booking and university accommodation',
          highlights: ['Document Translation & Authentication', 'Accommodation Booking', 'Hotel Reservations']
        },
        {
          title: 'Airport Reception',
          shortDesc: 'Reception service and residence permit processing',
          description: 'We receive students at the airport and process residence permits in Northern Cyprus',
          highlights: ['Free Airport Reception', 'Residence Assistance', 'Guidance & Accompaniment']
        },
        {
          title: 'Accredited Universities',
          shortDesc: 'Partnerships with the best accredited universities',
          description: 'Registration at internationally and regionally accredited universities in Turkey and Northern Cyprus',
          highlights: ['International Accreditation', 'Regional Accreditation', 'High Educational Quality']
        },
        {
          title: 'Travel Companion',
          shortDesc: 'Continuous accompaniment in the learning journey',
          description: 'We are not just an educational consulting agency. We are your travel companion on the journey of seeking knowledge and learning',
          highlights: ['Continuous Accompaniment', 'Academic Support', 'Career Guidance']
        },
        {
          title: 'Trust and Achievement',
          shortDesc: 'Your success is our success',
          description: 'We were founded on the belief that our success and development begins with student success and academic excellence',
          highlights: ['Track Record of Success', 'Student Trust', 'Commitment to Excellence']
        }
      ],
      bottomTitle: 'Our Services Go Beyond Registration',
      bottomDescription: 'We provide comprehensive complete service from the first stages of providing educational consulting expertise and university admission until graduation and academic excellence',
      startJourney: 'Start Your Journey With Us',
      clickToExpand: 'Click for more',
      satisfactionRate: '95% Student Satisfaction'
    },
    tr: {
      title: 'Alaa Ajansı Neden Yurtdışında Eğitim İçin İlk ve En İyi Seçiminiz',
      subtitle: 'Akademik Yolculuğunuz Bizimle Başlıyor',
      description: 'Alaa, 2023 yılında öğrencilerle adım adım Türkiye ve Kuzey Kıbrıs\'taki akredite üniversitelerde seçim ve kayıt süreçlerinde olmak üzere, öğrenci ve danışmanlık hizmetleri sunan önde gelen şirketlerden biri olarak kurulmuştur.',
      features: [
        {
          title: 'Ücretsiz Danışmanlık',
          shortDesc: 'Hiçbir ücret ödemeden kapsamlı danışmanlık hizmeti',
          description: 'Ücretsiz danışmanlık sağlıyoruz ve öğrenciler için en iyi üniversitelerden birinde üniversite kabulü almak için çalışıyoruz',
          highlights: ['%100 Ücretsiz Danışmanlık', 'Uzman Danışmanlar', 'Kişisel Takip']
        },
        {
          title: 'Kapsamlı Hizmet',
          shortDesc: 'A\'dan Z\'ye tüm işlemleri üstleniyoruz',
          description: 'Belge onayı ve çeviriden otel rezervasyonu ve üniversite konaklama hizmetlerine kadar öğrenciyle ilgili tüm konuları ele alıyoruz',
          highlights: ['Belge Çevirisi ve Onayı', 'Konaklama Rezervasyonu', 'Otel Rezervasyonları']
        },
        {
          title: 'Havaalanı Karşılama',
          shortDesc: 'Karşılama hizmeti ve oturma izni işlemleri',
          description: 'Öğrencileri havaalanında karşılıyor ve Kuzey Kıbrıs\'ta oturma izni işlemlerini gerçekleştiriyoruz',
          highlights: ['Ücretsiz Havaalanı Karşılama', 'Oturma İzni Yardımı', 'Rehberlik ve Eşlik']
        },
        {
          title: 'Akredite Üniversiteler',
          shortDesc: 'En iyi akredite üniversitelerle ortaklıklar',
          description: 'Türkiye ve Kuzey Kıbrıs\'taki uluslararası ve bölgesel olarak akredite üniversitelerde kayıt',
          highlights: ['Uluslararası Akreditasyon', 'Bölgesel Akreditasyon', 'Yüksek Eğitim Kalitesi']
        },
        {
          title: 'Seyahat Arkadaşı',
          shortDesc: 'Öğrenme yolculuğunda sürekli eşlik',
          description: 'Sadece bir eğitim danışmanlığı ajansı değiliz. Bilgi ve öğrenme arayışı yolculuğunda seyahat arkadaşınızız',
          highlights: ['Sürekli Eşlik', 'Akademik Destek', 'Kariyer Rehberliği']
        },
        {
          title: 'Güven ve Başarı',
          shortDesc: 'Sizin başarınız bizim başarımız',
          description: 'Başarımızın ve gelişimimizin öğrenci başarısı ve akademik mükemmellikle başladığı inancıyla kurulduk',
          highlights: ['Başarı Sicili', 'Öğrenci Güveni', 'Mükemmellik Taahhüdü']
        }
      ],
      bottomTitle: 'Hizmetlerimiz Kayıttan Öteye Geçer',
      bottomDescription: 'Eğitim danışmanlığı uzmanlığı ve üniversite kabulü sağlamanın ilk aşamalarından mezuniyet ve akademik mükemmelliğe kadar kapsamlı tam hizmet sağlıyoruz',
      startJourney: 'Yolculuğunuza Bizimle Başlayın',
      clickToExpand: 'Daha fazlası için tıklayın',
      clickToCollapse: 'Gizlemek için tıklayın',
      satisfactionRate: '%95 Öğrenci Memnuniyeti'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const icons = [CheckCircle, Users, Globe, Award, Heart, Shield];
  const colors = [
    { primary: 'from-blue-500 to-cyan-600', secondary: 'from-blue-50 to-cyan-50', icon: 'text-blue-600', bg: 'bg-blue-100' },
    { primary: 'from-green-500 to-emerald-600', secondary: 'from-green-50 to-emerald-50', icon: 'text-green-600', bg: 'bg-green-100' },
    { primary: 'from-purple-500 to-pink-600', secondary: 'from-purple-50 to-pink-50', icon: 'text-purple-600', bg: 'bg-purple-100' },
    { primary: 'from-orange-500 to-red-600', secondary: 'from-orange-50 to-red-50', icon: 'text-orange-600', bg: 'bg-orange-100' },
    { primary: 'from-teal-500 to-blue-600', secondary: 'from-teal-50 to-blue-50', icon: 'text-teal-600', bg: 'bg-teal-100' },
    { primary: 'from-rose-500 to-pink-600', secondary: 'from-rose-50 to-pink-50', icon: 'text-rose-600', bg: 'bg-rose-100' }
  ];

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900/20 transition-colors duration-500 relative overflow-hidden">
        {/* Interactive Mouse-Following Background */}
        <div 
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            background: `radial-gradient(700px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`
          }}
        />
        
        {/* Floating Background Elements */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-r from-blue-200/20 to-purple-200/20 dark:from-blue-800/20 dark:to-purple-800/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-green-200/20 to-blue-200/20 dark:from-green-800/20 dark:to-blue-800/20 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-purple-200/20 to-pink-200/20 dark:from-purple-800/20 dark:to-pink-800/20 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16 relative">
              {/* Floating Background Elements */}
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-200/30 dark:bg-blue-800/30 rounded-full animate-pulse"></div>
              <div className="absolute -top-5 -right-5 w-16 h-16 bg-purple-200/30 dark:bg-purple-800/30 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-3 relative z-10">
                {t.title}
              </h2>
              <p className="text-lg text-navy-600 dark:text-gold-400 font-semibold mb-4 relative z-10">
                {t.subtitle}
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-navy-600 to-gold-500 dark:from-navy-400 dark:to-gold-400 mx-auto mb-6 rounded-full relative z-10"></div>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed relative z-10">
                {t.description}
              </p>
            </div>
          </AnimatedSection>

          {/* Enhanced Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {t.features.map((feature, index) => {
              const IconComponent = icons[index];
              const colorScheme = colors[index];
              const isHovered = hoveredFeature === index;
              
              return (
                <AnimatedSection key={index} animation="slide-up" delay={400 + index * 100}>
                  <div 
                    className="group relative cursor-pointer"
                    onClick={() => setHoveredFeature(hoveredFeature === index ? null : index)}
                  >
                    <div className={`relative bg-white dark:bg-slate-800 rounded-lg shadow-md dark:shadow-slate-900/50 overflow-hidden transition-all duration-500 transform ${
                      isHovered ? 'scale-102 -translate-y-2' : 'hover:scale-101 hover:-translate-y-1'
                    }`}>
                      
                      {/* Animated Background Gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorScheme.secondary} dark:from-slate-700 dark:to-slate-600 transition-opacity duration-500 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}></div>
                      
                      {/* Floating Particles */}
                      <div className={`absolute top-4 right-4 w-3 h-3 ${colorScheme.bg} rounded-full transition-all duration-500 ${
                        isHovered ? 'opacity-100 animate-bounce' : 'opacity-0 group-hover:opacity-100 group-hover:animate-bounce'
                      }`}></div>
                      <div className={`absolute bottom-6 left-6 w-2 h-2 ${colorScheme.bg} rounded-full transition-all duration-500 ${
                        isHovered ? 'opacity-100 animate-bounce' : 'opacity-0 group-hover:opacity-100 group-hover:animate-bounce'
                      }`} style={{ animationDelay: '0.2s' }}></div>
                      <div className={`absolute top-1/2 right-8 w-1.5 h-1.5 ${colorScheme.bg} rounded-full transition-all duration-500 ${
                        isHovered ? 'opacity-100 animate-bounce' : 'opacity-0 group-hover:opacity-100 group-hover:animate-bounce'
                      }`} style={{ animationDelay: '0.4s' }}></div>
                      
                      <div className="relative z-10 p-8">
                        {/* Icon Section */}
                        <div className={`mb-4 transition-all duration-500 ${
                          isHovered ? 'transform scale-105 rotate-6' : 'group-hover:scale-102 group-hover:rotate-3'
                        }`}>
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto transition-all duration-500 ${
                            isHovered 
                              ? `bg-gradient-to-r ${colorScheme.primary}` 
                              : `${colorScheme.bg} dark:bg-slate-700 group-hover:bg-gradient-to-r group-hover:${colorScheme.primary}`
                          }`}>
                            <IconComponent className={`w-6 h-6 transition-colors duration-500 ${
                              isHovered 
                                ? 'text-white' 
                                : `${colorScheme.icon} dark:text-slate-300 group-hover:text-white`
                            }`} />
                          </div>
                        </div>
                        
                        {/* Title */}
                        <h3 className={`text-base font-bold mb-2 text-center transition-colors duration-300 ${
                          isHovered 
                            ? `${colorScheme.icon} dark:${colorScheme.icon.replace('600', '400')}` 
                            : 'text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'
                        }`}>
                          {feature.title}
                        </h3>
                        
                        {/* Short Description */}
                        <p className="text-xs text-slate-600 dark:text-slate-300 text-center mb-3 leading-relaxed">
                          {feature.shortDesc}
                        </p>
                        
                        {/* Expanded Content */}
                        <div className={`overflow-hidden transition-all duration-500 ${
                          isHovered ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}>
                          <div className={`p-4 rounded-lg bg-gradient-to-r ${colorScheme.secondary} dark:from-slate-700 dark:to-slate-600 mb-3`}>
                            <p className="text-xs text-slate-700 dark:text-slate-300 mb-3 leading-relaxed text-center">
                              {feature.description}
                            </p>
                            
                            {/* Highlights */}
                            <div className="space-y-1.5">
                              {feature.highlights.map((highlight, hIndex) => (
                                <div key={hIndex} className={`flex items-center space-x-3 justify-center ${isRTL ? 'space-x-reverse' : ''}`}>
                                  <Star className={`w-3 h-3 ${colorScheme.icon} dark:${colorScheme.icon.replace('600', '400')}`} />
                                  <span className="text-slate-700 dark:text-slate-300 text-xs font-medium">{highlight}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        {/* Hover Indicator */}
                        <div className={`text-center transition-opacity duration-300 ${
                          isHovered ? 'opacity-0' : 'opacity-100'
                        }`}>
                          <div className={`inline-flex items-center space-x-2 text-xs font-medium ${colorScheme.icon} dark:${colorScheme.icon.replace('600', '400')} ${isRTL ? 'space-x-reverse' : ''}`}>
                            <Zap className="w-3 h-3" />
                            <span>{t.clickToExpand}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Shine Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-1000 ${
                        isHovered ? 'translate-x-full' : '-translate-x-full group-hover:translate-x-full'
                      }`}></div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Enhanced Bottom CTA */}
          <AnimatedSection animation="scale-in" delay={1000}>
            <div className="bg-gradient-to-r from-navy-600 to-gold-500 dark:from-navy-700 dark:to-gold-600 rounded-xl p-8 text-white text-center relative overflow-hidden">
              {/* Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-navy-400/20 to-gold-400/20 animate-pulse"></div>
              
              {/* Floating Elements */}
              <div className="absolute top-6 left-6 w-4 h-4 bg-white/20 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="absolute top-12 right-8 w-3 h-3 bg-white/15 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-8 left-12 w-2 h-2 bg-white/25 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-6 right-6 w-5 h-5 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold">{t.bottomTitle}</h3>
                </div>
                <p className="text-sm mb-6 opacity-90 max-w-4xl mx-auto leading-relaxed">
                  {t.bottomDescription}
                </p>
                <button 
                  onClick={() => setIsApplicationModalOpen(true)}
                  className="group bg-white text-navy-600 dark:bg-slate-800 dark:text-gold-400 px-6 py-3 rounded-full font-medium text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl btn-animate relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center space-x-3">
                    <Zap className="w-4 h-4 group-hover:animate-pulse" />
                    <span>{t.startJourney}</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-navy-500/20 to-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Application Modal */}
      <ApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={() => setIsApplicationModalOpen(false)}
        language={language}
      />
    </>
  );
};

export default WhyChooseUs;