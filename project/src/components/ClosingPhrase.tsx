import React, { useState, useEffect } from 'react';
import { Rocket, Star, Heart, Zap, Target, Award, Globe, Users } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import ApplicationModal from './ApplicationModal';

interface ClosingPhraseProps {
  language: 'ar' | 'en' | 'tr';
}

const ClosingPhrase: React.FC<ClosingPhraseProps> = ({ language }) => {
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % 3);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const content = {
    ar: {
      mainTitle: 'رحلتك الأكاديمية تبدأ هنا',
      subtitle: 'حيث تلتقي الأحلام بالواقع',
      description: 'في علاء للاستشارات التعليمية، نؤمن بأن كل طالب يستحق الفرصة لتحقيق أحلامه الأكاديمية. نحن لسنا مجرد وكالة استشارات، بل رفيق رحلة يقف معك في كل خطوة نحو مستقبل مشرق.',
      quotes: [
        {
          text: 'التعليم هو أقوى سلاح يمكنك استخدامه لتغيير العالم',
          author: 'نيلسون مانديلا'
        },
        {
          text: 'الاستثمار في المعرفة يحقق أفضل الأرباح',
          author: 'بنجامين فرانكلين'
        },
        {
          text: 'المستقبل ينتمي لأولئك الذين يؤمنون بجمال أحلامهم',
          author: 'إليانور روزفلت'
        }
      ],
      features: [
        {
          title: 'رؤية واضحة',
          description: 'نساعدك في رسم خريطة طريق واضحة لمستقبلك الأكاديمي',
          icon: Target
        },
        {
          title: 'دعم مستمر',
          description: 'نقف معك من اللحظة الأولى وحتى التخرج وما بعده',
          icon: Heart
        },
        {
          title: 'تميز وإبداع',
          description: 'نسعى لتحقيق التميز في كل خدمة نقدمها',
          icon: Star
        },
        {
          title: 'شبكة عالمية',
          description: 'شراكات قوية مع أفضل الجامعات في العالم',
          icon: Globe
        }
      ],
      finalMessage: 'لا تدع أحلامك تنتظر أكثر',
      finalDescription: 'ابدأ رحلتك الأكاديمية اليوم واكتشف عالماً من الفرص اللامحدودة. نحن هنا لنجعل المستحيل ممكناً.',
      scholarshipButton: 'احصل على منحتك الآمنة',
      contactButton: 'تواصل معنا الآن',
      successStories: 'قصص نجاح ملهمة',
      studentsHelped: '2000+ طالب ساعدناهم',
      universitiesPartner: '50+ جامعة شريكة',
      successRate: '100% نسبة النجاح',
      satisfactionRate: '95% رضا الطلاب'
    },
    en: {
      mainTitle: 'Your Academic Journey Starts Here',
      subtitle: 'Where Dreams Meet Reality',
      description: 'At Alaa Educational Consultancy, we believe every student deserves the opportunity to achieve their academic dreams. We are not just a consulting agency, but a journey companion who stands with you at every step towards a bright future.',
      quotes: [
        {
          text: 'Education is the most powerful weapon which you can use to change the world',
          author: 'Nelson Mandela'
        },
        {
          text: 'An investment in knowledge pays the best interest',
          author: 'Benjamin Franklin'
        },
        {
          text: 'The future belongs to those who believe in the beauty of their dreams',
          author: 'Eleanor Roosevelt'
        }
      ],
      features: [
        {
          title: 'Clear Vision',
          description: 'We help you draw a clear roadmap for your academic future',
          icon: Target
        },
        {
          title: 'Continuous Support',
          description: 'We stand with you from the first moment until graduation and beyond',
          icon: Heart
        },
        {
          title: 'Excellence & Innovation',
          description: 'We strive for excellence in every service we provide',
          icon: Star
        },
        {
          title: 'Global Network',
          description: 'Strong partnerships with the best universities worldwide',
          icon: Globe
        }
      ],
      finalMessage: 'Don\'t let your dreams wait any longer',
      finalDescription: 'Start your academic journey today and discover a world of unlimited opportunities. We are here to make the impossible possible.',
      scholarshipButton: 'Get Your Secure Scholarship',
      contactButton: 'Contact Us Now',
      successStories: 'Inspiring Success Stories',
      studentsHelped: '2000+ Students Helped',
      universitiesPartner: '50+ Partner Universities',
      successRate: '100% Success Rate',
      satisfactionRate: '95% Student Satisfaction'
    },
    tr: {
      mainTitle: 'Akademik Yolculuğunuz Burada Başlıyor',
      subtitle: 'Hayallerin Gerçekle Buluştuğu Yer',
      description: 'Alaa Eğitim Danışmanlığı\'nda, her öğrencinin akademik hayallerini gerçekleştirme fırsatını hak ettiğine inanıyoruz. Sadece bir danışmanlık ajansı değil, parlak bir geleceğe doğru her adımda yanınızda duran bir yolculuk arkadaşıyız.',
      quotes: [
        {
          text: 'Eğitim, dünyayı değiştirmek için kullanabileceğiniz en güçlü silahtır',
          author: 'Nelson Mandela'
        },
        {
          text: 'Bilgiye yapılan yatırım en iyi faizi verir',
          author: 'Benjamin Franklin'
        },
        {
          text: 'Gelecek, hayallerinin güzelliğine inanan insanlara aittir',
          author: 'Eleanor Roosevelt'
        }
      ],
      features: [
        {
          title: 'Net Vizyon',
          description: 'Akademik geleceğiniz için net bir yol haritası çizmenize yardımcı oluyoruz',
          icon: Target
        },
        {
          title: 'Sürekli Destek',
          description: 'İlk andan mezuniyete ve sonrasına kadar yanınızdayız',
          icon: Heart
        },
        {
          title: 'Mükemmellik ve İnovasyon',
          description: 'Sunduğumuz her hizmette mükemmellik için çalışıyoruz',
          icon: Star
        },
        {
          title: 'Küresel Ağ',
          description: 'Dünyanın en iyi üniversiteleriyle güçlü ortaklıklar',
          icon: Globe
        }
      ],
      finalMessage: 'Hayallerinizin daha fazla beklemesine izin vermeyin',
      finalDescription: 'Akademik yolculuğunuzu bugün başlatın ve sınırsız fırsatlar dünyasını keşfedin. İmkansızı mümkün kılmak için buradayız.',
      scholarshipButton: 'Güvenli Bursunuzu Alın',
      contactButton: 'Şimdi İletişime Geçin',
      successStories: 'İlham Verici Başarı Hikayeleri',
      studentsHelped: '2000+ Öğrenciye Yardım',
      universitiesPartner: '50+ Ortak Üniversite',
      successRate: '%100 Başarı Oranı',
      satisfactionRate: '%95 Öğrenci Memnuniyeti'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950 text-white relative overflow-hidden">
        {/* Interactive Mouse-Following Background */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.2), transparent 40%)`
          }}
        />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-400/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-cyan-400/10 rounded-full animate-bounce" style={{ animationDelay: '3s' }}></div>
        </div>

        {/* Floating Stars */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <Star className="w-2 h-2 text-white/30" />
            </div>
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Main Header */}
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-blue-400 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mr-4 animate-pulse">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {t.mainTitle}
                </h1>
              </div>
              <p className="text-2xl text-blue-300 font-semibold mb-8 animate-pulse">
                {t.subtitle}
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
                {t.description}
              </p>
            </div>
          </AnimatedSection>

          {/* Rotating Quotes */}
          <AnimatedSection animation="scale-in" delay={400}>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 mb-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-pulse"></div>
              
              <div className="relative z-10 text-center">
                <div className="h-32 flex items-center justify-center">
                  <div className="transition-all duration-1000 ease-in-out">
                    <blockquote className="text-2xl font-semibold text-white/95 mb-4 italic">
                      "{t.quotes[currentQuote].text}"
                    </blockquote>
                    <cite className="text-blue-300 font-medium">
                      - {t.quotes[currentQuote].author}
                    </cite>
                  </div>
                </div>
                
                {/* Quote Indicators */}
                <div className="flex justify-center space-x-2 mt-6">
                  {t.quotes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuote(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentQuote === index 
                          ? 'bg-blue-400 scale-125' 
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {t.features.map((feature, index) => {
              const IconComponent = feature.icon;
              const colors = [
                'from-blue-500 to-cyan-600',
                'from-red-500 to-pink-600',
                'from-yellow-500 to-orange-600',
                'from-green-500 to-emerald-600'
              ];
              
              return (
                <AnimatedSection key={index} animation="slide-up" delay={600 + index * 100}>
                  <div className="group text-center">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                      <div className={`bg-gradient-to-r ${colors[index]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                      <p className="text-white/80 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Statistics */}
          <AnimatedSection animation="slide-up" delay={1000}>
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              {[
                { number: '400+', label: t.studentsHelped },
                { number: '50+', label: language === 'ar' ? t.universitiesPartner : language === 'en' ? 'Partner Universities' : 'Ortak Üniversite' },
                { number: '100%', label: language === 'ar' ? t.successRate : language === 'en' ? 'Success Rate' : '%100 Başarı Oranı' },
                { number: '95%', label: language === 'ar' ? t.satisfactionRate : language === 'en' ? 'Student Satisfaction' : '%95 Öğrenci Memnuniyeti' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-300">
                    <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                    <div className="text-blue-300">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Final CTA */}
          <AnimatedSection animation="scale-in" delay={1200}>
            <div className="text-center bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 animate-pulse"></div>
              
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-pulse">
                  {t.finalMessage}
                </h2>
                <p className="text-xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
                  {t.finalDescription}
                </p>
                
                <div className={`flex flex-col sm:flex-row gap-6 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                  <button 
                    onClick={() => setIsApplicationModalOpen(true)}
                    className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl hover:shadow-blue-500/25 btn-animate relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center space-x-3">
                      <Award className="w-6 h-6 group-hover:animate-pulse" />
                      <span>{t.scholarshipButton}</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                  
                  <a
                    href="#contact"
                    className="group bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 hover:border-white/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl btn-animate relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center space-x-3">
                      <Users className="w-6 h-6 group-hover:animate-pulse" />
                      <span>{t.contactButton}</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                </div>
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

export default ClosingPhrase;