import React, { useState, useEffect } from 'react';
import { Award, Star, Globe, Users, BookOpen, Trophy, Zap, Target } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import ApplicationModal from './ApplicationModal';

interface PartnerUniversitiesProps {
  language: 'ar' | 'en' | 'tr';
}

const PartnerUniversities: React.FC<PartnerUniversitiesProps> = ({ language }) => {
  const [hoveredUniversity, setHoveredUniversity] = useState<number | null>(null);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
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
      title: 'جامعاتنا الشريكة',
      subtitle: 'شراكات استراتيجية مع أفضل الجامعات المعتمدة',
      description: 'نفخر بشراكاتنا القوية مع الجامعات الرائدة في تركيا وقبرص التركية، والتي تضمن لطلابنا الحصول على تعليم عالي الجودة ومعترف به دولياً',
      universities: [
        {
          name: 'جامعة الشرق الأدنى',
          nameEn: 'Near East University (NEU)',
          logo: 'NEU',
          ranking: 'الأولى في المجالات الطبية',
          worldRanking: '601-800 عالمياً',
          location: 'نيقوسيا، قبرص التركية',
          established: '1988',
          students: '27,000+',
          programs: '200+',
          highlights: [
            'أقوى كلية طب في المنطقة',
            'مستشفى جامعي متطور',
            'برامج تبادل طلابي دولية',
            'اعتماد أوروبي وعربي'
          ],
          specialties: ['الطب', 'طب الأسنان', 'الصيدلة', 'الهندسة', 'إدارة الأعمال'],
          description: 'تعتبر جامعة الشرق الأدنى من أقوى الجامعات في المجالات الطبية والهندسية، وتضم مستشفى جامعي حديث ومراكز بحثية متطورة.'
        },
        {
          name: 'الجامعة الدولية لقبرص',
          nameEn: 'Cyprus International University (CIU)',
          logo: 'CIU',
          ranking: 'الأولى في الاستدامة البيئية',
          worldRanking: 'المركز 64 في الاستدامة عالمياً',
          location: 'نيقوسيا، قبرص التركية',
          established: '1997',
          students: '20,000+',
          programs: '150+',
          highlights: [
            'رائدة في هندسة النفط',
            'برامج الاستدامة البيئية',
            'النظام الأكاديمي الأمريكي',
            'شراكات دولية واسعة'
          ],
          specialties: ['هندسة النفط', 'العلوم البحرية', 'الهندسة المعمارية', 'تكنولوجيا المعلومات', 'إدارة الأعمال'],
          description: 'تتميز الجامعة الدولية لقبرص بتخصصاتها الفريدة في هندسة النفط والعلوم البحرية، وتطبق النظام الأكاديمي الأمريكي المتطور.'
        },
        {
          name: 'جامعة شرق البحر المتوسط',
          nameEn: 'Eastern Mediterranean University (EMU)',
          logo: 'EMU',
          ranking: 'الأولى في قبرص التركية',
          worldRanking: '601-800 عالمياً',
          location: 'فاماجوستا، قبرص التركية',
          established: '1979',
          students: '20,000+',
          programs: '180+',
          highlights: [
            'أقدم جامعة في قبرص التركية',
            'عضو في برنامج إراسموس',
            'اعتمادات دولية متعددة',
            'موقع ساحلي خلاب'
          ],
          specialties: ['الهندسة', 'العلوم الإنسانية', 'إدارة الأعمال', 'الفنون', 'العلوم الطبيعية'],
          description: 'جامعة شرق البحر المتوسط هي الأولى في قبرص التركية والثالثة في تركيا، وتقع في موقع ساحلي خلاب في فاماجوستا.'
        }
      ],
      partnershipsTitle: 'مميزات الشراكة',
      partnerships: [
        {
          title: 'قبول مضمون',
          description: 'نضمن القبول في إحدى جامعاتنا الشريكة',
          icon: Target
        },
        {
          title: 'منح دراسية',
          description: 'منح حصرية تصل إلى 50% للطلاب المتميزين',
          icon: Award
        },
        {
          title: 'دعم أكاديمي',
          description: 'متابعة مستمرة ودعم أكاديمي طوال فترة الدراسة',
          icon: BookOpen
        },
        {
          title: 'فرص التبادل',
          description: 'إمكانية الدراسة في جامعات أوروبية شريكة',
          icon: Globe
        }
      ],
      statsTitle: 'إحصائيات الشراكة',
      stats: [
        { number: '50+', label: 'جامعة شريكة' },
        { number: '2000+', label: 'طالب مسجل' },
        { number: '100%', label: 'نسبة النجاح' },
        { number: '95%', label: 'رضا الطلاب' }
      ],
      ctaTitle: 'ابدأ رحلتك الأكاديمية اليوم',
      ctaDescription: 'انضم إلى آلاف الطلاب الذين حققوا أحلامهم الأكاديمية في جامعاتنا الشريكة',
      applyNow: 'تقدم الآن'
    },
    en: {
      title: 'Our Partner Universities',
      subtitle: 'Strategic partnerships with the best accredited universities',
      description: 'We are proud of our strong partnerships with leading universities in Turkey and Northern Cyprus, ensuring our students receive high-quality, internationally recognized education',
      universities: [
        {
          name: 'جامعة الشرق الأدنى',
          nameEn: 'Near East University (NEU)',
          logo: 'NEU',
          ranking: 'Leading in Medical Fields',
          worldRanking: '601-800 Globally',
          location: 'Nicosia, Northern Cyprus',
          established: '1988',
          students: '27,000+',
          programs: '200+',
          highlights: [
            'Strongest medical school in the region',
            'Advanced university hospital',
            'International student exchange programs',
            'European and Arab accreditation'
          ],
          specialties: ['Medicine', 'Dentistry', 'Pharmacy', 'Engineering', 'Business Administration'],
          description: 'Near East University is considered one of the strongest universities in medical and engineering fields, featuring a modern university hospital and advanced research centers.'
        },
        {
          name: 'الجامعة الدولية لقبرص',
          nameEn: 'Cyprus International University (CIU)',
          logo: 'CIU',
          ranking: 'Leading in Environmental Sustainability',
          worldRanking: '64th in Sustainability Globally',
          location: 'Nicosia, Northern Cyprus',
          established: '1997',
          students: '20,000+',
          programs: '150+',
          highlights: [
            'Pioneer in petroleum engineering',
            'Environmental sustainability programs',
            'American academic system',
            'Extensive international partnerships'
          ],
          specialties: ['Petroleum Engineering', 'Marine Sciences', 'Architecture', 'Information Technology', 'Business Administration'],
          description: 'Cyprus International University is distinguished by its unique specializations in petroleum engineering and marine sciences, applying the advanced American academic system.'
        },
        {
          name: 'جامعة شرق البحر المتوسط',
          nameEn: 'Eastern Mediterranean University (EMU)',
          logo: 'EMU',
          ranking: 'First in Northern Cyprus',
          worldRanking: '601-800 Globally',
          location: 'Famagusta, Northern Cyprus',
          established: '1979',
          students: '20,000+',
          programs: '180+',
          highlights: [
            'Oldest university in Northern Cyprus',
            'Member of Erasmus program',
            'Multiple international accreditations',
            'Beautiful coastal location'
          ],
          specialties: ['Engineering', 'Humanities', 'Business Administration', 'Arts', 'Natural Sciences'],
          description: 'Eastern Mediterranean University is the first in Northern Cyprus and third in Turkey, located in a beautiful coastal setting in Famagusta.'
        }
      ],
      partnershipsTitle: 'Partnership Benefits',
      partnerships: [
        {
          title: 'Guaranteed Admission',
          description: 'We guarantee admission to one of our partner universities',
          icon: Target
        },
        {
          title: 'Scholarships',
          description: 'Exclusive scholarships up to 50% for outstanding students',
          icon: Award
        },
        {
          title: 'Academic Support',
          description: 'Continuous follow-up and academic support throughout studies',
          icon: BookOpen
        },
        {
          title: 'Exchange Opportunities',
          description: 'Possibility to study at partner European universities',
          icon: Globe
        }
      ],
      statsTitle: 'Partnership Statistics',
      stats: [
        { number: '50+', label: 'Partner Universities' },
        { number: '2000+', label: 'Registered Students' },
        { number: '100%', label: 'Success Rate' },
        { number: '95%', label: 'Student Satisfaction' }
      ],
      ctaTitle: 'Start Your Academic Journey Today',
      ctaDescription: 'Join thousands of students who have achieved their academic dreams at our partner universities',
      applyNow: 'Apply Now'
    },
    tr: {
      title: 'Ortak Üniversitelerimiz',
      subtitle: 'En iyi akredite üniversitelerle stratejik ortaklıklar',
      description: 'Türkiye ve Kuzey Kıbrıs\'taki önde gelen üniversitelerle güçlü ortaklıklarımızla gurur duyuyoruz, öğrencilerimizin yüksek kaliteli, uluslararası tanınırlığa sahip eğitim almalarını sağlıyoruz',
      universities: [
        {
          name: 'جامعة الشرق الأدنى',
          nameEn: 'Yakın Doğu Üniversitesi (NEU)',
          logo: 'NEU',
          ranking: 'Tıp Alanlarında Lider',
          worldRanking: 'Dünya Genelinde 601-800',
          location: 'Lefkoşa, Kuzey Kıbrıs',
          established: '1988',
          students: '27,000+',
          programs: '200+',
          highlights: [
            'Bölgenin en güçlü tıp fakültesi',
            'İleri teknoloji üniversite hastanesi',
            'Uluslararası öğrenci değişim programları',
            'Avrupa ve Arap akreditasyonu'
          ],
          specialties: ['Tıp', 'Diş Hekimliği', 'Eczacılık', 'Mühendislik', 'İşletme Yönetimi'],
          description: 'Yakın Doğu Üniversitesi tıp ve mühendislik alanlarında en güçlü üniversitelerden biri olarak kabul edilir, modern üniversite hastanesi ve ileri araştırma merkezlerine sahiptir.'
        },
        {
          name: 'الجامعة الدولية لقبرص',
          nameEn: 'Kıbrıs Uluslararası Üniversitesi (CIU)',
          logo: 'CIU',
          ranking: 'Çevresel Sürdürülebilirlikte Lider',
          worldRanking: 'Sürdürülebilirlikte Dünya Genelinde 64.',
          location: 'Lefkoşa, Kuzey Kıbrıs',
          established: '1997',
          students: '20,000+',
          programs: '150+',
          highlights: [
            'Petrol mühendisliğinde öncü',
            'Çevresel sürdürülebilirlik programları',
            'Amerikan akademik sistemi',
            'Kapsamlı uluslararası ortaklıklar'
          ],
          specialties: ['Petrol Mühendisliği', 'Deniz Bilimleri', 'Mimarlık', 'Bilgi Teknolojileri', 'İşletme Yönetimi'],
          description: 'Kıbrıs Uluslararası Üniversitesi petrol mühendisliği ve deniz bilimlerindeki benzersiz uzmanlıklarıyla öne çıkar, gelişmiş Amerikan akademik sistemini uygular.'
        },
        {
          name: 'جامعة شرق البحر المتوسط',
          nameEn: 'Doğu Akdeniz Üniversitesi (EMU)',
          logo: 'EMU',
          ranking: 'Kuzey Kıbrıs\'ta Birinci',
          worldRanking: 'Dünya Genelinde 601-800',
          location: 'Gazimağusa, Kuzey Kıbrıs',
          established: '1979',
          students: '20,000+',
          programs: '180+',
          highlights: [
            'Kuzey Kıbrıs\'ın en eski üniversitesi',
            'Erasmus programı üyesi',
            'Çoklu uluslararası akreditasyonlar',
            'Güzel sahil konumu'
          ],
          specialties: ['Mühendislik', 'Beşeri Bilimler', 'İşletme Yönetimi', 'Sanat', 'Doğa Bilimleri'],
          description: 'Doğu Akdeniz Üniversitesi Kuzey Kıbrıs\'ta birinci ve Türkiye\'de üçüncü sırada yer alır, Gazimağusa\'da güzel bir sahil ortamında bulunur.'
        }
      ],
      partnershipsTitle: 'Ortaklık Avantajları',
      partnerships: [
        {
          title: 'Garantili Kabul',
          description: 'Ortak üniversitelerimizden birine kabulü garanti ediyoruz',
          icon: Target
        },
        {
          title: 'Burslar',
          description: 'Başarılı öğrenciler için %50\'ye kadar özel burslar',
          icon: Award
        },
        {
          title: 'Akademik Destek',
          description: 'Eğitim boyunca sürekli takip ve akademik destek',
          icon: BookOpen
        },
        {
          title: 'Değişim Fırsatları',
          description: 'Ortak Avrupa üniversitelerinde eğitim imkanı',
          icon: Globe
        }
      ],
      statsTitle: 'Ortaklık İstatistikleri',
      stats: [
        { number: '50+', label: 'Ortak Üniversite' },
        { number: '2000+', label: 'Kayıtlı Öğrenci' },
        { number: '100%', label: 'Başarı Oranı' },
        { number: '95%', label: 'Öğrenci Memnuniyeti' }
      ],
      ctaTitle: 'Akademik Yolculuğunuzu Bugün Başlatın',
      ctaDescription: 'Ortak üniversitelerimizde akademik hayallerini gerçekleştiren binlerce öğrenciye katılın',
      applyNow: 'Şimdi Başvur'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-purple-900/20 transition-colors duration-500 relative overflow-hidden">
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

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16 relative">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white">{t.title}</h2>
              </div>
              <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-6">
                {t.subtitle}
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
                {t.description}
              </p>
            </div>
          </AnimatedSection>

          {/* Universities Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-20">
            {t.universities.map((university, index) => {
              const isHovered = hoveredUniversity === index;
              const gradients = [
                { primary: 'from-blue-500 to-cyan-600', secondary: 'from-blue-50 to-cyan-50', accent: 'text-blue-600' },
                { primary: 'from-purple-500 to-pink-600', secondary: 'from-purple-50 to-pink-50', accent: 'text-purple-600' },
                { primary: 'from-green-500 to-emerald-600', secondary: 'from-green-50 to-emerald-50', accent: 'text-green-600' }
              ];
              const gradient = gradients[index];
              
              return (
                <AnimatedSection key={index} animation="slide-up" delay={400 + index * 200}>
                  <div 
                    className="group relative cursor-pointer"
                    onMouseEnter={() => setHoveredUniversity(index)}
                    onMouseLeave={() => setHoveredUniversity(null)}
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
                        {/* University Logo */}
                        <div className={`mb-6 transition-all duration-500 ${
                          isHovered ? 'transform scale-110' : ''
                        }`}>
                          <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center text-2xl font-bold transition-all duration-500 ${
                            isHovered 
                              ? `bg-gradient-to-r ${gradient.primary} text-white` 
                              : 'bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 text-slate-600 dark:text-slate-300'
                          }`}>
                            {university.logo}
                          </div>
                        </div>
                        
                        {/* University Name */}
                        <div className="text-center mb-6">
                          <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
                            isHovered ? `${gradient.accent} dark:${gradient.accent.replace('600', '400')}` : 'text-slate-800 dark:text-white'
                          }`}>
                            {university.name}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{university.nameEn}</p>
                          <p className={`font-semibold transition-colors duration-300 ${
                            isHovered ? `${gradient.accent} dark:${gradient.accent.replace('600', '400')}` : 'text-blue-600 dark:text-blue-400'
                          }`}>
                            {university.ranking}
                          </p>
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center">
                            <div className="text-lg font-bold text-slate-800 dark:text-white">{university.students}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">طلاب</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-slate-800 dark:text-white">{university.programs}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">برنامج</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-slate-800 dark:text-white">{university.established}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">تأسست</div>
                          </div>
                        </div>
                        
                        {/* Description */}
                        <p className="text-slate-600 dark:text-slate-300 text-sm text-center leading-relaxed mb-6">
                          {university.description}
                        </p>
                        
                        {/* Highlights */}
                        <div className="space-y-2 mb-6">
                          {university.highlights.slice(0, 3).map((highlight, hIndex) => (
                            <div key={hIndex} className={`flex items-center space-x-2 ${isRTL ? 'space-x-reverse' : ''}`}>
                              <Star className={`w-3 h-3 ${gradient.accent} dark:${gradient.accent.replace('600', '400')} flex-shrink-0`} />
                              <span className="text-slate-600 dark:text-slate-300 text-xs">{highlight}</span>
                            </div>
                          ))}
                        </div>
                        
                        {/* Specialties */}
                        <div className="mb-6">
                          <h5 className="text-sm font-semibold text-slate-800 dark:text-white mb-2 text-center">التخصصات الرئيسية</h5>
                          <div className="flex flex-wrap gap-1 justify-center">
                            {university.specialties.slice(0, 3).map((specialty, sIndex) => (
                              <span 
                                key={sIndex} 
                                className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                                  isHovered 
                                    ? `bg-gradient-to-r ${gradient.primary} text-white` 
                                    : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300'
                                }`}
                              >
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        {/* Learn More Button */}
                        <button className={`w-full py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                          isHovered 
                            ? `bg-gradient-to-r ${gradient.primary} text-white` 
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                        }`}>
                          اعرف المزيد
                        </button>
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

          {/* Partnership Benefits */}
          <AnimatedSection animation="scale-in" delay={800}>
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 shadow-xl dark:shadow-slate-900/50 mb-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 animate-pulse"></div>
              
              <div className="relative z-10">
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">{t.partnershipsTitle}</h3>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {t.partnerships.map((partnership, index) => {
                    const IconComponent = partnership.icon;
                    const colors = [
                      { bg: 'bg-blue-100 dark:bg-blue-900/50', icon: 'text-blue-600 dark:text-blue-400' },
                      { bg: 'bg-green-100 dark:bg-green-900/50', icon: 'text-green-600 dark:text-green-400' },
                      { bg: 'bg-purple-100 dark:bg-purple-900/50', icon: 'text-purple-600 dark:text-purple-400' },
                      { bg: 'bg-orange-100 dark:bg-orange-900/50', icon: 'text-orange-600 dark:text-orange-400' }
                    ];
                    const color = colors[index];
                    
                    return (
                      <div key={index} className="text-center group">
                        <div className="bg-white dark:bg-slate-700 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                          <div className={`${color.bg} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                            <IconComponent className={`w-8 h-8 ${color.icon}`} />
                          </div>
                          <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{partnership.title}</h4>
                          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{partnership.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Statistics */}
          <AnimatedSection animation="slide-up" delay={1000}>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">{t.statsTitle}</h3>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              {t.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                    <div className="text-white/90">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* CTA Section */}
          <AnimatedSection animation="scale-in" delay={1200}>
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-700 dark:via-purple-700 dark:to-pink-700 rounded-3xl p-12 text-white text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 animate-pulse"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <Zap className="w-12 h-12 mr-4" />
                  <h3 className="text-3xl lg:text-4xl font-bold">{t.ctaTitle}</h3>
                </div>
                <p className="text-xl mb-8 opacity-90 max-w-4xl mx-auto leading-relaxed">
                  {t.ctaDescription}
                </p>
                <button 
                  onClick={() => setIsApplicationModalOpen(true)}
                  className="group bg-white text-blue-600 dark:bg-slate-800 dark:text-blue-400 px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl hover:shadow-3xl btn-animate relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center space-x-3">
                    <span>{t.applyNow}</span>
                    <Zap className="w-5 h-5 group-hover:animate-pulse" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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

export default PartnerUniversities;