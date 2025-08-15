import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, MapPin, Users, Calendar, Award, Star, Globe, BookOpen, Phone, Mail, GraduationCap } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import UniversityModal from '../components/UniversityModal';

interface UniversitiesPageProps {
  language: 'ar' | 'en' | 'tr';
}

const UniversitiesPage: React.FC<UniversitiesPageProps> = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');
  const [selectedUniversity, setSelectedUniversity] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const content = {
    ar: {
      title: 'جامعات قبرص التركية',
      subtitle: 'اكتشف أفضل الجامعات المعتمدة',
      description: 'تعرف على الجامعات الرائدة في قبرص التركية واختر الجامعة التي تناسب تطلعاتك الأكاديمية',
      backToHome: 'العودة للرئيسية',
      searchPlaceholder: 'ابحث عن الجامعات...',
      filterByLocation: 'تصفية حسب الموقع',
      filterBySpecialization: 'تصفية حسب التخصص',
      locations: {
        all: 'جميع المواقع',
        nicosia: 'نيقوسيا',
        famagusta: 'فاماجوستا',
        kyrenia: 'كيرينيا'
      },
      specializations: {
        all: 'جميع التخصصات',
        medicine: 'الطب',
        engineering: 'الهندسة',
        business: 'إدارة الأعمال',
        it: 'تكنولوجيا المعلومات',
        aviation: 'الطيران',
        petroleum: 'هندسة النفط'
      },
      learnMore: 'اعرف المزيد',
      applyNow: 'تقدم الآن',
      established: 'تأسست',
      students: 'طلاب',
      programs: 'برنامج',
      ranking: 'التصنيف',
      location: 'الموقع',
      specialties: 'التخصصات الرئيسية',
      universities: [
        {
          id: 'emu',
          name: 'جامعة شرق البحر المتوسط',
          nameEn: 'Eastern Mediterranean University (EMU)',
          logo: 'EMU',
          ranking: 'الأولى في قبرص التركية والثالثة في تركيا',
          worldRanking: '601-800 عالمياً',
          location: 'فاماجوستا',
          locationEn: 'famagusta',
          established: '1979',
          students: '20,000+',
          programs: '180+',
          image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'تعتبر هذه الجامعة من الجامعات البارزة والرائدة حيث تصنف الأولى ترتيباً في قبرص التركية والثالثة في تركيا. تمتاز بحصولها على تصنيف عالمي 601-800 عالمياً.',
          specialties: ['الهندسة', 'العلوم الإنسانية', 'إدارة الأعمال', 'الفنون', 'العلوم الطبيعية'],
          specialtyCategories: ['engineering', 'business'],
          highlights: [
            'نظام التبادل إراسموس',
            'اعتمادات أوروبية وأجنبية وعربية',
            'فرص التوظيف في أي دولة أوروبية أو عربية',
            'موقع ساحلي خلاب'
          ],
          tuitionRange: '$3,500 - $8,000',
          scholarships: 'منح تصل إلى 50%'
        },
        {
          id: 'neu',
          name: 'جامعة الشرق الأدنى',
          nameEn: 'Near East University (NEU)',
          logo: 'NEU',
          ranking: 'الرائدة والأقوى في المجالات الطبية',
          worldRanking: '601-800 عالمياً',
          location: 'نيقوسيا',
          locationEn: 'nicosia',
          established: '1988',
          students: '27,000+',
          programs: '200+',
          image: 'https://images.pexels.com/photos/5212346/pexels-photo-5212346.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'تأسست جامعة نير إيست في عام 1988 كمؤسسة أكاديمية تهدف إلى تقديم تعليم عالي الجودة وفقاً للمعايير الدولية. تعتبر الرائدة والأقوى في المجالات الطبية.',
          specialties: ['الطب', 'طب الأسنان', 'الصيدلة', 'الهندسة', 'إدارة الأعمال'],
          specialtyCategories: ['medicine', 'engineering', 'business'],
          highlights: [
            'برامج أكاديمية متطورة',
            'بحث علمي متقدم',
            'تخصصات طبية متميزة',
            'مستشفى جامعي حديث'
          ],
          tuitionRange: '$4,000 - $12,000',
          scholarships: 'منح طبية تصل إلى 60%'
        },
        {
          id: 'ciu',
          name: 'الجامعة الدولية لقبرص',
          nameEn: 'Cyprus International University (CIU)',
          logo: 'CIU',
          ranking: 'واحدة من أقدم الجامعات في قبرص التركية',
          worldRanking: 'المركز 64 في الاستدامة عالمياً',
          location: 'نيقوسيا',
          locationEn: 'nicosia',
          established: '1997',
          students: '20,000+',
          programs: '150+',
          image: 'https://images.pexels.com/photos/5212347/pexels-photo-5212347.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'واحدة من أقدم الجامعات في قبرص التركية ووجهة للطلاب المتطلعين لدراسة تخصصات فريدة مثل هندسة النفط والتخصصات البحرية.',
          specialties: ['هندسة النفط', 'العلوم البحرية', 'الهندسة المعمارية', 'تكنولوجيا المعلومات', 'إدارة الأعمال'],
          specialtyCategories: ['petroleum', 'engineering', 'it', 'business'],
          highlights: [
            'النظام الأكاديمي الأمريكي الحديث',
            'تخصصات الاستدامة البيئية',
            'هندسة النفط والتخصصات البحرية',
            'شراكات دولية واسعة'
          ],
          tuitionRange: '$3,000 - $7,500',
          scholarships: 'منح الاستدامة تصل إلى 45%'
        },
        {
          id: 'kyrenia',
          name: 'جامعة كيرينيا',
          nameEn: 'Kyrenia University',
          logo: 'KU',
          ranking: 'واحدة من أجمل وأقوى الجامعات',
          worldRanking: 'معتمدة من التعليم العالي التركي والقبرصي',
          location: 'كيرينيا',
          locationEn: 'kyrenia',
          established: '2013',
          students: '15,000+',
          programs: '120+',
          image: 'https://images.pexels.com/photos/5212348/pexels-photo-5212348.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'جامعة كيرينيا تعتبر واحدة من أجمل وأقوى الجامعات في قبرص التركية حيث تقع في مدينة كيرينيا المنطقة الساحلية المعروفة بجمالها وروعتها.',
          specialties: ['الطب', 'الهندسة', 'إدارة الأعمال', 'الطيران', 'العلوم الصحية'],
          specialtyCategories: ['medicine', 'engineering', 'business', 'aviation'],
          highlights: [
            'التخصصات الطبية المتميزة',
            'مرافق مجهزة بأحدث الأجهزة الطبية',
            'موقع ساحلي خلاب',
            'برامج الطيران المتطورة'
          ],
          tuitionRange: '$3,200 - $9,000',
          scholarships: 'منح تصل إلى 40%'
        },
        {
          id: 'final',
          name: 'جامعة فاينل',
          nameEn: 'Final University',
          logo: 'FU',
          ranking: 'جامعة مهمة في قبرص التركية',
          worldRanking: 'معتمدة من التعليم العالي التركي والقبرصي',
          location: 'كيرينيا',
          locationEn: 'kyrenia',
          established: '2015',
          students: '12,000+',
          programs: '100+',
          image: 'https://images.pexels.com/photos/5212349/pexels-photo-5212349.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'تعد جامعة فاينل من الجامعات المهمة في قبرص التركية وهي حاصلة على اعتماد التعليم العالي التركي والتعليم العالي في قبرص التركية.',
          specialties: ['إدارة الأعمال', 'الهندسة', 'تكنولوجيا المعلومات', 'العلوم الإنسانية', 'الفنون'],
          specialtyCategories: ['business', 'engineering', 'it'],
          highlights: [
            'تخصصات متنوعة',
            'رسوم مناسبة',
            'فرص توظيف للطلبة',
            'بيئة تعليمية حديثة'
          ],
          tuitionRange: '$2,800 - $6,500',
          scholarships: 'منح تصل إلى 35%'
        },
        {
          id: 'gau',
          name: 'جامعة جيرنا الأمريكية',
          nameEn: 'Girne American University (GAU)',
          logo: 'GAU',
          ranking: 'الأولى في التأسيس - تأسست 1987',
          worldRanking: '7 فروع دولية في 3 قارات',
          location: 'كيرينيا',
          locationEn: 'kyrenia',
          established: '1987',
          students: '18,000+',
          programs: '140+',
          image: 'https://images.pexels.com/photos/5212350/pexels-photo-5212350.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'جامعة جيرنا الأمريكية تعتبر الأولى في التأسيس حيث تأسست في عام 1987. تعتبر الجامعة هي الأولى والوحيدة في قبرص التي توفر التعليم من خلال 7 فروع دولية تقع في 3 قارات حول العالم.',
          specialties: ['إدارة الأعمال', 'الهندسة', 'الطيران', 'العلوم الإنسانية', 'الفنون'],
          specialtyCategories: ['business', 'engineering', 'aviation'],
          highlights: [
            '7 فروع دولية',
            'منح دراسية متنوعة',
            'دعم أكاديمي شامل',
            'النظام الأمريكي'
          ],
          tuitionRange: '$3,000 - $7,000',
          scholarships: 'منح تصل إلى 45%'
        }
      ]
    },
    en: {
      title: 'Northern Cyprus Universities',
      subtitle: 'Discover the Best Accredited Universities',
      description: 'Explore leading universities in Northern Cyprus and choose the university that suits your academic aspirations',
      backToHome: 'Back to Home',
      searchPlaceholder: 'Search universities...',
      filterByLocation: 'Filter by Location',
      filterBySpecialization: 'Filter by Specialization',
      locations: {
        all: 'All Locations',
        nicosia: 'Nicosia',
        famagusta: 'Famagusta',
        kyrenia: 'Kyrenia'
      },
      specializations: {
        all: 'All Specializations',
        medicine: 'Medicine',
        engineering: 'Engineering',
        business: 'Business',
        it: 'Information Technology',
        aviation: 'Aviation',
        petroleum: 'Petroleum Engineering'
      },
      learnMore: 'Learn More',
      applyNow: 'Apply Now',
      established: 'Established',
      students: 'Students',
      programs: 'Programs',
      ranking: 'Ranking',
      location: 'Location',
      specialties: 'Main Specialties',
      universities: [
        // Same structure as Arabic but with English content
      ]
    },
    tr: {
      title: 'Kuzey Kıbrıs Üniversiteleri',
      subtitle: 'En İyi Akredite Üniversiteleri Keşfedin',
      description: 'Kuzey Kıbrıs\'taki önde gelen üniversiteleri keşfedin ve akademik hedeflerinize uygun üniversiteyi seçin',
      backToHome: 'Ana Sayfaya Dön',
      searchPlaceholder: 'Üniversiteleri ara...',
      filterByLocation: 'Konuma Göre Filtrele',
      filterBySpecialization: 'Uzmanlığa Göre Filtrele',
      locations: {
        all: 'Tüm Konumlar',
        nicosia: 'Lefkoşa',
        famagusta: 'Gazimağusa',
        kyrenia: 'Girne'
      },
      specializations: {
        all: 'Tüm Uzmanlıklar',
        medicine: 'Tıp',
        engineering: 'Mühendislik',
        business: 'İşletme',
        it: 'Bilgi Teknolojileri',
        aviation: 'Havacılık',
        petroleum: 'Petrol Mühendisliği'
      },
      learnMore: 'Daha Fazla Bilgi',
      applyNow: 'Şimdi Başvur',
      established: 'Kuruluş',
      students: 'Öğrenci',
      programs: 'Program',
      ranking: 'Sıralama',
      location: 'Konum',
      specialties: 'Ana Uzmanlıklar',
      universities: [
        // Same structure as Arabic but with Turkish content
      ]
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const filteredUniversities = t.universities.filter(university => {
    const matchesSearch = university.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         university.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         university.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || university.locationEn === selectedLocation;
    const matchesSpecialization = selectedSpecialization === 'all' || 
                                 university.specialtyCategories.includes(selectedSpecialization);
    return matchesSearch && matchesLocation && matchesSpecialization;
  });

  const handleLearnMore = (university: any) => {
    setSelectedUniversity(university);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUniversity(null);
  };

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-white">
        {/* Hero Section */}
        <section className="py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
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
                    <GraduationCap className="w-8 h-8 text-white" />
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

            {/* Search and Filters */}
            <AnimatedSection animation="slide-up" delay={400}>
              <div className="max-w-6xl mx-auto mb-12">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="relative">
                      <Search className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400`} />
                      <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3 bg-white/20 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-white/70 text-white`}
                      />
                    </div>
                    
                    <div className="relative">
                      <MapPin className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400`} />
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className={`w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3 bg-white/20 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white appearance-none`}
                      >
                        {Object.entries(t.locations).map(([key, label]) => (
                          <option key={key} value={key} className="bg-slate-800 text-white">
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="relative">
                      <Filter className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400`} />
                      <select
                        value={selectedSpecialization}
                        onChange={(e) => setSelectedSpecialization(e.target.value)}
                        className={`w-full ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3 bg-white/20 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white appearance-none`}
                      >
                        {Object.entries(t.specializations).map(([key, label]) => (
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

        {/* Universities Grid */}
        <section className="py-16 bg-slate-900">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredUniversities.map((university, index) => (
                <AnimatedSection key={university.id} animation="slide-up" delay={200 + index * 100}>
                  <div className="bg-slate-800 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="relative h-64">
                      <img 
                        src={university.image}
                        alt={university.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="flex items-center justify-between mb-2">
                          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {university.logo}
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm">{university.established}</span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{university.name}</h3>
                        <p className="text-sm opacity-90">{university.nameEn}</p>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-4">
                        <Award className="w-5 h-5 text-blue-400" />
                        <span className="text-sm font-medium text-blue-400">{university.ranking}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center">
                          <Users className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                          <div className="text-sm font-bold text-white">{university.students}</div>
                          <div className="text-xs text-gray-400">{t.students}</div>
                        </div>
                        <div className="text-center">
                          <BookOpen className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                          <div className="text-sm font-bold text-white">{university.programs}</div>
                          <div className="text-xs text-gray-400">{t.programs}</div>
                        </div>
                        <div className="text-center">
                          <MapPin className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                          <div className="text-sm font-bold text-white">{university.location}</div>
                          <div className="text-xs text-gray-400">{t.location}</div>
                        </div>
                      </div>
                      
                      <p className="text-slate-300 text-sm mb-6 leading-relaxed line-clamp-3">
                        {university.description}
                      </p>
                      
                      <div className="mb-6">
                        <h5 className="text-sm font-semibold text-white mb-2">{t.specialties}</h5>
                        <div className="flex flex-wrap gap-2">
                          {university.specialties.slice(0, 3).map((specialty, sIndex) => (
                            <span 
                              key={sIndex} 
                              className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-medium"
                            >
                              {specialty}
                            </span>
                          ))}
                          {university.specialties.length > 3 && (
                            <span className="px-2 py-1 bg-gray-600/20 text-gray-400 rounded-full text-xs font-medium">
                              +{university.specialties.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <button 
                          onClick={() => handleLearnMore(university)}
                          className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                        >
                          {t.learnMore}
                        </button>
                        <button className="border border-blue-600 text-blue-400 py-2 px-4 rounded-lg hover:bg-blue-600 hover:text-white transition-colors font-medium text-sm">
                          {t.applyNow}
                        </button>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {filteredUniversities.length === 0 && (
              <div className="text-center py-12">
                <GraduationCap className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">لم نجد أي جامعات</h3>
                <p className="text-slate-400">جرب البحث بكلمات مختلفة أو تغيير المرشحات</p>
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-4">
            <AnimatedSection animation="scale-in" delay={200}>
              <div className="text-center text-white">
                <h3 className="text-3xl font-bold mb-6">هل تحتاج مساعدة في اختيار الجامعة؟</h3>
                <p className="text-xl mb-8 opacity-90">
                  فريق الخبراء لدينا جاهز لمساعدتك في اختيار الجامعة المناسبة لتطلعاتك
                </p>
                <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                  <a
                    href="tel:+901234567890"
                    className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+90 123 456 7890</span>
                  </a>
                  <a
                    href="mailto:info@alaaeducational.com"
                    className="bg-white/20 text-white border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Mail className="w-5 h-5" />
                    <span>info@alaaeducational.com</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>

      {/* University Details Modal */}
      <UniversityModal
        isOpen={isModalOpen}
        onClose={closeModal}
        university={selectedUniversity}
        language={language}
      />
    </>
  );
};

export default UniversitiesPage;