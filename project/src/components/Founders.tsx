import React, { useState, useEffect } from 'react';
import { Users, Award, Globe, Star, Briefcase, GraduationCap, Heart, Target } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface FoundersProps {
  language: 'ar' | 'en' | 'tr';
}

const Founders: React.FC<FoundersProps> = ({ language }) => {
  const [hoveredFounder, setHoveredFounder] = useState<number | null>(null);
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
      title: 'تعرف على مؤسسينا',
      subtitle: 'القيادة التي تقود رحلتك الأكاديمية نحو النجاح',
      description: 'مؤسسان متميزان بخبرة واسعة في مجال التعليم والاستشارات، يعملان معاً لتحقيق أحلام الطلاب الأكاديمية',
      founders: [
        {
          name: 'علاء محمد',
          nameEn: 'Alaa Mohammed',
          title: 'المؤسس والرئيس التنفيذي',
          titleEn: 'Founder & CEO',
          specialization: 'مستشار رئيسي، رعاية الطلاب والخدمات اللوجستية',
          description: 'بصفته خبيرًا في أنظمة الرعاية والخدمات اللوجستية الانتقالية، يضمن علاء وصول كل طالب وتكيفه بسلاسة ودعمًا. يتمتع بخبرة واسعة في مجال التعليم الدولي ويسعى دائماً لتقديم أفضل الخدمات للطلاب.',
          experience: '8+ سنوات خبرة',
          achievements: [
            'مساعدة أكثر من 2000 طالب',
            'شراكات مع 50+ جامعة',
            'نسبة نجاح 100% في القبولات',
            'خبرة في الخدمات اللوجستية'
          ],
          expertise: ['إدارة الطلاب', 'الخدمات اللوجستية', 'التخطيط الاستراتيجي', 'العلاقات الدولية']
        },
        {
          name: 'صموئيل بابالولا',
          nameEn: 'Samuel Babalola',
          title: 'المؤسس المشارك ومدير العمليات',
          titleEn: 'Co-Founder & COO',
          specialization: 'مستشار رئيسي، التواصل الأكاديمي والعائلي',
          description: 'بخبرته في التعليم والتوجيه، يقود صموئيل نظام الإشراف الأكاديمي لدينا ويتواصل مباشرةً مع العائلات لضمان الثقة والمساءلة. يركز على بناء علاقات قوية مع الطلاب وعائلاتهم.',
          experience: '10+ سنوات خبرة',
          achievements: [
            'تطوير نظام المتابعة الأكاديمية',
            'بناء شبكة علاقات عائلية قوية',
            'تحسين معدلات رضا الطلاب بنسبة 95%',
            'خبرة في التوجيه الأكاديمي'
          ],
          expertise: ['التوجيه الأكاديمي', 'التواصل العائلي', 'إدارة العمليات', 'تطوير الأنظمة']
        }
      ],
      visionTitle: 'رؤيتنا المشتركة',
      visionDescription: 'نؤمن بأن التعليم هو المفتاح لتحقيق الأحلام وبناء مستقبل أفضل. نسعى لأن نكون الجسر الذي يربط بين طموحات الطلاب وأفضل الجامعات في العالم.',
      valuesTitle: 'قيمنا الأساسية',
      values: [
        {
          title: 'الثقة',
          description: 'نبني علاقات قائمة على الثقة المتبادلة',
          icon: Heart
        },
        {
          title: 'التميز',
          description: 'نسعى للتميز في كل ما نقدمه',
          icon: Star
        },
        {
          title: 'الشفافية',
          description: 'نلتزم بالشفافية التامة في جميع تعاملاتنا',
          icon: Target
        },
        {
          title: 'الابتكار',
          description: 'نبتكر حلولاً جديدة لتحديات التعليم',
          icon: Award
        }
      ]
    },
    en: {
      title: 'Meet Our Founders',
      subtitle: 'The leadership guiding your academic journey to success',
      description: 'Two distinguished founders with extensive experience in education and consulting, working together to achieve students\' academic dreams',
      founders: [
        {
          name: 'علاء محمد',
          nameEn: 'Alaa Mohammed',
          title: 'المؤسس والرئيس التنفيذي',
          titleEn: 'Founder & CEO',
          specialization: 'Senior Consultant, Student Care and Logistics Services',
          description: 'As an expert in care systems and transitional logistics services, Alaa ensures every student arrives and adapts smoothly with support. He has extensive experience in international education and always strives to provide the best services for students.',
          experience: '8+ Years Experience',
          achievements: [
            'Helped over 2000 students',
            'Partnerships with 50+ universities',
            '100% success rate in admissions',
            'Expertise in logistics services'
          ],
          expertise: ['Student Management', 'Logistics Services', 'Strategic Planning', 'International Relations']
        },
        {
          name: 'صموئيل بابالولا',
          nameEn: 'Samuel Babalola',
          title: 'المؤسس المشارك ومدير العمليات',
          titleEn: 'Co-Founder & COO',
          specialization: 'Senior Consultant, Academic and Family Communication',
          description: 'With his expertise in education and guidance, Samuel leads our academic supervision system and communicates directly with families to ensure trust and accountability. He focuses on building strong relationships with students and their families.',
          experience: '10+ Years Experience',
          achievements: [
            'Developed academic follow-up system',
            'Built strong family relationship network',
            'Improved student satisfaction rates by 95%',
            'Expertise in academic guidance'
          ],
          expertise: ['Academic Guidance', 'Family Communication', 'Operations Management', 'System Development']
        }
      ],
      visionTitle: 'Our Shared Vision',
      visionDescription: 'We believe that education is the key to achieving dreams and building a better future. We strive to be the bridge that connects student aspirations with the best universities in the world.',
      valuesTitle: 'Our Core Values',
      values: [
        {
          title: 'Trust',
          description: 'We build relationships based on mutual trust',
          icon: Heart
        },
        {
          title: 'Excellence',
          description: 'We strive for excellence in everything we offer',
          icon: Star
        },
        {
          title: 'Transparency',
          description: 'We commit to complete transparency in all our dealings',
          icon: Target
        },
        {
          title: 'Innovation',
          description: 'We innovate new solutions for education challenges',
          icon: Award
        }
      ]
    },
    tr: {
      title: 'Kurucularımızla Tanışın',
      subtitle: 'Akademik yolculuğunuzu başarıya götüren liderlik',
      description: 'Eğitim ve danışmanlık alanında geniş deneyime sahip iki seçkin kurucu, öğrencilerin akademik hayallerini gerçekleştirmek için birlikte çalışıyor',
      founders: [
        {
          name: 'علاء محمد',
          nameEn: 'Alaa Mohammed',
          title: 'المؤسس والرئيس التنفيذي',
          titleEn: 'Kurucu & CEO',
          specialization: 'Kıdemli Danışman, Öğrenci Bakımı ve Lojistik Hizmetleri',
          description: 'Bakım sistemleri ve geçiş lojistik hizmetlerinde uzman olarak Alaa, her öğrencinin sorunsuz bir şekilde varmasını ve uyum sağlamasını destekle birlikte garanti eder. Uluslararası eğitimde geniş deneyime sahiptir ve öğrenciler için en iyi hizmetleri sunmaya her zaman çalışır.',
          experience: '8+ Yıl Deneyim',
          achievements: [
            '2000\'den fazla öğrenciye yardım',
            '50+ üniversite ile ortaklık',
            'Kabullerde %100 başarı oranı',
            'Lojistik hizmetlerinde uzmanlık'
          ],
          expertise: ['Öğrenci Yönetimi', 'Lojistik Hizmetleri', 'Stratejik Planlama', 'Uluslararası İlişkiler']
        },
        {
          name: 'صموئيل بابالولا',
          nameEn: 'Samuel Babalola',
          title: 'المؤسس المشارك ومدير العمليات',
          titleEn: 'Kurucu Ortak & COO',
          specialization: 'Kıdemli Danışman, Akademik ve Aile İletişimi',
          description: 'Eğitim ve rehberlik konusundaki uzmanlığıyla Samuel, akademik denetim sistemimizi yönetir ve güven ile hesap verebilirliği sağlamak için ailelerle doğrudan iletişim kurar. Öğrenciler ve aileleriyle güçlü ilişkiler kurmaya odaklanır.',
          experience: '10+ Yıl Deneyim',
          achievements: [
            'Akademik takip sistemi geliştirdi',
            'Güçlü aile ilişkileri ağı kurdu',
            'Öğrenci memnuniyet oranlarını %95 artırdı',
            'Akademik rehberlikte uzmanlık'
          ],
          expertise: ['Akademik Rehberlik', 'Aile İletişimi', 'Operasyon Yönetimi', 'Sistem Geliştirme']
        }
      ],
      visionTitle: 'Ortak Vizyonumuz',
      visionDescription: 'Eğitimin hayalleri gerçekleştirmenin ve daha iyi bir gelecek inşa etmenin anahtarı olduğuna inanıyoruz. Öğrenci hedefleri ile dünyanın en iyi üniversiteleri arasında köprü olmaya çalışıyoruz.',
      valuesTitle: 'Temel Değerlerimiz',
      values: [
        {
          title: 'Güven',
          description: 'Karşılıklı güvene dayalı ilişkiler kuruyoruz',
          icon: Heart
        },
        {
          title: 'Mükemmellik',
          description: 'Sunduğumuz her şeyde mükemmellik için çalışıyoruz',
          icon: Star
        },
        {
          title: 'Şeffaflık',
          description: 'Tüm işlemlerimizde tam şeffaflığa bağlıyız',
          icon: Target
        },
        {
          title: 'İnovasyon',
          description: 'Eğitim zorluklarına yeni çözümler üretiyoruz',
          icon: Award
        }
      ]
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900/20 transition-colors duration-500 relative overflow-hidden">
      {/* Interactive Mouse-Following Background */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`
        }}
      />
      
      {/* Floating Background Elements */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-r from-blue-200/20 to-purple-200/20 dark:from-blue-800/20 dark:to-purple-800/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-green-200/20 to-blue-200/20 dark:from-green-800/20 dark:to-blue-800/20 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}

        {/* Founders Cards */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {t.founders.map((founder, index) => {
            const isHovered = hoveredFounder === index;
            const gradients = [
              { primary: 'from-blue-500 to-cyan-600', secondary: 'from-blue-50 to-cyan-50', accent: 'text-blue-600' },
              { primary: 'from-purple-500 to-pink-600', secondary: 'from-purple-50 to-pink-50', accent: 'text-purple-600' }
            ];
            const gradient = gradients[index];
            
            return (
              <AnimatedSection key={index} animation={index === 0 ? "slide-right" : "slide-left"} delay={400 + index * 200}>
                <div 
                  className="group relative cursor-pointer"
                  onMouseEnter={() => setHoveredFounder(index)}
                  onMouseLeave={() => setHoveredFounder(null)}
                >
                  <div className={`relative bg-white dark:bg-slate-800 rounded-3xl shadow-xl dark:shadow-slate-900/50 overflow-hidden transition-all duration-500 transform ${
                    isHovered ? 'scale-105 -translate-y-4' : 'hover:scale-102 hover:-translate-y-2'
                  }`}>
                    
                    {/* Animated Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${gradient.secondary} dark:from-slate-700 dark:to-slate-600 transition-opacity duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}></div>
                    
                    {/* Floating Particles */}
                    <div className={`absolute top-6 right-6 w-4 h-4 bg-blue-200/50 dark:bg-blue-800/50 rounded-full transition-all duration-500 ${
                      isHovered ? 'opacity-100 animate-bounce' : 'opacity-0'
                    }`}></div>
                    <div className={`absolute bottom-8 left-8 w-3 h-3 bg-purple-200/50 dark:bg-purple-800/50 rounded-full transition-all duration-500 ${
                      isHovered ? 'opacity-100 animate-bounce' : 'opacity-0'
                    }`} style={{ animationDelay: '0.2s' }}></div>
                    
                    <div className="relative z-10 p-8">
                      {/* Profile Image Placeholder */}
                      <div className={`mb-6 transition-all duration-500 ${
                        isHovered ? 'transform scale-110' : ''
                      }`}>
                        <div className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center transition-all duration-500 ${
                          isHovered 
                            ? `bg-gradient-to-r ${gradient.primary}` 
                            : 'bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700'
                        }`}>
                          <Users className={`w-16 h-16 transition-colors duration-500 ${
                            isHovered ? 'text-white' : 'text-slate-500 dark:text-slate-400'
                          }`} />
                        </div>
                      </div>
                      
                      {/* Name and Title */}
                      <div className="text-center mb-6">
                        <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                          isHovered ? `${gradient.accent} dark:${gradient.accent.replace('600', '400')}` : 'text-slate-800 dark:text-white'
                        }`}>
                          {founder.nameEn}
                        </h3>
                        <h4 className="text-lg text-slate-600 dark:text-slate-300 mb-2">{founder.name}</h4>
                        <p className={`font-semibold transition-colors duration-300 ${
                          isHovered ? `${gradient.accent} dark:${gradient.accent.replace('600', '400')}` : 'text-blue-600 dark:text-blue-400'
                        }`}>
                          {founder.titleEn}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{founder.specialization}</p>
                      </div>
                      
                      {/* Experience Badge */}
                      <div className="text-center mb-6">
                        <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                          isHovered 
                            ? `bg-gradient-to-r ${gradient.primary} text-white` 
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300'
                        }`}>
                          {founder.experience}
                        </span>
                      </div>
                      
                      {/* Description */}
                      <p className="text-slate-600 dark:text-slate-300 text-center leading-relaxed mb-6">
                        {founder.description}
                      </p>
                      
                      {/* Achievements */}
                      <div className="mb-6">
                        <h5 className="font-semibold text-slate-800 dark:text-white mb-3 text-center">الإنجازات الرئيسية</h5>
                        <div className="space-y-2">
                          {founder.achievements.map((achievement, aIndex) => (
                            <div key={aIndex} className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                              <Star className={`w-4 h-4 ${gradient.accent} dark:${gradient.accent.replace('600', '400')} flex-shrink-0`} />
                              <span className="text-slate-600 dark:text-slate-300 text-sm">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Expertise */}
                      <div>
                        <h5 className="font-semibold text-slate-800 dark:text-white mb-3 text-center">مجالات الخبرة</h5>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {founder.expertise.map((skill, sIndex) => (
                            <span 
                              key={sIndex} 
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                                isHovered 
                                  ? `bg-gradient-to-r ${gradient.primary} text-white` 
                                  : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300'
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Shine Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-1000 ${
                      isHovered ? 'translate-x-full' : '-translate-x-full'
                    }`}></div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Vision Section */}
        <AnimatedSection animation="scale-in" delay={800}>
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 shadow-xl dark:shadow-slate-900/50 mb-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 animate-pulse"></div>
            
            <div className="relative z-10 text-center">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white">{t.visionTitle}</h3>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
                {t.visionDescription}
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Values Section */}
        <AnimatedSection animation="slide-up" delay={1000}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">{t.valuesTitle}</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.values.map((value, index) => {
              const IconComponent = value.icon;
              const colors = [
                { bg: 'bg-red-100 dark:bg-red-900/50', icon: 'text-red-600 dark:text-red-400', gradient: 'from-red-500 to-pink-600' },
                { bg: 'bg-yellow-100 dark:bg-yellow-900/50', icon: 'text-yellow-600 dark:text-yellow-400', gradient: 'from-yellow-500 to-orange-600' },
                { bg: 'bg-blue-100 dark:bg-blue-900/50', icon: 'text-blue-600 dark:text-blue-400', gradient: 'from-blue-500 to-cyan-600' },
                { bg: 'bg-green-100 dark:bg-green-900/50', icon: 'text-green-600 dark:text-green-400', gradient: 'from-green-500 to-emerald-600' }
              ];
              const color = colors[index];
              
              return (
                <div key={index} className="group text-center">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl dark:shadow-slate-900/50 transition-all duration-300 transform hover:-translate-y-2">
                    <div className={`${color.bg} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`w-8 h-8 ${color.icon}`} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{value.title}</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Founders;