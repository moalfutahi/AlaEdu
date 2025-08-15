import React from 'react';
import { Globe, Users, Star, Award, Heart, Target } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface CompanyOverviewProps {
  language: 'ar' | 'en' | 'tr';
}

const CompanyOverview: React.FC<CompanyOverviewProps> = ({ language }) => {
  const content = {
    ar: {
      servicesTitle: 'خدماتنا',
      services: [
        {
          title: 'استشارة مجانية',
          description: 'خدمة استشارية شاملة بدون رسوم',
          icon: Target,
          iconColor: 'text-gold-500'
        },
        {
          title: 'خدمة شاملة',
          description: 'نتولى جميع الإجراءات من الألف إلى الياء',
          icon: Users,
          iconColor: 'text-navy-500'
        },
        {
          title: 'استقبال في المطار',
          description: 'خدمة استقبال واستخراج الإقامة',
          icon: Globe,
          iconColor: 'text-gold-500'
        },
        {
          title: 'جامعات معتمدة',
          description: 'شراكات مع أفضل الجامعات المعتمدة',
          icon: Award,
          iconColor: 'text-navy-500'
        },
        {
          title: 'رفيق السفر',
          description: 'مرافقة مستمرة في رحلة التعلم',
          icon: Heart,
          iconColor: 'text-gold-500'
        },
        {
          title: 'ثقة وإنجاز',
          description: 'نجاحكم هو نجاحنا',
          icon: Star,
          iconColor: 'text-navy-500'
        }
      ]
    },
    en: {
      servicesTitle: 'Our Services',
      services: [
        {
          title: 'Free Consultation',
          description: 'Comprehensive consulting service at no cost',
          icon: Target,
          iconColor: 'text-gold-500'
        },
        {
          title: 'Comprehensive Service',
          description: 'We handle all procedures from A to Z',
          icon: Users,
          iconColor: 'text-navy-500'
        },
        {
          title: 'Airport Reception',
          description: 'Reception service and residence permit processing',
          icon: Globe,
          iconColor: 'text-gold-500'
        },
        {
          title: 'Accredited Universities',
          description: 'Partnerships with the best accredited universities',
          icon: Award,
          iconColor: 'text-navy-500'
        },
        {
          title: 'Travel Companion',
          description: 'Continuous accompaniment in the learning journey',
          icon: Heart,
          iconColor: 'text-gold-500'
        },
        {
          title: 'Trust and Achievement',
          description: 'Your success is our success',
          icon: Star,
          iconColor: 'text-navy-500'
        }
      ]
    },
    tr: {
      servicesTitle: 'Hizmetlerimiz',
      services: [
        {
          title: 'Ücretsiz Danışmanlık',
          description: 'Hiçbir ücret ödemeden kapsamlı danışmanlık hizmeti',
          icon: Target,
          iconColor: 'text-gold-500'
        },
        {
          title: 'Kapsamlı Hizmet',
          description: 'A\'dan Z\'ye tüm işlemleri üstleniyoruz',
          icon: Users,
          iconColor: 'text-navy-500'
        },
        {
          title: 'Havaalanı Karşılama',
          description: 'Karşılama hizmeti ve oturma izni işlemleri',
          icon: Globe,
          iconColor: 'text-gold-500'
        },
        {
          title: 'Akredite Üniversiteler',
          description: 'En iyi akredite üniversitelerle ortaklıklar',
          icon: Award,
          iconColor: 'text-navy-500'
        },
        {
          title: 'Seyahat Arkadaşı',
          description: 'Öğrenme yolculuğunda sürekli eşlik',
          icon: Heart,
          iconColor: 'text-gold-500'
        },
        {
          title: 'Güven ve Başarı',
          description: 'Sizin başarınız bizim başarımız',
          icon: Star,
          iconColor: 'text-navy-500'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <section id="overview" className="py-16 bg-navy-900 transition-colors duration-500 overflow-hidden relative">
      <div className="container mx-auto px-4 relative z-10">
        {/* Services Grid */}
        <div className="mb-12">
          <AnimatedSection animation="fade-in" delay={400}>
            <div className="text-center mb-8">
              <h3 className="text-xl md:text-2xl font-bold text-white">{t.servicesTitle}</h3>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.services.slice(0, 3).map((service, index) => {
              const IconComponent = service.icon;
              return (
                <AnimatedSection key={index} animation="slide-up" delay={600 + index * 100}>
                  <div className="bg-navy-800 rounded-xl p-6 text-center hover:bg-navy-700 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer h-full border border-navy-700">
                    <div className="flex justify-center mb-4">
                      <div className="bg-navy-700 p-4 rounded-full">
                        <IconComponent className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-bold text-white mb-3">{service.title}</h4>
                    <p className="text-sm text-slate-300 mb-4">{service.description}</p>
                    
                    {index === 0 && (
                      <p className="text-xs text-slate-400">
                        خدمة استشارية شاملة بدون رسوم
                      </p>
                    )}
                    
                    {index === 1 && (
                      <p className="text-xs text-slate-400">
                        نتولى جميع الإجراءات من الألف إلى الياء
                      </p>
                    )}
                    
                    {index === 2 && (
                      <p className="text-xs text-slate-400">
                        نقوم باستقبال الطالب في المطار واستخراج الإقامة في قبرص التركية
                      </p>
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {t.services.slice(3, 6).map((service, index) => {
              const actualIndex = index + 3;
              const IconComponent = service.icon;
              return (
                <AnimatedSection key={actualIndex} animation="slide-up" delay={900 + index * 100}>
                  <div className="bg-navy-800 rounded-xl p-6 text-center hover:bg-navy-700 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer h-full border border-navy-700">
                    <div className="flex justify-center mb-4">
                      <div className="bg-navy-700 p-4 rounded-full">
                        <IconComponent className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-bold text-white mb-3">{service.title}</h4>
                    <p className="text-sm text-slate-300 mb-4">{service.description}</p>
                    
                    {actualIndex === 3 && (
                      <p className="text-xs text-slate-400">
                        شراكات مع أفضل الجامعات المعتمدة
                      </p>
                    )}
                    
                    {actualIndex === 4 && (
                      <p className="text-xs text-slate-400">
                        مرافقة مستمرة في رحلة التعلم
                      </p>
                    )}
                    
                    {actualIndex === 5 && (
                      <p className="text-xs text-slate-400">
                        نجاحكم هو نجاحنا
                      </p>
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;