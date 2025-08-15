import React, { useState } from 'react';
import { Stethoscope, Code, Wrench, Plane, Zap, Building, ChevronDown, ChevronUp, Briefcase, TrendingUp, DollarSign, Target, ChevronRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface SpecializationsProps {
  language: 'ar' | 'en' | 'tr';
}

const Specializations: React.FC<SpecializationsProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState<'medical' | 'engineering' | 'business' | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'التخصصات المتاحة',
      description: 'استعد لمستقبل متميز مع التخصصات الرائدة في جامعات قبرص التركية. اكتشف مجالات الدراسة المتنوعة واختر ما يناسب شغفك.',
      medicalTitle: 'التخصصات الطبية',
      medicalDescription: 'استعد لمستقبل متميز في مجال الطب مع التخصصات الطبية الرائدة في جامعات قبرص التركية. اكتسب المعرفة من نخبة من الأكاديميين والخبراء الدوليين',
      engineeringTitle: 'التكنولوجيا والهندسة',
      engineeringDescription: 'أطلق العنان لإمكاناتك في عالم التكنولوجيا والهندسة مع التخصصات المتاحة في جامعات قبرص التركية، حيث الابتكار يلتقي بالإبداع لتحويل الأفكار إلى واقع ملموس',
      businessTitle: 'إدارة الأعمال والاقتصاد',
      businessDescription: 'ادخل عالم الأعمال والاقتصاد مع تخصصات متطورة تؤهلك لقيادة الشركات والمؤسسات في عصر الاقتصاد الرقمي والعولمة',
      medicalSpecs: [
        {
          title: 'الطب والجراحة',
          description: 'احصل على تعليم عالي يؤهلك للعمل في أهم المستشفيات والمراكز الطبية، واكتسب مهارات جراحية تضعك في مقدمة مجالك'
        },
        {
          title: 'الطب النفسي',
          description: 'تعلم كيفية تقديم الدعم والعلاج الفعّال للمرضى النفسيين، وافتح أمامك أبواب العمل في المستشفيات النفسية والمراكز الصحية'
        },
        {
          title: 'الطب البديل',
          description: 'اكتشف أسرار العلاجات الطبية البديلة مثل الأكلمة والأيورفيدا، وكن جزءاً من مستقبل الرعاية الصحية المتكاملة'
        },
        {
          title: 'الطب العام',
          description: 'كن المحور الرئيسي في تقديم الرعاية الصحية الأولية، وساهم في تحسين حياة المرضى يومياً من خلال التشخيص والعلاج السريع والفعّال'
        }
      ],
      engineeringSpecs: [
        {
          title: 'هندسة البرمجيات وتقنية المعلومات',
          description: 'يعد هذا التخصص من أكثر المجالات طلباً في سوق العمل، حيث يساهم في تحسين الكفاءة وتعزيز الابتكار في مختلف الصناعات'
        },
        {
          title: 'الهندسة الكهربائية والإلكترونية',
          description: 'تقنيات الطاقة والاتصالات المتطورة مع التطبيق العملي في أحدث المختبرات'
        },
        {
          title: 'الهندسة المعمارية',
          description: 'تصميم المباني المستدامة والعمارة الحديثة بشكل منهجي متطور وبمعدات تساعد على التطبيق العملي'
        },
        {
          title: 'الهندسة الميكانيكية',
          description: 'تطوير الأنظمة الميكانيكية المتقدمة المتعلقة بالسيارات إلى الأجهزة الكهربائية'
        },
        {
          title: 'طيران',
          description: 'حلق نحو آفاق جديدة مع تخصص الطيران! اكتسب المهارات التقنية اللازمة لصيانة وتصميم الطائرات والنظم الجوية'
        },
        {
          title: 'نفط',
          description: 'اجعل من حلمك المهني في مجال النفط حقيقة مع برامج جامعات قبرص التركية المتطورة، علم فريد ومهم ينقلك إلى علوم الطاقة'
        }
      ],
      businessSpecs: [
        {
          title: 'إدارة الأعمال',
          description: 'تعلم أساسيات إدارة الشركات والمؤسسات، وطور مهاراتك في القيادة والتخطيط الاستراتيجي لتصبح قائداً في عالم الأعمال'
        },
        {
          title: 'الاقتصاد',
          description: 'فهم الأسواق المالية والاقتصادية العالمية، وتحليل البيانات الاقتصادية لاتخاذ قرارات استثمارية ذكية'
        },
        {
          title: 'المحاسبة والمالية',
          description: 'احترف إدارة الأموال والاستثمارات، وتعلم كيفية تحليل البيانات المالية وإعداد التقارير المحاسبية'
        },
        {
          title: 'التسويق الرقمي',
          description: 'ادخل عالم التسويق الحديث واستراتيجيات الإعلان الرقمي، وتعلم كيفية بناء العلامات التجارية في العصر الرقمي'
        },
        {
          title: 'ريادة الأعمال',
          description: 'طور مهاراتك في إنشاء وإدارة المشاريع الناشئة، وتعلم كيفية تحويل الأفكار الإبداعية إلى مشاريع ناجحة'
        },
        {
          title: 'التجارة الدولية',
          description: 'تخصص في التجارة العالمية والاستيراد والتصدير، وفهم قوانين التجارة الدولية والأسواق العالمية'
        }
      ],
      finalTitle: 'انضم إلينا في جامعات قبرص التركية',
      finalDescription: 'واستعد لتحقيق حلمك الأكاديمي والمهني في بيئة تعليمية مشوقة وداعمة نحو مستقبل أكثر إشراقاً',
      chooseSpecialization: 'اختر تخصصك الآن',
      selectCategory: 'اختر فئة التخصص',
      exploreAll: 'استكشف جميع التخصصات',
      viewDetails: 'عرض التفاصيل'
    },
    en: {
      title: 'Available Specializations',
      description: 'Prepare for a distinguished future with leading specializations at Northern Cyprus universities. Discover diverse study fields and choose what suits your passion.',
      medicalTitle: 'Medical Specializations',
      medicalDescription: 'Prepare for a distinguished future in medicine with leading medical specializations at Northern Cyprus universities. Gain knowledge from elite academics and international experts',
      engineeringTitle: 'Technology and Engineering',
      engineeringDescription: 'Unleash your potential in the world of technology and engineering with available specializations at Northern Cyprus universities, where innovation meets creativity to transform ideas into tangible reality',
      businessTitle: 'Business Administration and Economics',
      businessDescription: 'Enter the world of business and economics with advanced specializations that qualify you to lead companies and institutions in the era of digital economy and globalization',
      medicalSpecs: [
        {
          title: 'Medicine and Surgery',
          description: 'Get high-quality education that qualifies you to work in the most important hospitals and medical centers, and acquire surgical skills that put you at the forefront of your field'
        },
        {
          title: 'Psychiatry',
          description: 'Learn how to provide effective support and treatment for psychiatric patients, and open doors to work in psychiatric hospitals and health centers'
        },
        {
          title: 'Alternative Medicine',
          description: 'Discover the secrets of alternative medical treatments such as acupuncture and Ayurveda, and be part of the future of integrated healthcare'
        },
        {
          title: 'General Medicine',
          description: 'Be the main hub in providing primary healthcare, and contribute to improving patients\' lives daily through quick and effective diagnosis and treatment'
        }
      ],
      engineeringSpecs: [
        {
          title: 'Software Engineering and Information Technology',
          description: 'This specialization is one of the most in-demand fields in the job market, contributing to improving efficiency and enhancing innovation in various industries'
        },
        {
          title: 'Electrical and Electronic Engineering',
          description: 'Advanced energy and communication technologies with practical application in the latest laboratories'
        },
        {
          title: 'Architectural Engineering',
          description: 'Design sustainable buildings and modern architecture in an advanced systematic way with equipment that helps practical application'
        },
        {
          title: 'Mechanical Engineering',
          description: 'Develop advanced mechanical systems related to cars and electrical appliances'
        },
        {
          title: 'Aviation',
          description: 'Soar towards new horizons with aviation specialization! Acquire the technical skills necessary for aircraft maintenance and design and aviation systems'
        },
        {
          title: 'Petroleum',
          description: 'Make your professional dream in the oil field a reality with advanced Northern Cyprus university programs, a unique and important science that takes you to energy sciences'
        }
      ],
      businessSpecs: [
        {
          title: 'Business Administration',
          description: 'Learn the fundamentals of managing companies and institutions, and develop your leadership and strategic planning skills to become a leader in the business world'
        },
        {
          title: 'Economics',
          description: 'Understand global financial and economic markets, and analyze economic data to make smart investment decisions'
        },
        {
          title: 'Accounting and Finance',
          description: 'Master money and investment management, and learn how to analyze financial data and prepare accounting reports'
        },
        {
          title: 'Digital Marketing',
          description: 'Enter the world of modern marketing and digital advertising strategies, and learn how to build brands in the digital age'
        },
        {
          title: 'Entrepreneurship',
          description: 'Develop your skills in creating and managing startups, and learn how to turn creative ideas into successful projects'
        },
        {
          title: 'International Trade',
          description: 'Specialize in global trade and import/export, and understand international trade laws and global markets'
        }
      ],
      finalTitle: 'Join Us at Northern Cyprus Universities',
      finalDescription: 'And prepare to achieve your academic and professional dream in an exciting and supportive educational environment towards a brighter future',
      chooseSpecialization: 'Choose Your Specialization Now',
      selectCategory: 'Select Specialization Category',
      exploreAll: 'Explore All Specializations',
      viewDetails: 'View Details'
    },
    tr: {
      title: 'Mevcut Uzmanlıklar',
      description: 'Kuzey Kıbrıs üniversitelerinde önde gelen uzmanlıklarla seçkin bir geleceğe hazırlanın. Çeşitli çalışma alanlarını keşfedin ve tutkunuza uygun olanı seçin.',
      medicalTitle: 'Tıp Uzmanlıkları',
      medicalDescription: 'Kuzey Kıbrıs üniversitelerinde önde gelen tıp uzmanlıklarıyla tıp alanında seçkin bir geleceğe hazırlanın. Seçkin akademisyenlerden ve uluslararası uzmanlardan bilgi edinin',
      engineeringTitle: 'Teknoloji ve Mühendislik',
      engineeringDescription: 'Kuzey Kıbrıs üniversitelerinde mevcut uzmanlıklarla teknoloji ve mühendislik dünyasındaki potansiyelinizi ortaya çıkarın, burada yenilik, fikirleri somut gerçeğe dönüştürmek için yaratıcılıkla buluşuyor',
      businessTitle: 'İşletme ve Ekonomi',
      businessDescription: 'Dijital ekonomi ve küreselleşme çağında şirketleri ve kurumları yönetmeye hazırlayan gelişmiş uzmanlıklarla işletme ve ekonomi dünyasına girin',
      medicalSpecs: [
        {
          title: 'Tıp ve Cerrahi',
          description: 'En önemli hastanelerde ve tıp merkezlerinde çalışmanızı sağlayacak yüksek kaliteli eğitim alın ve sizi alanınızın ön saflarına taşıyacak cerrahi beceriler edinin'
        },
        {
          title: 'Psikiyatri',
          description: 'Psikiyatri hastalarına etkili destek ve tedavi sağlamayı öğrenin ve psikiyatri hastanelerinde ve sağlık merkezlerinde çalışma kapılarını açın'
        },
        {
          title: 'Alternatif Tıp',
          description: 'Akupunktur ve Ayurveda gibi alternatif tıbbi tedavilerin sırlarını keşfedin ve entegre sağlık hizmetlerinin geleceğinin bir parçası olun'
        },
        {
          title: 'Genel Tıp',
          description: 'Birincil sağlık hizmeti sağlamada ana merkez olun ve hızlı ve etkili teşhis ve tedavi yoluyla hastaların yaşamlarını günlük olarak iyileştirmeye katkıda bulunun'
        }
      ],
      engineeringSpecs: [
        {
          title: 'Yazılım Mühendisliği ve Bilgi Teknolojisi',
          description: 'Bu uzmanlık, iş piyasasında en çok talep gören alanlardan biridir, çeşitli endüstrilerde verimliliği artırmaya ve yeniliği geliştirmeye katkıda bulunur'
        },
        {
          title: 'Elektrik ve Elektronik Mühendisliği',
          description: 'En son laboratuvarlarda pratik uygulamalı gelişmiş enerji ve iletişim teknolojileri'
        },
        {
          title: 'Mimarlık Mühendisliği',
          description: 'Sürdürülebilir binaları ve modern mimariyi, pratik uygulamaya yardımcı olan ekipmanlarla gelişmiş sistematik bir şekilde tasarlayın'
        },
        {
          title: 'Makine Mühendisliği',
          description: 'Arabalardan elektrikli cihazlara kadar ilgili gelişmiş mekanik sistemleri geliştirin'
        },
        {
          title: 'Havacılık',
          description: 'Havacılık uzmanlığıyla yeni ufuklara doğru yükselin! Uçak bakımı ve tasarımı ve havacılık sistemleri için gerekli teknik becerileri edinin'
        },
        {
          title: 'Petrol',
          description: 'Petrol alanındaki profesyonel hayalinizi gelişmiş Kuzey Kıbrıs üniversite programlarıyla gerçeğe dönüştürün, sizi enerji bilimlerine taşıyan benzersiz ve önemli bir bilim'
        }
      ],
      businessSpecs: [
        {
          title: 'İşletme Yönetimi',
          description: 'Şirketleri ve kurumları yönetmenin temellerini öğrenin ve iş dünyasında lider olmak için liderlik ve stratejik planlama becerilerinizi geliştirin'
        },
        {
          title: 'Ekonomi',
          description: 'Küresel finansal ve ekonomik piyasaları anlayın ve akıllı yatırım kararları vermek için ekonomik verileri analiz edin'
        },
        {
          title: 'Muhasebe ve Finans',
          description: 'Para ve yatırım yönetiminde uzmanlaşın ve finansal verileri analiz etmeyi ve muhasebe raporları hazırlamayı öğrenin'
        },
        {
          title: 'Dijital Pazarlama',
          description: 'Modern pazarlama ve dijital reklam stratejileri dünyasına girin ve dijital çağda markaları nasıl oluşturacağınızı öğrenin'
        },
        {
          title: 'Girişimcilik',
          description: 'Startup oluşturma ve yönetme becerilerinizi geliştirin ve yaratıcı fikirleri başarılı projelere dönüştürmeyi öğrenin'
        },
        {
          title: 'Uluslararası Ticaret',
          description: 'Küresel ticaret ve ithalat/ihracat konusunda uzmanlaşın ve uluslararası ticaret yasalarını ve küresel pazarları anlayın'
        }
      ],
      finalTitle: 'Kuzey Kıbrıs Üniversitelerinde Bize Katılın',
      finalDescription: 'Ve daha parlak bir geleceğe doğru heyecan verici ve destekleyici bir eğitim ortamında akademik ve profesyonel hayalinizi gerçekleştirmeye hazırlanın',
      chooseSpecialization: 'Uzmanlığınızı Şimdi Seçin',
      selectCategory: 'Uzmanlık Kategorisi Seçin',
      exploreAll: 'Tüm Uzmanlıkları Keşfedin',
      viewDetails: 'Detayları Görüntüle'
    }
  };

  const t = content[language];

  const medicalIcons = [Stethoscope, Stethoscope, Stethoscope, Stethoscope];
  const engineeringIcons = [Code, Zap, Building, Wrench, Plane, Zap];
  const businessIcons = [Briefcase, TrendingUp, DollarSign, Code, Building, TrendingUp];

  const toggleCategory = (category: 'medical' | 'engineering' | 'business') => {
    setActiveCategory(activeCategory === category ? null : category);
  };

  return (
    <section id="specializations" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-in" delay={200}>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-r from-navy-600 to-gold-500 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white">{t.title}</h2>
            </div>
            <div className="w-20 h-1 bg-navy-600 dark:bg-gold-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
              {t.description}
            </p>
            
            {/* Quick Action Button */}
            <div className="mt-6">
              <a 
                href="/#/specializations"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-navy-600 to-gold-500 text-white px-6 py-3 rounded-full font-medium hover:from-navy-700 hover:to-gold-600 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-sm"
              >
                <Target className="w-4 h-4" />
                <span>{t.exploreAll}</span>
              </a>
            </div>
          </div>
        </AnimatedSection>

        {/* Category Selection Buttons */}
        <div className="mt-12 mb-16">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <AnimatedSection animation="slide-up" delay={400}>
              <button
                onClick={() => toggleCategory('medical')}
                className={`group relative w-full px-8 py-6 rounded-2xl font-semibold text-lg transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl ${
                  activeCategory === 'medical'
                    ? 'bg-gradient-to-br from-red-500 via-pink-500 to-red-600 text-white shadow-red-500/30'
                    : 'bg-white/10 dark:bg-slate-800/50 text-white border border-red-200/30 dark:border-red-800/30 hover:border-red-400/60 dark:hover:border-red-600/60 hover:bg-red-500/20 backdrop-blur-sm'
                }`}
              >
                <div className="relative z-10">
                  <div className={`flex items-center justify-center space-x-3 mb-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className={`p-3 rounded-full transition-all duration-300 ${
                      activeCategory === 'medical' 
                        ? 'bg-white/20' 
                        : 'bg-red-500/20 group-hover:bg-red-500/30'
                    }`}>
                      <Stethoscope className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold block mb-1">{t.medicalTitle}</span>
                    <div className={`text-sm opacity-80 ${activeCategory === 'medical' ? 'block' : 'hidden'}`}>
                      4 تخصصات متاحة
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-red-400/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </AnimatedSection>

            <AnimatedSection animation="slide-up" delay={500}>
              <button
                onClick={() => toggleCategory('engineering')}
                className={`group relative w-full px-8 py-6 rounded-2xl font-semibold text-lg transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl ${
                  activeCategory === 'engineering'
                    ? 'bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-600 text-white shadow-blue-500/30'
                    : 'bg-white/10 dark:bg-slate-800/50 text-white border border-blue-200/30 dark:border-blue-800/30 hover:border-blue-400/60 dark:hover:border-blue-600/60 hover:bg-blue-500/20 backdrop-blur-sm'
                }`}
              >
                <div className="relative z-10">
                  <div className={`flex items-center justify-center space-x-3 mb-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className={`p-3 rounded-full transition-all duration-300 ${
                      activeCategory === 'engineering' 
                        ? 'bg-white/20' 
                        : 'bg-blue-500/20 group-hover:bg-blue-500/30'
                    }`}>
                      <Code className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold block mb-1">{t.engineeringTitle}</span>
                    <div className={`text-sm opacity-80 ${activeCategory === 'engineering' ? 'block' : 'hidden'}`}>
                      6 تخصصات متاحة
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </AnimatedSection>

            <AnimatedSection animation="slide-up" delay={600}>
              <button
                onClick={() => toggleCategory('business')}
                className={`group relative w-full px-8 py-6 rounded-2xl font-semibold text-lg transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl ${
                  activeCategory === 'business'
                    ? 'bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 text-white shadow-green-500/30'
                    : 'bg-white/10 dark:bg-slate-800/50 text-white border border-green-200/30 dark:border-green-800/30 hover:border-green-400/60 dark:hover:border-green-600/60 hover:bg-green-500/20 backdrop-blur-sm'
                }`}
              >
                <div className="relative z-10">
                  <div className={`flex items-center justify-center space-x-3 mb-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className={`p-3 rounded-full transition-all duration-300 ${
                      activeCategory === 'business' 
                        ? 'bg-white/20' 
                        : 'bg-green-500/20 group-hover:bg-green-500/30'
                    }`}>
                      <Briefcase className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold block mb-1">{t.businessTitle}</span>
                    <div className={`text-sm opacity-80 ${activeCategory === 'business' ? 'block' : 'hidden'}`}>
                      6 تخصصات متاحة
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </AnimatedSection>
          </div>
        </div>

        {/* Medical Specializations */}
        {activeCategory === 'medical' && (
          <div className="mb-20">
            <AnimatedSection animation="slide-up" delay={600}>
              <div className="text-center mb-12">
                <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                  {t.medicalDescription}
                </p>
              </div>
            </AnimatedSection>
            
            <div className="grid md:grid-cols-2 gap-8">
              {t.medicalSpecs.map((spec, index) => {
                const IconComponent = medicalIcons[index];
                const colors = ['text-red-600', 'text-blue-600', 'text-green-600', 'text-purple-600'];
                const bgColors = ['from-red-50 dark:from-red-900/20', 'from-blue-50 dark:from-blue-900/20', 'from-green-50 dark:from-green-900/20', 'from-purple-50 dark:from-purple-900/20'];
                const isHovered = hoveredCard === index;
                
                return (
                  <AnimatedSection key={index} animation="slide-up" delay={700 + index * 100}>
                    <div 
                      className={`bg-gradient-to-br ${bgColors[index]} to-white dark:to-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-2xl dark:shadow-slate-900/50 transition-all duration-500 transform cursor-pointer ${
                        isHovered ? 'scale-105 -translate-y-4' : 'hover:scale-102 hover:-translate-y-2'
                      }`}
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <div className="flex items-start space-x-4 space-x-reverse">
                        <div className={`flex-shrink-0 p-4 rounded-2xl transition-all duration-500 ${
                          isHovered 
                            ? 'bg-gradient-to-r from-red-500 to-pink-600 transform scale-110 rotate-12' 
                            : 'bg-red-100 dark:bg-red-900/50'
                        }`}>
                          <IconComponent className={`w-8 h-8 transition-colors duration-500 ${
                            isHovered ? 'text-white' : `${colors[index]} dark:${colors[index].replace('600', '400')}`
                          }`} />
                        </div>
                        <div>
                          <h4 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                            isHovered ? `${colors[index]} dark:${colors[index].replace('600', '400')}` : 'text-slate-800 dark:text-white'
                          }`}>{spec.title}</h4>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{spec.description}</p>
                          
                          {/* View Details Button */}
                          <div className={`mt-4 transition-all duration-300 ${
                            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                          }`}>
                            <a
                              href="/#/specializations"
                              className={`inline-flex items-center space-x-2 text-sm font-medium ${colors[index]} dark:${colors[index].replace('600', '400')} hover:underline`}
                            >
                              <span>{t.viewDetails}</span>
                              <ChevronRight className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        )}

        {/* Engineering Specializations */}
        {activeCategory === 'engineering' && (
          <div className="mb-20">
            <AnimatedSection animation="slide-up" delay={600}>
              <div className="text-center mb-12">
                <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                  {t.engineeringDescription}
                </p>
              </div>
            </AnimatedSection>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.engineeringSpecs.map((spec, index) => {
                const IconComponent = engineeringIcons[index];
                const colors = ['text-blue-600', 'text-yellow-600', 'text-gray-600', 'text-orange-600', 'text-sky-600', 'text-black dark:text-white'];
                const isHovered = hoveredCard === index + 10; // Offset to avoid conflicts
                
                return (
                  <AnimatedSection key={index} animation="slide-up" delay={700 + index * 100}>
                    <div 
                      className={`bg-gradient-to-br from-blue-50 to-white dark:from-slate-800 dark:to-slate-700 p-8 rounded-3xl shadow-lg hover:shadow-2xl dark:shadow-slate-900/50 transition-all duration-500 transform cursor-pointer ${
                        isHovered ? 'scale-105 -translate-y-4' : 'hover:scale-102 hover:-translate-y-2'
                      }`}
                      onMouseEnter={() => setHoveredCard(index + 10)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <div className="mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                          isHovered 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 transform scale-110 rotate-12' 
                            : 'bg-blue-100 dark:bg-blue-900/50'
                        }`}>
                          <IconComponent className={`w-6 h-6 transition-colors duration-500 ${
                            isHovered ? 'text-white' : colors[index]
                          }`} />
                        </div>
                      </div>
                      <h4 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                        isHovered ? 'text-blue-600 dark:text-blue-400' : 'text-slate-800 dark:text-white'
                      }`}>{spec.title}</h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{spec.description}</p>
                      
                      {/* View Details Button */}
                      <div className={`mt-4 transition-all duration-300 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      }`}>
                        <a
                          href="/#/specializations"
                          className="inline-flex items-center space-x-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <span>{t.viewDetails}</span>
                          <ChevronRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        )}

        {/* Business Specializations */}
        {activeCategory === 'business' && (
          <div className="mb-20">
            <AnimatedSection animation="slide-up" delay={600}>
              <div className="text-center mb-12">
                <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                  {t.businessDescription}
                </p>
              </div>
            </AnimatedSection>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {t.businessSpecs.map((spec, index) => {
                const IconComponent = businessIcons[index];
                const colors = ['text-green-600', 'text-blue-600', 'text-yellow-600', 'text-purple-600', 'text-teal-600', 'text-orange-600'];
                const bgColors = ['from-green-50 dark:from-green-900/20', 'from-blue-50 dark:from-blue-900/20', 'from-yellow-50 dark:from-yellow-900/20', 'from-purple-50 dark:from-purple-900/20', 'from-teal-50 dark:from-teal-900/20', 'from-orange-50 dark:from-orange-900/20'];
                const isHovered = hoveredCard === index + 20; // Offset to avoid conflicts
                
                return (
                  <AnimatedSection key={index} animation="slide-up" delay={700 + index * 100}>
                    <div 
                      className={`bg-gradient-to-br ${bgColors[index]} to-white dark:to-slate-800 p-8 rounded-3xl shadow-lg hover:shadow-2xl dark:shadow-slate-900/50 transition-all duration-500 transform cursor-pointer ${
                        isHovered ? 'scale-105 -translate-y-4' : 'hover:scale-102 hover:-translate-y-2'
                      }`}
                      onMouseEnter={() => setHoveredCard(index + 20)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <div className="mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                          isHovered 
                            ? 'bg-gradient-to-r from-green-500 to-teal-600 transform scale-110 rotate-12' 
                            : `${bgColors[index].split(' ')[0].replace('from-', 'bg-').replace('-50', '-100')} dark:bg-green-900/50`
                        }`}>
                          <IconComponent className={`w-6 h-6 transition-colors duration-500 ${
                            isHovered ? 'text-white' : `${colors[index]} dark:${colors[index].replace('600', '400')}`
                          }`} />
                        </div>
                      </div>
                      <h4 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                        isHovered ? `${colors[index]} dark:${colors[index].replace('600', '400')}` : 'text-slate-800 dark:text-white'
                      }`}>{spec.title}</h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{spec.description}</p>
                      
                      {/* View Details Button */}
                      <div className={`mt-4 transition-all duration-300 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      }`}>
                        <a
                          href="/#/specializations"
                          className={`inline-flex items-center space-x-2 text-sm font-medium ${colors[index]} dark:${colors[index].replace('600', '400')} hover:underline`}
                        >
                          <span>{t.viewDetails}</span>
                          <ChevronRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        )}

        {/* Default state when no category is selected */}
        {!activeCategory && (
          <AnimatedSection animation="scale-in" delay={600}>
            <div className="text-center py-12">
              <div className="bg-gradient-to-r from-navy-100 to-gold-100 dark:from-navy-900/20 dark:to-gold-900/20 rounded-xl p-8 max-w-xl mx-auto">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-3">{t.selectCategory}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                  {language === 'ar' ? 'اختر إحدى الفئات أعلاه لاستكشاف التخصصات المتاحة' : 
                   language === 'en' ? 'Choose one of the categories above to explore available specializations' : 
                   'Mevcut uzmanlıkları keşfetmek için yukarıdaki kategorilerden birini seçin'}
                </p>
                <div className="flex justify-center space-x-4 mb-6">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <a
                  href="/#/specializations"
                  className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <Target className="w-5 h-5" />
                  <span>{t.exploreAll}</span>
                </a>
              </div>
            </div>
          </AnimatedSection>
        )}

        <AnimatedSection animation="scale-in" delay={1000}>
          <div className="mt-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-700 dark:via-purple-700 dark:to-pink-700 rounded-3xl p-12 text-white text-center relative overflow-hidden">
            {/* Background Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-400/20 to-gold-400/20 animate-pulse"></div>
            
            <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4">{t.finalTitle}</h3>
            <p className="text-sm mb-6 opacity-90 max-w-4xl mx-auto">
              {t.finalDescription}
            </p>
            <div className={`flex flex-col sm:flex-row gap-3 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
              <a
                href="/#/specializations"
                className="bg-white text-navy-600 dark:bg-slate-800 dark:text-gold-400 px-6 py-3 rounded-full font-medium text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                {t.chooseSpecialization}
              </a>
              <a
                href="/#/universities"
                className="bg-white/20 text-white border border-white px-6 py-3 rounded-full font-medium text-sm hover:bg-white hover:text-navy-600 transition-all duration-300 transform hover:scale-105"
              >
                تصفح الجامعات
              </a>
            </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Specializations;