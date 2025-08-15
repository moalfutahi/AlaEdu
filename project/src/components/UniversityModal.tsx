import React, { useState } from 'react';
import { X, MapPin, Users, Calendar, Award, DollarSign, GraduationCap, Star, Globe, BookOpen, Phone, Mail } from 'lucide-react';

interface UniversityModalProps {
  isOpen: boolean;
  onClose: () => void;
  university: any;
  language: 'ar' | 'en' | 'tr';
}

const UniversityModal: React.FC<UniversityModalProps> = ({ isOpen, onClose, university, language }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'admission' | 'fees' | 'scholarships'>('overview');

  if (!isOpen || !university) return null;

  const content = {
    ar: {
      tabs: {
        overview: 'نظرة عامة',
        admission: 'متطلبات القبول',
        fees: 'الرسوم الدراسية',
        scholarships: 'المنح الدراسية'
      },
      overview: {
        location: 'الموقع',
        established: 'تأسست',
        students: 'عدد الطلاب',
        programs: 'البرامج',
        ranking: 'التصنيف',
        accreditation: 'الاعتمادات',
        facilities: 'المرافق',
        campusLife: 'الحياة الجامعية'
      },
      admission: {
        title: 'متطلبات القبول',
        bachelor: 'البكالوريوس',
        master: 'الماجستير',
        phd: 'الدكتوراه',
        requirements: 'المتطلبات',
        documents: 'الوثائق المطلوبة',
        deadlines: 'المواعيد النهائية',
        process: 'عملية التقديم'
      },
      fees: {
        title: 'الرسوم الدراسية',
        tuitionFees: 'الرسوم الدراسية',
        applicationFee: 'رسوم التقديم',
        livingCosts: 'تكاليف المعيشة',
        accommodation: 'السكن',
        additional: 'رسوم إضافية',
        total: 'التكلفة الإجمالية',
        currency: 'دولار أمريكي'
      },
      scholarships: {
        title: 'المنح الدراسية',
        available: 'المنح المتاحة',
        criteria: 'معايير الاستحقاق',
        application: 'كيفية التقديم',
        deadline: 'الموعد النهائي',
        coverage: 'التغطية'
      },
      contact: 'تواصل معنا للمزيد من المعلومات',
      apply: 'تقدم الآن'
    },
    en: {
      tabs: {
        overview: 'Overview',
        admission: 'Admission Requirements',
        fees: 'Tuition Fees',
        scholarships: 'Scholarships'
      },
      overview: {
        location: 'Location',
        established: 'Established',
        students: 'Students',
        programs: 'Programs',
        ranking: 'Ranking',
        accreditation: 'Accreditations',
        facilities: 'Facilities',
        campusLife: 'Campus Life'
      },
      admission: {
        title: 'Admission Requirements',
        bachelor: 'Bachelor\'s',
        master: 'Master\'s',
        phd: 'PhD',
        requirements: 'Requirements',
        documents: 'Required Documents',
        deadlines: 'Deadlines',
        process: 'Application Process'
      },
      fees: {
        title: 'Tuition Fees',
        tuitionFees: 'Tuition Fees',
        applicationFee: 'Application Fee',
        livingCosts: 'Living Costs',
        accommodation: 'Accommodation',
        additional: 'Additional Fees',
        total: 'Total Cost',
        currency: 'USD'
      },
      scholarships: {
        title: 'Scholarships',
        available: 'Available Scholarships',
        criteria: 'Eligibility Criteria',
        application: 'How to Apply',
        deadline: 'Deadline',
        coverage: 'Coverage'
      },
      contact: 'Contact us for more information',
      apply: 'Apply Now'
    },
    tr: {
      tabs: {
        overview: 'Genel Bakış',
        admission: 'Kabul Şartları',
        fees: 'Öğrenim Ücretleri',
        scholarships: 'Burslar'
      },
      overview: {
        location: 'Konum',
        established: 'Kuruluş',
        students: 'Öğrenci Sayısı',
        programs: 'Programlar',
        ranking: 'Sıralama',
        accreditation: 'Akreditasyonlar',
        facilities: 'Tesisler',
        campusLife: 'Kampüs Yaşamı'
      },
      admission: {
        title: 'Kabul Şartları',
        bachelor: 'Lisans',
        master: 'Yüksek Lisans',
        phd: 'Doktora',
        requirements: 'Şartlar',
        documents: 'Gerekli Belgeler',
        deadlines: 'Son Tarihler',
        process: 'Başvuru Süreci'
      },
      fees: {
        title: 'Öğrenim Ücretleri',
        tuitionFees: 'Öğrenim Ücretleri',
        applicationFee: 'Başvuru Ücreti',
        livingCosts: 'Yaşam Maliyetleri',
        accommodation: 'Konaklama',
        additional: 'Ek Ücretler',
        total: 'Toplam Maliyet',
        currency: 'USD'
      },
      scholarships: {
        title: 'Burslar',
        available: 'Mevcut Burslar',
        criteria: 'Uygunluk Kriterleri',
        application: 'Nasıl Başvurulur',
        deadline: 'Son Tarih',
        coverage: 'Kapsam'
      },
      contact: 'Daha fazla bilgi için bizimle iletişime geçin',
      apply: 'Şimdi Başvur'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  // Sample university data structure
  const universityData = {
    emu: {
      name: 'Eastern Mediterranean University',
      nameAr: 'جامعة شرق البحر المتوسط',
      location: 'Famagusta, Northern Cyprus',
      established: '1979',
      students: '20,000+',
      programs: '180+',
      ranking: '601-800 globally',
      description: 'Leading university in Northern Cyprus with strong international recognition.',
      admissionRequirements: {
        bachelor: [
          'High school diploma or equivalent',
          'Minimum GPA of 2.5',
          'English proficiency test (if applicable)',
          'Passport copy',
          'Health certificate'
        ],
        master: [
          'Bachelor\'s degree',
          'Minimum GPA of 2.5',
          'English proficiency test',
          'Letters of recommendation',
          'Statement of purpose'
        ],
        phd: [
          'Master\'s degree',
          'Minimum GPA of 3.0',
          'Research proposal',
          'Academic references',
          'Interview'
        ]
      },
      fees: {
        bachelor: { min: 3500, max: 8000 },
        master: { min: 4000, max: 9000 },
        phd: { min: 4500, max: 10000 },
        applicationFee: 100,
        accommodation: { min: 1200, max: 2400 },
        livingCosts: { min: 3600, max: 6000 }
      },
      scholarships: [
        {
          name: 'Academic Excellence Scholarship',
          coverage: '25-50%',
          criteria: 'High academic performance',
          deadline: 'June 30'
        },
        {
          name: 'International Student Scholarship',
          coverage: '20-30%',
          criteria: 'International students',
          deadline: 'July 15'
        }
      ]
    },
    neu: {
      name: 'Near East University',
      nameAr: 'جامعة الشرق الأدنى',
      location: 'Nicosia, Northern Cyprus',
      established: '1988',
      students: '27,000+',
      programs: '200+',
      ranking: 'Leading in medical fields',
      description: 'Premier medical university with state-of-the-art facilities.',
      admissionRequirements: {
        bachelor: [
          'High school diploma',
          'Medical entrance exam (for medicine)',
          'English proficiency',
          'Health report',
          'Passport copy'
        ],
        master: [
          'Bachelor\'s degree in relevant field',
          'Academic transcripts',
          'English proficiency test',
          'Research experience',
          'Interview'
        ],
        phd: [
          'Master\'s degree',
          'Research proposal',
          'Academic publications',
          'Supervisor approval',
          'Comprehensive exam'
        ]
      },
      fees: {
        bachelor: { min: 4000, max: 12000 },
        master: { min: 5000, max: 15000 },
        phd: { min: 6000, max: 18000 },
        applicationFee: 150,
        accommodation: { min: 1500, max: 3000 },
        livingCosts: { min: 4000, max: 7000 }
      },
      scholarships: [
        {
          name: 'Medical Excellence Scholarship',
          coverage: '30-60%',
          criteria: 'Medical students with high grades',
          deadline: 'May 31'
        },
        {
          name: 'Research Scholarship',
          coverage: '40-70%',
          criteria: 'Graduate students in research',
          deadline: 'June 15'
        }
      ]
    },
    ciu: {
      name: 'Cyprus International University',
      nameAr: 'الجامعة الدولية لقبرص',
      location: 'Nicosia, Northern Cyprus',
      established: '1997',
      students: '20,000+',
      programs: '150+',
      ranking: '64th in sustainability globally',
      description: 'Innovative university focusing on sustainability and petroleum engineering.',
      admissionRequirements: {
        bachelor: [
          'High school certificate',
          'SAT/ACT scores (optional)',
          'English language test',
          'Personal statement',
          'Passport copy'
        ],
        master: [
          'Bachelor\'s degree',
          'GRE/GMAT scores',
          'Work experience (preferred)',
          'Academic references',
          'Research interest statement'
        ],
        phd: [
          'Master\'s degree in related field',
          'Research methodology knowledge',
          'Thesis proposal',
          'Academic supervisor',
          'Oral examination'
        ]
      },
      fees: {
        bachelor: { min: 3000, max: 7500 },
        master: { min: 3500, max: 8500 },
        phd: { min: 4000, max: 9500 },
        applicationFee: 75,
        accommodation: { min: 1000, max: 2200 },
        livingCosts: { min: 3200, max: 5500 }
      },
      scholarships: [
        {
          name: 'Sustainability Scholarship',
          coverage: '25-45%',
          criteria: 'Environmental studies students',
          deadline: 'July 1'
        },
        {
          name: 'Engineering Excellence Award',
          coverage: '35-55%',
          criteria: 'Engineering students',
          deadline: 'June 20'
        }
      ]
    }
  };

  const currentUniversity = universityData[university.id as keyof typeof universityData] || universityData.emu;

  const TabButton = ({ tab, label }: { tab: string; label: string }) => (
    <button
      onClick={() => setActiveTab(tab as any)}
      className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
        activeTab === tab
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="flex items-center">
              <div className="bg-white/20 p-3 rounded-full mr-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">{university.name}</h2>
                <p className="opacity-90">{currentUniversity.name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <TabButton tab="overview" label={t.tabs.overview} />
            <TabButton tab="admission" label={t.tabs.admission} />
            <TabButton tab="fees" label={t.tabs.fees} />
            <TabButton tab="scholarships" label={t.tabs.scholarships} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">معلومات أساسية</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <div>
                        <span className="font-medium">{t.overview.location}:</span>
                        <span className="ml-2">{currentUniversity.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-green-600" />
                      <div>
                        <span className="font-medium">{t.overview.established}:</span>
                        <span className="ml-2">{currentUniversity.established}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-purple-600" />
                      <div>
                        <span className="font-medium">{t.overview.students}:</span>
                        <span className="ml-2">{currentUniversity.students}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <BookOpen className="w-5 h-5 text-orange-600" />
                      <div>
                        <span className="font-medium">{t.overview.programs}:</span>
                        <span className="ml-2">{currentUniversity.programs}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-yellow-600" />
                      <div>
                        <span className="font-medium">{t.overview.ranking}:</span>
                        <span className="ml-2">{currentUniversity.ranking}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <img 
                    src={`https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800`}
                    alt={currentUniversity.name}
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">نبذة عن الجامعة</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {currentUniversity.description}
                </p>
              </div>
            </div>
          )}

          {/* Admission Tab */}
          {activeTab === 'admission' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">{t.admission.title}</h3>
              
              {['bachelor', 'master', 'phd'].map((level) => (
                <div key={level} className="bg-gray-50 dark:bg-slate-700 rounded-lg p-6">
                  <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                    {t.admission[level as keyof typeof t.admission]}
                  </h4>
                  <ul className="space-y-2">
                    {currentUniversity.admissionRequirements[level as keyof typeof currentUniversity.admissionRequirements].map((req: string, index: number) => (
                      <li key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-slate-600 dark:text-slate-300">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Fees Tab */}
          {activeTab === 'fees' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">{t.fees.title}</h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                    <h4 className="text-lg font-bold text-blue-800 dark:text-blue-300 mb-4">{t.fees.tuitionFees}</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>البكالوريوس:</span>
                        <span className="font-semibold">${currentUniversity.fees.bachelor.min} - ${currentUniversity.fees.bachelor.max}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>الماجستير:</span>
                        <span className="font-semibold">${currentUniversity.fees.master.min} - ${currentUniversity.fees.master.max}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>الدكتوراه:</span>
                        <span className="font-semibold">${currentUniversity.fees.phd.min} - ${currentUniversity.fees.phd.max}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                    <h4 className="text-lg font-bold text-green-800 dark:text-green-300 mb-4">{t.fees.additional}</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>{t.fees.applicationFee}:</span>
                        <span className="font-semibold">${currentUniversity.fees.applicationFee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.fees.accommodation}:</span>
                        <span className="font-semibold">${currentUniversity.fees.accommodation.min} - ${currentUniversity.fees.accommodation.max}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.fees.livingCosts}:</span>
                        <span className="font-semibold">${currentUniversity.fees.livingCosts.min} - ${currentUniversity.fees.livingCosts.max}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6">
                  <h4 className="text-lg font-bold text-purple-800 dark:text-purple-300 mb-4">تقدير التكلفة السنوية</h4>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                        ${(currentUniversity.fees.bachelor.min + currentUniversity.fees.accommodation.min + currentUniversity.fees.livingCosts.min).toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">الحد الأدنى سنوياً</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                        ${(currentUniversity.fees.bachelor.max + currentUniversity.fees.accommodation.max + currentUniversity.fees.livingCosts.max).toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">الحد الأقصى سنوياً</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Scholarships Tab */}
          {activeTab === 'scholarships' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">{t.scholarships.title}</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {currentUniversity.scholarships.map((scholarship, index) => (
                  <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-6 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center mb-4">
                      <Award className="w-6 h-6 text-yellow-600 mr-3" />
                      <h4 className="text-lg font-bold text-yellow-800 dark:text-yellow-300">{scholarship.name}</h4>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <span className="font-medium text-gray-700 dark:text-gray-300">{t.scholarships.coverage}:</span>
                        <span className="ml-2 text-yellow-700 dark:text-yellow-400 font-semibold">{scholarship.coverage}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700 dark:text-gray-300">{t.scholarships.criteria}:</span>
                        <span className="ml-2">{scholarship.criteria}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700 dark:text-gray-300">{t.scholarships.deadline}:</span>
                        <span className="ml-2 text-red-600 dark:text-red-400 font-semibold">{scholarship.deadline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h4 className="text-lg font-bold text-blue-800 dark:text-blue-300 mb-4">كيفية التقديم للمنح</h4>
                <ol className="space-y-2">
                  <li className="flex items-start space-x-3">
                    <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                    <span>املأ نموذج طلب المنحة الدراسية</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                    <span>أرفق الوثائق الأكاديمية المطلوبة</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                    <span>اكتب خطاب الدافع والأهداف الأكاديمية</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                    <span>انتظر نتيجة التقييم والموافقة</span>
                  </li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="flex items-center space-x-4">
              <Phone className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600 dark:text-gray-300">+90 123 456 7890</span>
              <Mail className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600 dark:text-gray-300">info@alaaeducational.com</span>
            </div>
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors duration-300"
              >
                إغلاق
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold">
                {t.apply}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityModal;