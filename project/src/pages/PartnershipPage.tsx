import React, { useState } from 'react';
import { ArrowLeft, Handshake, DollarSign, Globe, Award, Target, Users, Star, Mail, Phone, Building, Briefcase } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GeometricBackground from '../components/GeometricBackground';

interface PartnershipPageProps {
  language: 'ar' | 'en' | 'tr';
}

const PartnershipPage: React.FC<PartnershipPageProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    partnershipType: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the data to your backend
    alert('تم إرسال طلب الشراكة بنجاح! سنتواصل معك قريباً.');
    setFormData({
      name: '',
      organization: '',
      email: '',
      phone: '',
      partnershipType: '',
      message: ''
    });
  };

  const content = {
    ar: {
      title: 'شراكات استراتيجية',
      subtitle: 'انضم إلينا في دعم مستقبل التعليم',
      description: 'نسعى لبناء شراكات استراتيجية مع المؤسسات والشركات التي تشاركنا رؤيتنا في تطوير التعليم وتمكين الطلاب من تحقيق أحلامهم الأكاديمية',
      backToHome: 'العودة للرئيسية',
      partnershipTypes: {
        title: 'أنواع الشراكات',
        types: [
          {
            title: 'شراكات مالية',
            description: 'دعم مالي للمنح الدراسية وبرامج الطلاب',
            icon: DollarSign
          },
          {
            title: 'شراكات لوجستية',
            description: 'دعم في الخدمات اللوجستية والسكن والنقل',
            icon: Building
          },
          {
            title: 'شراكات أكاديمية',
            description: 'تعاون مع المؤسسات التعليمية والجامعات',
            icon: Award
          },
          {
            title: 'شراكات توظيفية',
            description: 'توفير فرص تدريب وتوظيف للطلاب والخريجين',
            icon: Briefcase
          }
        ]
      },
      benefits: {
        title: 'فوائد الشراكة معنا',
        items: [
          {
            title: 'تأثير مجتمعي',
            description: 'المساهمة في تطوير التعليم ودعم الطلاب'
          },
          {
            title: 'تعزيز السمعة',
            description: 'الارتباط بمؤسسة تعليمية رائدة في المنطقة'
          },
          {
            title: 'وصول أوسع',
            description: 'الوصول إلى شبكة واسعة من الطلاب والجامعات'
          },
          {
            title: 'فرص تسويقية',
            description: 'ظهور العلامة التجارية في فعالياتنا ومنصاتنا'
          },
          {
            title: 'تطوير المواهب',
            description: 'المساهمة في تطوير الكفاءات المستقبلية'
          },
          {
            title: 'شبكة علاقات',
            description: 'التواصل مع شبكة من الشركاء الدوليين'
          }
        ]
      },
      successStories: {
        title: 'قصص نجاح شراكاتنا',
        stories: [
          {
            partner: 'شركة التطوير العقاري الدولية',
            achievement: 'توفير سكن مخفض لـ 200+ طالب سنوياً',
            impact: 'تخفيض تكاليف المعيشة بنسبة 30%'
          },
          {
            partner: 'مؤسسة التعليم للجميع',
            achievement: 'تمويل 50 منحة دراسية كاملة',
            impact: 'إتاحة التعليم العالي للطلاب المتفوقين من ذوي الدخل المحدود'
          },
          {
            partner: 'شركة التقنية المتقدمة',
            achievement: 'توفير تدريب عملي لـ 100 طالب',
            impact: 'تعزيز المهارات العملية وفرص التوظيف'
          }
        ]
      },
      partnershipForm: {
        title: 'نموذج طلب الشراكة',
        name: 'الاسم الكامل',
        organization: 'اسم المؤسسة/الشركة',
        email: 'البريد الإلكتروني',
        phone: 'رقم الهاتف',
        partnershipType: 'نوع الشراكة المقترحة',
        partnershipTypes: [
          { value: '', label: 'اختر نوع الشراكة' },
          { value: 'financial', label: 'شراكة مالية' },
          { value: 'logistic', label: 'شراكة لوجستية' },
          { value: 'academic', label: 'شراكة أكاديمية' },
          { value: 'employment', label: 'شراكة توظيفية' },
          { value: 'other', label: 'أخرى' }
        ],
        message: 'تفاصيل الشراكة المقترحة',
        submit: 'إرسال طلب الشراكة'
      },
      contactInfo: {
        title: 'معلومات التواصل',
        description: 'لمزيد من المعلومات حول برنامج الشراكات، يرجى التواصل معنا',
        email: 'partnerships@alaaeducational.com',
        phone: '+90 123 456 7890'
      }
    },
    en: {
      title: 'Strategic Partnerships',
      subtitle: 'Join Us in Supporting the Future of Education',
      description: 'We seek to build strategic partnerships with institutions and companies that share our vision in developing education and enabling students to achieve their academic dreams',
      backToHome: 'Back to Home',
      partnershipTypes: {
        title: 'Partnership Types',
        types: [
          {
            title: 'Financial Partnerships',
            description: 'Financial support for scholarships and student programs',
            icon: DollarSign
          },
          {
            title: 'Logistical Partnerships',
            description: 'Support in logistics, accommodation, and transportation',
            icon: Building
          },
          {
            title: 'Academic Partnerships',
            description: 'Collaboration with educational institutions and universities',
            icon: Award
          },
          {
            title: 'Employment Partnerships',
            description: 'Providing training and employment opportunities for students and graduates',
            icon: Briefcase
          }
        ]
      },
      benefits: {
        title: 'Benefits of Partnering With Us',
        items: [
          {
            title: 'Community Impact',
            description: 'Contributing to education development and student support'
          },
          {
            title: 'Reputation Enhancement',
            description: 'Association with a leading educational institution in the region'
          },
          {
            title: 'Wider Reach',
            description: 'Access to a wide network of students and universities'
          },
          {
            title: 'Marketing Opportunities',
            description: 'Brand visibility in our events and platforms'
          },
          {
            title: 'Talent Development',
            description: 'Contributing to the development of future competencies'
          },
          {
            title: 'Networking',
            description: 'Connect with a network of international partners'
          }
        ]
      },
      successStories: {
        title: 'Partnership Success Stories',
        stories: [
          {
            partner: 'International Real Estate Development Company',
            achievement: 'Providing discounted accommodation for 200+ students annually',
            impact: 'Reducing living costs by 30%'
          },
          {
            partner: 'Education for All Foundation',
            achievement: 'Funding 50 full scholarships',
            impact: 'Making higher education accessible to outstanding students from limited income backgrounds'
          },
          {
            partner: 'Advanced Technology Company',
            achievement: 'Providing practical training for 100 students',
            impact: 'Enhancing practical skills and employment opportunities'
          }
        ]
      },
      partnershipForm: {
        title: 'Partnership Request Form',
        name: 'Full Name',
        organization: 'Organization/Company Name',
        email: 'Email',
        phone: 'Phone Number',
        partnershipType: 'Proposed Partnership Type',
        partnershipTypes: [
          { value: '', label: 'Select Partnership Type' },
          { value: 'financial', label: 'Financial Partnership' },
          { value: 'logistic', label: 'Logistical Partnership' },
          { value: 'academic', label: 'Academic Partnership' },
          { value: 'employment', label: 'Employment Partnership' },
          { value: 'other', label: 'Other' }
        ],
        message: 'Proposed Partnership Details',
        submit: 'Submit Partnership Request'
      },
      contactInfo: {
        title: 'Contact Information',
        description: 'For more information about our partnership program, please contact us',
        email: 'partnerships@alaaeducational.com',
        phone: '+90 123 456 7890'
      }
    },
    tr: {
      title: 'Stratejik Ortaklıklar',
      subtitle: 'Eğitimin Geleceğini Desteklemek İçin Bize Katılın',
      description: 'Eğitimi geliştirme ve öğrencilerin akademik hayallerini gerçekleştirmelerini sağlama vizyonumuzu paylaşan kurumlar ve şirketlerle stratejik ortaklıklar kurmayı hedefliyoruz',
      backToHome: 'Ana Sayfaya Dön',
      partnershipTypes: {
        title: 'Ortaklık Türleri',
        types: [
          {
            title: 'Finansal Ortaklıklar',
            description: 'Burslar ve öğrenci programları için finansal destek',
            icon: DollarSign
          },
          {
            title: 'Lojistik Ortaklıklar',
            description: 'Lojistik, konaklama ve ulaşım desteği',
            icon: Building
          },
          {
            title: 'Akademik Ortaklıklar',
            description: 'Eğitim kurumları ve üniversitelerle işbirliği',
            icon: Award
          },
          {
            title: 'İstihdam Ortaklıkları',
            description: 'Öğrenciler ve mezunlar için eğitim ve istihdam fırsatları sağlama',
            icon: Briefcase
          }
        ]
      },
      benefits: {
        title: 'Bizimle Ortaklığın Faydaları',
        items: [
          {
            title: 'Toplumsal Etki',
            description: 'Eğitim gelişimine ve öğrenci desteğine katkıda bulunma'
          },
          {
            title: 'İtibar Artışı',
            description: 'Bölgedeki önde gelen bir eğitim kurumu ile ilişkilendirme'
          },
          {
            title: 'Daha Geniş Erişim',
            description: 'Geniş bir öğrenci ve üniversite ağına erişim'
          },
          {
            title: 'Pazarlama Fırsatları',
            description: 'Etkinliklerimizde ve platformlarımızda marka görünürlüğü'
          },
          {
            title: 'Yetenek Geliştirme',
            description: 'Gelecekteki yetkinliklerin geliştirilmesine katkıda bulunma'
          },
          {
            title: 'Ağ Oluşturma',
            description: 'Uluslararası ortaklar ağı ile bağlantı kurma'
          }
        ]
      },
      successStories: {
        title: 'Ortaklık Başarı Hikayeleri',
        stories: [
          {
            partner: 'Uluslararası Gayrimenkul Geliştirme Şirketi',
            achievement: 'Yıllık 200+ öğrenci için indirimli konaklama sağlama',
            impact: 'Yaşam maliyetlerini %30 azaltma'
          },
          {
            partner: 'Herkes İçin Eğitim Vakfı',
            achievement: '50 tam burs finansmanı',
            impact: 'Sınırlı gelirli başarılı öğrencilere yükseköğretimi erişilebilir kılma'
          },
          {
            partner: 'İleri Teknoloji Şirketi',
            achievement: '100 öğrenci için pratik eğitim sağlama',
            impact: 'Pratik becerileri ve istihdam fırsatlarını geliştirme'
          }
        ]
      },
      partnershipForm: {
        title: 'Ortaklık Talep Formu',
        name: 'Tam Ad',
        organization: 'Kuruluş/Şirket Adı',
        email: 'E-posta',
        phone: 'Telefon Numarası',
        partnershipType: 'Önerilen Ortaklık Türü',
        partnershipTypes: [
          { value: '', label: 'Ortaklık Türü Seçin' },
          { value: 'financial', label: 'Finansal Ortaklık' },
          { value: 'logistic', label: 'Lojistik Ortaklık' },
          { value: 'academic', label: 'Akademik Ortaklık' },
          { value: 'employment', label: 'İstihdam Ortaklığı' },
          { value: 'other', label: 'Diğer' }
        ],
        message: 'Önerilen Ortaklık Detayları',
        submit: 'Ortaklık Talebi Gönder'
      },
      contactInfo: {
        title: 'İletişim Bilgileri',
        description: 'Ortaklık programımız hakkında daha fazla bilgi için lütfen bizimle iletişime geçin',
        email: 'partnerships@alaaeducational.com',
        phone: '+90 123 456 7890'
      }
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-navy-900 via-navy-800 to-indigo-900 relative overflow-hidden">
        <GeometricBackground />
        
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-12">
              <button
                onClick={() => window.location.href = '/#/'}
                className={`flex items-center space-x-2 text-gold-400 hover:text-gold-300 transition-colors duration-300 mb-6 mx-auto ${isRTL ? 'space-x-reverse' : ''}`}
              >
                <ArrowLeft className="w-5 h-5" />
                <span>{t.backToHome}</span>
              </button>
              
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-gold-500 to-amber-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <Handshake className="w-8 h-8 text-navy-900" />
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-gold-400 via-amber-400 to-white bg-clip-text text-transparent">
                  {t.title}
                </h1>
              </div>
              
              <p className="text-2xl text-gold-300 font-semibold mb-6">
                {t.subtitle}
              </p>
              
              <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
                {t.description}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-20 bg-navy-800">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-6">{t.partnershipTypes.title}</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mb-8 rounded-full"></div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.partnershipTypes.types.map((type, index) => {
              const IconComponent = type.icon;
              return (
                <AnimatedSection key={index} animation="slide-up" delay={400 + index * 100}>
                  <div className="bg-navy-700 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-hover">
                    <div className="bg-gradient-to-r from-gold-500 to-amber-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                      <IconComponent className="w-8 h-8 text-navy-900" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{type.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{type.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 to-indigo-900">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-6">{t.benefits.title}</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mb-8 rounded-full"></div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.benefits.items.map((benefit, index) => (
              <AnimatedSection key={index} animation="slide-up" delay={400 + index * 100}>
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2">
                  <div className="flex items-center mb-4">
                    <div className="bg-gold-500/20 p-3 rounded-full mr-4">
                      <Star className="w-6 h-6 text-gold-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-navy-800">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-6">{t.successStories.title}</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mb-8 rounded-full"></div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {t.successStories.stories.map((story, index) => (
              <AnimatedSection key={index} animation="slide-up" delay={400 + index * 100}>
                <div className="bg-gradient-to-br from-navy-700 to-navy-600 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-hover">
                  <div className="bg-gold-500/20 p-4 rounded-2xl mb-6">
                    <h3 className="text-xl font-bold text-gold-400 mb-2">{story.partner}</h3>
                    <div className="w-12 h-1 bg-gold-500/50 mb-4 rounded-full"></div>
                    <p className="text-white font-medium mb-2">{story.achievement}</p>
                    <p className="text-slate-300">{story.impact}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section className="py-20 bg-gradient-to-br from-navy-800 to-navy-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection animation="slide-right" delay={200}>
              <div className="bg-navy-700 rounded-3xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6">{t.partnershipForm.title}</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        {t.partnershipForm.name}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        {t.partnershipForm.organization}
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-white"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        {t.partnershipForm.email}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        {t.partnershipForm.phone}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-white"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      {t.partnershipForm.partnershipType}
                    </label>
                    <select
                      name="partnershipType"
                      value={formData.partnershipType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-white"
                      required
                    >
                      {t.partnershipForm.partnershipTypes.map((type) => (
                        <option key={type.value} value={type.value} className="bg-navy-800 text-white">
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      {t.partnershipForm.message}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 bg-navy-800 border border-navy-600 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent text-white resize-none"
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-gold-500 to-amber-600 text-navy-900 py-4 rounded-lg font-semibold text-lg hover:from-gold-600 hover:to-amber-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    {t.partnershipForm.submit}
                  </button>
                </form>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-left" delay={400}>
              <div className="bg-navy-700 rounded-3xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6">{t.contactInfo.title}</h2>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  {t.contactInfo.description}
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gold-500/20 p-3 rounded-full">
                      <Mail className="w-6 h-6 text-gold-500" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-400">البريد الإلكتروني</div>
                      <a href={`mailto:${t.contactInfo.email}`} className="text-white hover:text-gold-400 transition-colors">
                        {t.contactInfo.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="bg-gold-500/20 p-3 rounded-full">
                      <Phone className="w-6 h-6 text-gold-500" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-400">رقم الهاتف</div>
                      <a href={`tel:${t.contactInfo.phone}`} className="text-white hover:text-gold-400 transition-colors">
                        {t.contactInfo.phone}
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12">
                  <h3 className="text-xl font-bold text-white mb-6">لماذا الشراكة معنا؟</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
                      <span className="text-slate-300">نصل إلى أكثر من 2000 طالب سنوياً</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
                      <span className="text-slate-300">شراكات مع 50+ جامعة معتمدة</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
                      <span className="text-slate-300">خبرة أكثر من 10 سنوات في مجال التعليم</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
                      <span className="text-slate-300">تواجد في تركيا وقبرص التركية</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 bg-gradient-to-r from-gold-500/20 to-amber-600/20 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gold-400 mb-4">انضم إلى شبكة شركائنا</h3>
                  <p className="text-slate-300 mb-4">
                    كن جزءاً من مستقبل التعليم وساهم في تمكين الجيل القادم من القادة والمبدعين.
                  </p>
                  <div className="flex items-center space-x-2">
                    <Globe className="w-5 h-5 text-gold-500" />
                    <span className="text-gold-400 font-medium">تأثير عالمي، رؤية مشتركة</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-gold-600 to-amber-700 text-navy-900">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="scale-in" delay={200}>
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">كن شريكاً في بناء مستقبل التعليم</h2>
              <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                انضم إلينا اليوم وكن جزءاً من رحلة تمكين الطلاب وتطوير التعليم في المنطقة
              </p>
              <a
                href="#partnership-form"
                className="bg-navy-800 text-white px-8 py-4 rounded-full font-semibold hover:bg-navy-700 transition-colors duration-300 inline-flex items-center space-x-2"
              >
                <Handshake className="w-5 h-5" />
                <span>تقدم بطلب شراكة الآن</span>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default PartnershipPage;