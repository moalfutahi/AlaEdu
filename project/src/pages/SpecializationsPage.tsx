import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Stethoscope, Code, Wrench, Plane, Zap, Building, Scale, Palette, BookOpen, Users, Award, Star, ChevronRight, Target, Globe } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ApplicationModal from '../components/ApplicationModal';

interface SpecializationsPageProps {
  language: 'ar' | 'en' | 'tr';
}

const SpecializationsPage: React.FC<SpecializationsPageProps> = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSpecialization, setSelectedSpecialization] = useState<any>(null);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);

  const content = {
    ar: {
      title: 'التخصصات المتاحة',
      subtitle: 'اكتشف مجالات الدراسة في أفضل الجامعات',
      description: 'استكشف مجموعة واسعة من التخصصات الأكاديمية المتاحة في جامعات قبرص التركية واختر المجال الذي يناسب شغفك وأهدافك المهنية',
      backToHome: 'العودة للرئيسية',
      searchPlaceholder: 'ابحث في التخصصات...',
      filterByCategory: 'تصفية حسب الفئة',
      categories: {
        all: 'جميع التخصصات',
        medical: 'التخصصات الطبية',
        engineering: 'الهندسة والتكنولوجيا',
        business: 'إدارة الأعمال والاقتصاد',
        law: 'القانون والعلوم السياسية',
        arts: 'الفنون والتصميم',
        humanities: 'العلوم الإنسانية',
        sciences: 'العلوم الطبيعية'
      },
      applyNow: 'تقدم الآن',
      learnMore: 'اعرف المزيد',
      duration: 'المدة',
      language: 'لغة التدريس',
      universities: 'الجامعات المتاحة',
      careerOpportunities: 'الفرص المهنية',
      admissionRequirements: 'متطلبات القبول',
      tuitionRange: 'نطاق الرسوم',
      scholarships: 'المنح المتاحة',
      specializations: [
        {
          id: 'medicine',
          category: 'medical',
          name: 'الطب والجراحة',
          nameEn: 'Medicine & Surgery',
          icon: Stethoscope,
          duration: '6 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$8,000 - $15,000',
          scholarships: 'متاحة حتى 50%',
          description: 'برنامج شامل لإعداد أطباء مؤهلين قادرين على تشخيص وعلاج الأمراض المختلفة. يشمل التدريب العملي في المستشفيات الجامعية المتطورة.',
          universities: ['جامعة الشرق الأدنى', 'جامعة كيرينيا'],
          careerOpportunities: [
            'طبيب عام',
            'طبيب متخصص',
            'جراح',
            'طبيب طوارئ',
            'باحث طبي'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة بمعدل عالي',
            'اجتياز امتحان القبول الطبي',
            'إتقان اللغة الإنجليزية',
            'مقابلة شخصية'
          ],
          highlights: [
            'مستشفى جامعي حديث',
            'تدريب عملي مكثف',
            'أعضاء هيئة تدريس دوليين',
            'اعتماد دولي'
          ]
        },
        {
          id: 'dentistry',
          category: 'medical',
          name: 'طب الأسنان',
          nameEn: 'Dentistry',
          icon: Stethoscope,
          duration: '5 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$7,000 - $12,000',
          scholarships: 'متاحة حتى 40%',
          description: 'تخصص يركز على صحة الفم والأسنان، يشمل التشخيص والعلاج والوقاية من أمراض الفم والأسنان واللثة.',
          universities: ['جامعة الشرق الأدنى', 'جامعة شرق البحر المتوسط'],
          careerOpportunities: [
            'طبيب أسنان عام',
            'أخصائي تقويم الأسنان',
            'جراح الفم والوجه والفكين',
            'أخصائي أمراض اللثة',
            'طبيب أسنان الأطفال'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'درجات عالية في العلوم',
            'اختبار اللغة الإنجليزية',
            'مهارات يدوية جيدة'
          ],
          highlights: [
            'عيادات أسنان متطورة',
            'أحدث التقنيات',
            'تدريب عملي مكثف',
            'فرص عمل ممتازة'
          ]
        },
        {
          id: 'computer-engineering',
          category: 'engineering',
          name: 'هندسة الحاسوب',
          nameEn: 'Computer Engineering',
          icon: Code,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$4,000 - $8,000',
          scholarships: 'متاحة حتى 45%',
          description: 'تخصص يجمع بين الهندسة الكهربائية وعلوم الحاسوب، يركز على تصميم وتطوير أنظمة الحاسوب والبرمجيات.',
          universities: ['جامعة شرق البحر المتوسط', 'الجامعة الدولية لقبرص', 'جامعة فاينل'],
          careerOpportunities: [
            'مهندس برمجيات',
            'مطور تطبيقات',
            'مهندس أنظمة',
            'أخصائي أمن سيبراني',
            'مهندس ذكاء اصطناعي'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'درجات جيدة في الرياضيات',
            'مهارات منطقية قوية',
            'شغف بالتكنولوجيا'
          ],
          highlights: [
            'مختبرات حاسوب متطورة',
            'مناهج حديثة',
            'مشاريع عملية',
            'فرص تدريب في الشركات'
          ]
        },
        {
          id: 'civil-engineering',
          category: 'engineering',
          name: 'الهندسة المدنية',
          nameEn: 'Civil Engineering',
          icon: Building,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$3,500 - $7,000',
          scholarships: 'متاحة حتى 35%',
          description: 'تخصص يركز على تصميم وبناء وصيانة البنية التحتية مثل الطرق والجسور والمباني والسدود.',
          universities: ['جامعة شرق البحر المتوسط', 'جامعة الشرق الأدنى'],
          careerOpportunities: [
            'مهندس مدني',
            'مهندس إنشائي',
            'مهندس طرق',
            'مدير مشاريع',
            'استشاري هندسي'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'درجات جيدة في الرياضيات والفيزياء',
            'قدرة على التفكير المكاني',
            'مهارات حل المشكلات'
          ],
          highlights: [
            'مختبرات هندسية متقدمة',
            'مشاريع تطبيقية',
            'زيارات ميدانية',
            'شراكات مع شركات البناء'
          ]
        },
        {
          id: 'business-administration',
          category: 'business',
          name: 'إدارة الأعمال',
          nameEn: 'Business Administration',
          icon: Users,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$3,000 - $6,000',
          scholarships: 'متاحة حتى 40%',
          description: 'تخصص شامل يغطي جميع جوانب إدارة الأعمال من التسويق والمالية إلى الموارد البشرية والإدارة الاستراتيجية.',
          universities: ['جميع الجامعات'],
          careerOpportunities: [
            'مدير عام',
            'مدير تسويق',
            'مدير مالي',
            'مدير موارد بشرية',
            'رائد أعمال'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'مهارات تواصل جيدة',
            'قدرة على القيادة',
            'اهتمام بعالم الأعمال'
          ],
          highlights: [
            'مناهج عملية',
            'دراسات حالة حقيقية',
            'تدريب في الشركات',
            'شبكة خريجين قوية'
          ]
        },
        {
          id: 'aviation',
          category: 'engineering',
          name: 'هندسة الطيران',
          nameEn: 'Aviation Engineering',
          icon: Plane,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$5,000 - $10,000',
          scholarships: 'متاحة حتى 30%',
          description: 'تخصص متقدم يركز على تصميم وصيانة وتشغيل الطائرات والأنظمة الجوية المختلفة.',
          universities: ['جامعة كيرينيا', 'جامعة جيرنا الأمريكية'],
          careerOpportunities: [
            'مهندس طيران',
            'طيار',
            'مراقب جوي',
            'مهندس صيانة طائرات',
            'مدير مطار'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'درجات ممتازة في الرياضيات والفيزياء',
            'فحص طبي شامل',
            'اختبار نظر ممتاز'
          ],
          highlights: [
            'محاكيات طيران متطورة',
            'تدريب عملي على الطائرات',
            'شراكات مع شركات الطيران',
            'فرص عمل دولية'
          ]
        },
        {
          id: 'petroleum-engineering',
          category: 'engineering',
          name: 'هندسة النفط',
          nameEn: 'Petroleum Engineering',
          icon: Zap,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$4,500 - $9,000',
          scholarships: 'متاحة حتى 35%',
          description: 'تخصص فريد يركز على استخراج وتكرير النفط والغاز الطبيعي، مع التركيز على التقنيات الحديثة والاستدامة البيئية.',
          universities: ['الجامعة الدولية لقبرص'],
          careerOpportunities: [
            'مهندس نفط',
            'مهندس خزانات',
            'مهندس حفر',
            'مهندس إنتاج',
            'استشاري طاقة'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'درجات عالية في الرياضيات والكيمياء',
            'قدرة على العمل في بيئات صعبة',
            'مهارات تحليلية قوية'
          ],
          highlights: [
            'مختبرات متخصصة',
            'تقنيات حديثة',
            'تدريب في الشركات النفطية',
            'رواتب عالية'
          ]
        },
        {
          id: 'law',
          category: 'law',
          name: 'القانون',
          nameEn: 'Law',
          icon: Scale,
          duration: '4 سنوات',
          language: 'الإنجليزية/التركية',
          tuitionRange: '$3,500 - $7,000',
          scholarships: 'متاحة حتى 30%',
          description: 'دراسة شاملة للقانون المحلي والدولي، تشمل القانون المدني والجنائي والتجاري والدولي.',
          universities: ['جامعة شرق البحر المتوسط', 'جامعة الشرق الأدنى'],
          careerOpportunities: [
            'محامي',
            'قاضي',
            'مستشار قانوني',
            'محكم',
            'دبلوماسي'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'مهارات تحليلية قوية',
            'قدرة على الحفظ والفهم',
            'مهارات تواصل ممتازة'
          ],
          highlights: [
            'مكتبة قانونية ضخمة',
            'محاكم تدريبية',
            'أساتذة خبراء',
            'تدريب في المحاكم'
          ]
        },
        {
          id: 'graphic-design',
          category: 'arts',
          name: 'التصميم الجرافيكي',
          nameEn: 'Graphic Design',
          icon: Palette,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$3,000 - $6,000',
          scholarships: 'متاحة حتى 35%',
          description: 'تخصص إبداعي يركز على التصميم البصري والاتصال المرئي باستخدام أحدث البرامج والتقنيات.',
          universities: ['جامعة شرق البحر المتوسط', 'جامعة الشرق الأدنى'],
          careerOpportunities: [
            'مصمم جرافيك',
            'مصمم مواقع',
            'مدير إبداعي',
            'مصمم هوية بصرية',
            'مصمم إعلانات'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'موهبة فنية',
            'إبداع وخيال',
            'معرفة أساسية بالحاسوب'
          ],
          highlights: [
            'استوديوهات تصميم متطورة',
            'برامج تصميم حديثة',
            'مشاريع حقيقية',
            'معارض فنية'
          ]
        },
        {
          id: 'psychology',
          category: 'humanities',
          name: 'علم النفس',
          nameEn: 'Psychology',
          icon: BookOpen,
          duration: '4 سنوات',
          language: 'الإنجليزية',
          tuitionRange: '$3,200 - $6,500',
          scholarships: 'متاحة حتى 30%',
          description: 'دراسة السلوك البشري والعمليات العقلية، مع التركيز على التطبيقات العملية في العلاج والاستشارة.',
          universities: ['جامعة شرق البحر المتوسط', 'الجامعة الدولية لقبرص'],
          careerOpportunities: [
            'أخصائي نفسي',
            'مستشار نفسي',
            'باحث نفسي',
            'أخصائي موارد بشرية',
            'معالج نفسي'
          ],
          admissionRequirements: [
            'شهادة الثانوية العامة',
            'مهارات تواصل ممتازة',
            'تعاطف وفهم للآخرين',
            'صبر واستقرار عاطفي'
          ],
          highlights: [
            'مختبرات نفسية',
            'تدريب عملي',
            'أساتذة متخصصون',
            'عيادات نفسية'
          ]
        }
      ],
      popularSpecializations: 'التخصصات الأكثر طلباً',
      newSpecializations: 'التخصصات الجديدة',
      highDemandSpecializations: 'التخصصات عالية الطلب',
      contactTitle: 'هل تحتاج مساعدة في اختيار التخصص؟',
      contactDescription: 'فريق الاستشارات التعليمية جاهز لمساعدتك في اختيار التخصص المناسب'
    },
    en: {
      title: 'Available Specializations',
      subtitle: 'Discover Study Fields at Top Universities',
      description: 'Explore a wide range of academic specializations available at Northern Cyprus universities and choose the field that matches your passion and career goals',
      backToHome: 'Back to Home',
      searchPlaceholder: 'Search specializations...',
      filterByCategory: 'Filter by Category',
      categories: {
        all: 'All Specializations',
        medical: 'Medical Specializations',
        engineering: 'Engineering & Technology',
        business: 'Business & Economics',
        law: 'Law & Political Science',
        arts: 'Arts & Design',
        humanities: 'Humanities',
        sciences: 'Natural Sciences'
      },
      applyNow: 'Apply Now',
      learnMore: 'Learn More',
      duration: 'Duration',
      language: 'Language',
      universities: 'Available Universities',
      careerOpportunities: 'Career Opportunities',
      admissionRequirements: 'Admission Requirements',
      tuitionRange: 'Tuition Range',
      scholarships: 'Available Scholarships',
      specializations: [
        // English versions of specializations would go here
      ],
      popularSpecializations: 'Most Popular Specializations',
      newSpecializations: 'New Specializations',
      highDemandSpecializations: 'High Demand Specializations',
      contactTitle: 'Need Help Choosing a Specialization?',
      contactDescription: 'Our educational consultancy team is ready to help you choose the right specialization'
    },
    tr: {
      title: 'Mevcut Uzmanlıklar',
      subtitle: 'En İyi Üniversitelerde Çalışma Alanlarını Keşfedin',
      description: 'Kuzey Kıbrıs üniversitelerinde mevcut geniş akademik uzmanlık yelpazesini keşfedin ve tutkunuza ve kariyer hedeflerinize uygun alanı seçin',
      backToHome: 'Ana Sayfaya Dön',
      searchPlaceholder: 'Uzmanlıklarda ara...',
      filterByCategory: 'Kategoriye Göre Filtrele',
      categories: {
        all: 'Tüm Uzmanlıklar',
        medical: 'Tıp Uzmanlıkları',
        engineering: 'Mühendislik ve Teknoloji',
        business: 'İşletme ve Ekonomi',
        law: 'Hukuk ve Siyaset Bilimi',
        arts: 'Sanat ve Tasarım',
        humanities: 'Beşeri Bilimler',
        sciences: 'Doğa Bilimleri'
      },
      applyNow: 'Şimdi Başvur',
      learnMore: 'Daha Fazla Bilgi',
      duration: 'Süre',
      language: 'Dil',
      universities: 'Mevcut Üniversiteler',
      careerOpportunities: 'Kariyer Fırsatları',
      admissionRequirements: 'Kabul Şartları',
      tuitionRange: 'Öğrenim Ücreti Aralığı',
      scholarships: 'Mevcut Burslar',
      specializations: [
        // Turkish versions of specializations would go here
      ],
      popularSpecializations: 'En Popüler Uzmanlıklar',
      newSpecializations: 'Yeni Uzmanlıklar',
      highDemandSpecializations: 'Yüksek Talep Gören Uzmanlıklar',
      contactTitle: 'Uzmanlık Seçiminde Yardıma İhtiyacınız Var mı?',
      contactDescription: 'Eğitim danışmanlığı ekibimiz doğru uzmanlığı seçmenize yardımcı olmaya hazır'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const filteredSpecializations = t.specializations.filter(spec => {
    const matchesSearch = spec.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         spec.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         spec.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || spec.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularSpecs = t.specializations.filter(spec => 
    ['medicine', 'computer-engineering', 'business-administration', 'aviation'].includes(spec.id)
  );

  const handleApplyNow = (specialization: any) => {
    setSelectedSpecialization(specialization);
    setIsApplicationModalOpen(true);
  };

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-white">
        {/* Hero Section */}
        <section className="py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-400/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection animation="fade-in" delay={200}>
              <div className="text-center mb-12">
                <button
                  onClick={() => window.location.href = '/#/'}
                  className={`flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300 mb-6 mx-auto ${isRTL ? 'space-x-reverse' : ''}`}
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>{t.backToHome}</span>
                </button>
                
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {t.title}
                  </h1>
                </div>
                
                <p className="text-2xl text-blue-300 font-semibold mb-6">
                  {t.subtitle}
                </p>
                
                <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
                  {t.description}
                </p>
              </div>
            </AnimatedSection>

            {/* Search and Filter */}
            <AnimatedSection animation="slide-up" delay={400}>
              <div className="max-w-4xl mx-auto mb-12">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text" 
                        placeholder={t.searchPlaceholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-white/70 text-white"
                      />
                    </div>
                    
                    <div className="relative">
                      <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/20 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white appearance-none"
                      >
                        {Object.entries(t.categories).map(([key, label]) => (
                          <option key={key} value={key} className="bg-slate-800 text-white">
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Popular Specializations */}
        {searchTerm === '' && selectedCategory === 'all' && (
          <section className="py-16 bg-slate-800">
            <div className="container mx-auto px-4">
              <AnimatedSection animation="slide-up" delay={200}>
                <div className="text-center mb-12">
                  <div className="flex items-center justify-center mb-4">
                    <Star className="w-6 h-6 text-yellow-500 mr-2" />
                    <h2 className="text-3xl font-bold text-white">{t.popularSpecializations}</h2>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {popularSpecs.map((spec, index) => {
                    const IconComponent = spec.icon;
                    const colors = ['from-red-500 to-pink-600', 'from-blue-500 to-cyan-600', 'from-green-500 to-emerald-600', 'from-purple-500 to-pink-600'];
                    
                    return (
                      <div key={spec.id} className="bg-slate-700 rounded-xl p-6 hover:bg-slate-600 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl">
                        <div className={`bg-gradient-to-r ${colors[index]} w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {language === 'ar' ? spec.name : 
                           language === 'en' ? spec.nameEn : 
                           spec.nameEn}
                        </h3>
                        <p className="text-slate-300 text-sm mb-3">
                          {language === 'ar' ? spec.duration : 
                           language === 'en' ? spec.duration.replace('سنوات', 'years') : 
                           spec.duration.replace('سنوات', 'yıl')}
                        </p>
                        <p className="text-slate-400 text-sm line-clamp-3">
                          {language === 'ar' ? spec.description : 
                           language === 'en' ? 'Comprehensive program to prepare qualified specialists in this field.' : 
                           'Bu alanda nitelikli uzmanlar yetiştirmek için kapsamlı program.'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </AnimatedSection>
            </div>
          </section>
        )}

        {/* Specializations Grid */}
        <section className="py-16 bg-slate-900">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredSpecializations.map((spec, index) => {
                const IconComponent = spec.icon;
                const categoryColors = {
                  medical: 'from-red-500 to-pink-600',
                  engineering: 'from-blue-500 to-cyan-600',
                  business: 'from-green-500 to-emerald-600',
                  law: 'from-purple-500 to-indigo-600',
                  arts: 'from-pink-500 to-rose-600',
                  humanities: 'from-orange-500 to-yellow-600',
                  sciences: 'from-teal-500 to-blue-600'
                };
                
                return (
                  <AnimatedSection key={spec.id} animation="slide-up" delay={200 + index * 100}>
                    <div className="bg-slate-800 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className={`bg-gradient-to-r ${categoryColors[spec.category as keyof typeof categoryColors]} w-12 h-12 rounded-full flex items-center justify-center`}>
                            <IconComponent className="w-6 h-6 text-white" />
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-slate-400">{t.duration}</div>
                            <div className="text-sm font-medium text-white">{spec.duration}</div>
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2">{spec.name}</h3>
                        <p className="text-slate-400 text-sm mb-4">{spec.nameEn}</p>
                        
                        <p className="text-slate-300 text-sm mb-6 leading-relaxed line-clamp-3">
                          {spec.description}
                        </p>
                        
                        <div className="space-y-3 mb-6">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">{t.language}:</span>
                            <span className="text-white text-sm font-medium">{spec.language}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">{t.tuitionRange}:</span>
                            <span className="text-green-400 text-sm font-medium">{spec.tuitionRange}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">{t.scholarships}:</span>
                            <span className="text-yellow-400 text-sm font-medium">{spec.scholarships}</span>
                          </div>
                        </div>
                        
                        <div className="mb-6">
                          <h5 className="text-sm font-semibold text-white mb-2">
                            {language === 'ar' ? t.universities : 
                             language === 'en' ? 'Available Universities' : 
                             'Mevcut Üniversiteler'}
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {spec.universities.slice(0, 2).map((uni, uIndex) => (
                              <span 
                                key={uIndex} 
                                className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs"
                              >
                                {uni}
                              </span>
                            ))}
                            {spec.universities.length > 2 && (
                              <span className="px-2 py-1 bg-gray-600/20 text-gray-400 rounded-full text-xs">
                                +{spec.universities.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <button 
                            onClick={() => handleApplyNow(spec)}
                            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                          >
                            {t.applyNow}
                          </button>
                          <button className="border border-blue-600 text-blue-400 py-2 px-4 rounded-lg hover:bg-blue-600 hover:text-white transition-colors font-medium text-sm">
                            {t.learnMore}
                          </button>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>

            {filteredSpecializations.length === 0 && (
              <div className="text-center py-12">
                <Target className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">لم نجد أي تخصصات</h3>
                <p className="text-slate-400">جرب البحث بكلمات مختلفة أو تغيير الفئة</p>
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-4">
            <AnimatedSection animation="scale-in" delay={200}>
              <div className="text-center text-white">
                <div className="flex items-center justify-center mb-6">
                  <Globe className="w-12 h-12 mr-4" />
                  <h3 className="text-3xl font-bold">{t.contactTitle}</h3>
                </div>
                <p className="text-xl mb-8 opacity-90">
                  {t.contactDescription}
                </p>
                <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                  <a
                    href="tel:+901234567890"
                    className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>+90 123 456 7890</span>
                  </a>
                  <a
                    href="mailto:info@alaaeducational.com"
                    className="bg-white/20 text-white border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>info@alaaeducational.com</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>

      {/* Application Modal */}
      <ApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={() => setIsApplicationModalOpen(false)}
        language={language}
      />
    </>
  );
};

export default SpecializationsPage;