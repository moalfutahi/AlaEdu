import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mail, Phone, Instagram, Award, Briefcase, GraduationCap, Heart, Target, Users, Star, MessageSquare } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

interface TeamPageProps {
  language: 'ar' | 'en' | 'tr';
}

const TeamPage: React.FC<TeamPageProps> = ({ language }) => {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);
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
      title: 'فريقنا',
      subtitle: 'تعرف على الخبراء الذين يقودون رحلتك الأكاديمية',
      description: 'نفخر بفريقنا المتميز من المستشارين التعليميين والخبراء الأكاديميين الذين يكرسون جهودهم لمساعدة الطلاب في تحقيق أحلامهم',
      backToHome: 'العودة للرئيسية',
      departments: {
        management: 'الإدارة العليا',
        academic: 'الاستشارات الأكاديمية',
        student: 'خدمات الطلاب',
        operations: 'العمليات واللوجستيات'
      },
      contactUs: 'تواصل مع فريقنا',
      contactDescription: 'فريقنا جاهز للإجابة على جميع استفساراتك',
      team: [
        {
          name: 'علاء محمد',
          nameEn: 'Alaa Mohammed - Director',
          title: 'المؤسس والرئيس التنفيذي',
          titleEn: 'Founder & CEO',
          department: 'management',
          photo: '/src/assets/IMG_5059 copy.JPG',
          bio: 'خبرة أكثر من 8 سنوات في مجال الاستشارات التعليمية والخدمات الطلابية. متخصص في بناء الشراكات مع الجامعات وتطوير برامج المنح الدراسية.',
          expertise: ['الإدارة الاستراتيجية', 'العلاقات الدولية', 'تطوير الأعمال'],
          education: 'ماجستير في إدارة الأعمال الدولية',
          email: 'alaa@alaaeducational.com',
          phone: '+90 123 456 7890',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        },
        {
          name: 'صموئيل بابالولا',
          nameEn: 'Samuel Babalola - Director',
          title: 'المؤسس المشارك ومدير العمليات',
          titleEn: 'Co-Founder & COO',
          department: 'management',
          photo: '/src/assets/IMG_1194 copy.JPG',
          bio: 'خبرة 10+ سنوات في مجال التعليم الدولي والإشراف الأكاديمي. متخصص في بناء أنظمة المتابعة والتواصل مع العائلات.',
          expertise: ['إدارة العمليات', 'التوجيه الأكاديمي', 'التواصل العائلي'],
          education: 'دكتوراه في الإدارة التربوية',
          email: 'samuel@alaaeducational.com',
          phone: '+90 123 456 7891',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        },
        {
          name: 'محمد الباشا',
          nameEn: 'Mohammed Al-Basha - Website Designer',
          title: 'مصمم الموقع والسوشل ميديا والمصور',
          titleEn: 'Website Designer, Social Media Manager & Photographer',
          department: 'operations',
          photo: '/src/assets/IMG_0509.JPG',
          bio: 'متخصص في تصميم المواقع وإدارة وسائل التواصل الاجتماعي والتصوير. يمتلك خبرة في إنشاء محتوى جذاب وتصميمات مبتكرة تعكس هوية الشركة.',
          expertise: ['تصميم المواقع', 'إدارة السوشل ميديا', 'التصوير الاحترافي'],
          education: 'بكالوريوس في تصميم الجرافيك',
          email: 'mohammed@alaaeducational.com',
          phone: '+90 123 456 7893',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        }
      ],
      values: [
        {
          title: 'الخبرة',
          description: 'فريق من المتخصصين ذوي الخبرة العالية',
          icon: Award
        },
        {
          title: 'الالتزام',
          description: 'ملتزمون بنجاح كل طالب نعمل معه',
          icon: Target
        },
        {
          title: 'الاهتمام',
          description: 'نهتم بتفاصيل رحلة كل طالب',
          icon: Heart
        },
        {
          title: 'التميز',
          description: 'نسعى دائماً لتقديم خدمة متميزة',
          icon: Star
        }
      ]
    },
    en: {
      title: 'Our Team',
      subtitle: 'Meet the Experts Guiding Your Academic Journey',
      description: 'We are proud of our distinguished team who dedicate their efforts to helping students achieve their academic dreams',
      backToHome: 'Back to Home',
      departments: {
        management: 'Senior Management',
        academic: 'Academic Consulting',
        student: 'Student Services',
        operations: 'Operations & Logistics'
      },
      contactUs: 'Contact Our Team',
      contactDescription: 'Our team is ready to answer all your inquiries',
      team: [
        {
          name: 'علاء محمد',
          nameEn: 'Alaa Mohammed - Director',
          title: 'المؤسس والرئيس التنفيذي',
          titleEn: 'Founder & CEO',
          department: 'management',
          photo: '/src/assets/IMG_5059 copy.JPG',
          bio: 'Over 8 years of experience in educational consulting and student services. Specializes in building partnerships with universities and developing scholarship programs.',
          expertise: ['Strategic Management', 'International Relations', 'Business Development'],
          education: 'Master\'s in International Business Administration',
          email: 'alaa@alaaeducational.com',
          phone: '+90 123 456 7890',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        },
        {
          name: 'صموئيل بابالولا',
          nameEn: 'Samuel Babalola - Director',
          title: 'المؤسس المشارك ومدير العمليات',
          titleEn: 'Co-Founder & COO',
          department: 'management',
          photo: '/src/assets/IMG_1194 copy.JPG',
          bio: '10+ years of experience in international education and academic supervision. Specializes in building follow-up systems and communication with families.',
          expertise: ['Operations Management', 'Academic Guidance', 'Family Communication'],
          education: 'PhD in Educational Administration',
          email: 'samuel@alaaeducational.com',
          phone: '+90 123 456 7891',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        },
        {
          name: 'محمد الباشا',
          nameEn: 'Mohammed Al-Basha - Website Designer',
          title: 'مصمم الموقع والسوشل ميديا والمصور',
          titleEn: 'Website Designer, Social Media Manager & Photographer',
          department: 'operations',
          photo: '/src/assets/IMG_0509.JPG',
          bio: 'Specializes in website design, social media management, and photography. Has experience in creating engaging content and innovative designs that reflect the company\'s identity.',
          expertise: ['Website Design', 'Social Media Management', 'Professional Photography'],
          education: 'Bachelor\'s in Graphic Design',
          email: 'mohammed@alaaeducational.com',
          phone: '+90 123 456 7893',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        }
      ],
      values: [
        {
          title: 'Expertise',
          description: 'A team of highly experienced specialists',
          icon: Award
        },
        {
          title: 'Commitment',
          description: 'Committed to the success of every student we work with',
          icon: Target
        },
        {
          title: 'Care',
          description: 'We care about the details of each student\'s journey',
          icon: Heart
        },
        {
          title: 'Excellence',
          description: 'We always strive to provide outstanding service',
          icon: Star
        }
      ]
    },
    tr: {
      title: 'Ekibimiz',
      subtitle: 'Akademik Yolculuğunuzu Yönlendiren Uzmanlarla Tanışın',
      description: 'Öğrencilerin akademik hayallerini gerçekleştirmelerine yardımcı olmak için çabalarını adayan seçkin ekibimizle gurur duyuyoruz',
      backToHome: 'Ana Sayfaya Dön',
      departments: {
        management: 'Üst Yönetim',
        academic: 'Akademik Danışmanlık',
        student: 'Öğrenci Hizmetleri',
        operations: 'Operasyon ve Lojistik'
      },
      contactUs: 'Ekibimizle İletişime Geçin',
      contactDescription: 'Ekibimiz tüm sorularınızı yanıtlamaya hazır',
      team: [
        {
          name: 'علاء محمد',
          nameEn: 'Alaa Mohammed - Direktör',
          title: 'المؤسس والرئيس التنفيذي',
          titleEn: 'Kurucu ve CEO',
          department: 'management',
          photo: '/src/assets/IMG_5059 copy.JPG',
          bio: 'Eğitim danışmanlığı ve öğrenci hizmetleri alanında 8 yıldan fazla deneyime sahip. Üniversitelerle ortaklıklar kurma ve burs programları geliştirme konusunda uzmanlaşmıştır.',
          expertise: ['Stratejik Yönetim', 'Uluslararası İlişkiler', 'İş Geliştirme'],
          education: 'Uluslararası İşletme Yönetimi Yüksek Lisansı',
          email: 'alaa@alaaeducational.com',
          phone: '+90 123 456 7890',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        },
        {
          name: 'صموئيل بابالولا',
          nameEn: 'Samuel Babalola - Direktör',
          title: 'المؤسس المشارك ومدير العمليات',
          titleEn: 'Kurucu Ortak ve COO',
          department: 'management',
          photo: '/src/assets/IMG_1194 copy.JPG',
          bio: 'Uluslararası eğitim ve akademik denetim alanında 10+ yıl deneyime sahip. Takip sistemleri kurma ve ailelerle iletişim konusunda uzmanlaşmıştır.',
          expertise: ['Operasyon Yönetimi', 'Akademik Rehberlik', 'Aile İletişimi'],
          education: 'Eğitim Yönetimi Doktorası',
          email: 'samuel@alaaeducational.com',
          phone: '+90 123 456 7891',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        },
        {
          name: 'محمد الباشا',
          nameEn: 'Mohammed Al-Basha - Web Tasarımcısı',
          title: 'مصمم الموقع والسوشل ميديا والمصور',
          titleEn: 'Web Tasarımcısı, Sosyal Medya Yöneticisi ve Fotoğrafçı',
          department: 'operations',
          photo: '/src/assets/IMG_0509.JPG',
          bio: 'Web tasarımı, sosyal medya yönetimi ve fotoğrafçılık konusunda uzmanlaşmıştır. Şirketin kimliğini yansıtan ilgi çekici içerikler ve yenilikçi tasarımlar oluşturma konusunda deneyime sahiptir.',
          expertise: ['Web Tasarımı', 'Sosyal Medya Yönetimi', 'Profesyonel Fotoğrafçılık'],
          education: 'Grafik Tasarım Lisansı',
          email: 'mohammed@alaaeducational.com',
          phone: '+90 123 456 7893',
          social: {
            linkedin: 'https://linkedin.com/',
            twitter: 'https://twitter.com/'
          }
        }
      ],
      values: [
        {
          title: 'Uzmanlık',
          description: 'Yüksek deneyimli uzmanlardan oluşan bir ekip',
          icon: Award
        },
        {
          title: 'Bağlılık',
          description: 'Çalıştığımız her öğrencinin başarısına bağlıyız',
          icon: Target
        },
        {
          title: 'İlgi',
          description: 'Her öğrencinin yolculuğunun detaylarına önem veriyoruz',
          icon: Heart
        },
        {
          title: 'Mükemmellik',
          description: 'Her zaman üstün hizmet sunmaya çalışıyoruz',
          icon: Star
        }
      ]
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-slate-900 via-navy-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-gold-400/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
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
                <div className="bg-gradient-to-r from-navy-500 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-gold-400 to-white bg-clip-text text-transparent">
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

          {/* Department Filters */}
          <AnimatedSection animation="slide-up" delay={400}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {Object.entries(t.departments).map(([key, label]) => (
                <button
                  key={key}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all duration-300 transform hover:scale-105"
                >
                  {label}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.team.map((member, index) => (
              <AnimatedSection key={index} animation="slide-up" delay={200 + index * 100}>
                <div 
                  className="group relative cursor-pointer"
                  onMouseEnter={() => setHoveredMember(index)}
                  onMouseLeave={() => setHoveredMember(null)}
                >
                  <div className={`relative bg-navy-800 rounded-3xl shadow-xl overflow-hidden transition-all duration-500 transform ${
                    hoveredMember === index ? 'scale-105 -translate-y-4' : 'hover:scale-102 hover:-translate-y-2'
                  }`}>
                    {/* Member Photo */}
                    <div className="relative h-64">
                      <img 
                        src={member.photo}
                        alt={member.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="flex items-center justify-between mb-2">
                          <div className="bg-gold-600 text-navy-900 px-3 py-1 rounded-full text-xs font-medium">
                            {t.departments[member.department as keyof typeof t.departments]}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                        <p className="text-sm opacity-90">{member.nameEn}</p>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-4">
                        <Briefcase className="w-5 h-5 text-gold-400" />
                        <span className="text-sm font-medium text-gold-400">{member.title}</span>
                      </div>
                      
                      <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                        {member.bio}
                      </p>
                      
                      <div className="mb-6">
                        <h5 className="text-sm font-semibold text-white mb-2">مجالات الخبرة</h5>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((exp, eIndex) => (
                            <span 
                              key={eIndex} 
                              className="px-2 py-1 bg-navy-700 text-gold-400 rounded-full text-xs font-medium"
                            >
                              {exp}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <GraduationCap className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-300">{member.education}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <a href={`mailto:${member.email}`} className="text-xs text-blue-400 hover:underline">
                          {member.email}
                        </a>
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-4">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <a href={`tel:${member.phone}`} className="text-xs text-blue-400 hover:underline">
                          {member.phone}
                        </a>
                      </div>
                      
                      <div className="flex space-x-3">
                        {member.social.linkedin && (
                          <a 
                            href={member.social.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-blue-700 p-2 rounded-full hover:bg-blue-600 transition-colors"
                          >
                            <Instagram className="w-4 h-4 text-white" />
                          </a>
                        )}
                        {member.social.twitter && (
                          <a 
                            href={member.social.twitter} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-blue-700 p-2 rounded-full hover:bg-blue-600 transition-colors"
                          >
                            <MessageSquare className="w-5 h-5 text-white" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-navy-800">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-6">قيمنا الأساسية</h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto">
                نحن نؤمن بأن نجاح طلابنا يبدأ من قيمنا الأساسية التي توجه كل ما نقوم به
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.values.map((value, index) => {
              const IconComponent = value.icon;
              const colors = [
                'from-gold-500 to-amber-600',
                'from-navy-500 to-blue-600',
                'from-red-500 to-pink-600',
                'from-indigo-500 to-purple-600'
              ];
              
              return (
                <AnimatedSection key={index} animation="slide-up" delay={400 + index * 100}>
                  <div className="text-center">
                    <div className="bg-navy-700 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className={`bg-gradient-to-r ${colors[index]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
                      <p className="text-slate-300 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-navy-600 to-indigo-600">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="scale-in" delay={200}>
            <div className="text-center text-white">
              <h3 className="text-3xl font-bold mb-6">{t.contactUs}</h3>
              <p className="text-xl mb-8 opacity-90">
                {t.contactDescription}
              </p>
              <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                <a
                  href="tel:+901234567890"
                  className="bg-white text-navy-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>+90 123 456 7890</span>
                </a>
                <a
                  href="mailto:info@alaaeducational.com"
                  className="bg-white/20 text-white border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-navy-600 transition-all duration-300 flex items-center justify-center space-x-2"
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
  );
};

export default TeamPage;