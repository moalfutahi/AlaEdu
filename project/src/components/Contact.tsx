import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Globe, Send, User, Users, Star, ExternalLink, ArrowLeft } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface ContactProps {
  language: 'ar' | 'en' | 'tr';
}

const Contact: React.FC<ContactProps> = ({ language }) => {
  const content = {
    ar: {
      title: 'تواصل معنا',
      subtitle: 'نحن هنا لمساعدتك',
      description: 'نحن هنا لمساعدتك في كل خطوة من رحلتك الأكاديمية. تواصل معنا الآن للحصول على استشارة مجانية',
      backToHome: 'العودة للرئيسية',
      contactMethods: [
        {
          title: 'اتصل بنا',
          description: 'متاحون على مدار الساعة للإجابة على استفساراتك',
          link: 'tel:+901234567890',
          linkText: '+90 123 456 7890',
          icon: Phone,
          color: 'from-blue-600 to-indigo-700',
          bgColor: 'from-blue-600/10 to-indigo-700/10',
          textColor: 'text-blue-400'
        },
        {
          title: 'واتساب',
          description: 'تواصل معنا عبر الواتساب للحصول على رد سريع',
          link: 'https://wa.me/901234567890',
          linkText: 'إرسال رسالة',
          icon: MessageCircle,
          color: 'from-green-600 to-teal-700',
          bgColor: 'from-green-600/10 to-teal-700/10',
          textColor: 'text-green-400'
        },
        {
          title: 'البريد الإلكتروني',
          description: 'أرسل لنا استفسارك وسنرد عليك في أقرب وقت',
          link: 'mailto:info@alaaeducational.com',
          linkText: 'info@alaaeducational.com',
          icon: Mail,
          color: 'from-red-600 to-pink-700',
          bgColor: 'from-red-600/10 to-pink-700/10',
          textColor: 'text-red-400'
        }
      ],
      additionalInfo: 'معلومات إضافية',
      workingHours: {
        title: 'ساعات العمل',
        daily: 'من 8:00 صباحاً إلى 5:00 عصراً كل يوم'
      },
      locations: {
        title: 'المواقع',
        turkey: 'تركيا - إسطنبول',
        cyprus: 'قبرص التركية - نيقوسيا'
      },
      languages: {
        title: 'اللغات المدعومة',
        list: 'العربية، الإنجليزية، التركية'
      },
      socialMedia: {
        title: 'تابعنا على',
        instagram: 'Instagram',
        facebook: 'Facebook',
        twitter: 'Twitter',
        linkedin: 'LinkedIn'
      }
    },
    en: {
      title: 'Contact Us',
      subtitle: 'We\'re Here to Help',
      description: 'We are here to help you at every step of your academic journey. Contact us now for a free consultation',
      backToHome: 'Back to Home',
      contactMethods: [
        {
          title: 'Call Us',
          description: 'Available 24/7 to answer your inquiries',
          link: 'tel:+901234567890',
          linkText: '+90 123 456 7890',
          icon: Phone,
          color: 'from-blue-600 to-indigo-700',
          bgColor: 'from-blue-600/10 to-indigo-700/10',
          textColor: 'text-blue-400'
        },
        {
          title: 'WhatsApp',
          description: 'Contact us via WhatsApp for a quick response',
          link: 'https://wa.me/901234567890',
          linkText: 'Send Message',
          icon: MessageCircle,
          color: 'from-green-600 to-teal-700',
          bgColor: 'from-green-600/10 to-teal-700/10',
          textColor: 'text-green-400'
        },
        {
          title: 'Email',
          description: 'Send us your inquiry and we will respond as soon as possible',
          link: 'mailto:info@alaaeducational.com',
          linkText: 'info@alaaeducational.com',
          icon: Mail,
          color: 'from-red-600 to-pink-700',
          bgColor: 'from-red-600/10 to-pink-700/10',
          textColor: 'text-red-400'
        }
      ],
      additionalInfo: 'Additional Information',
      workingHours: {
        title: 'Working Hours',
        daily: 'From 8:00 AM to 5:00 PM every day'
      },
      locations: {
        title: 'Locations',
        turkey: 'Turkey - Istanbul',
        cyprus: 'Northern Cyprus - Nicosia'
      },
      languages: {
        title: 'Supported Languages',
        list: 'Arabic, English, Turkish'
      },
      socialMedia: {
        title: 'Follow Us On',
        instagram: 'Instagram',
        facebook: 'Facebook',
        twitter: 'Twitter',
        linkedin: 'LinkedIn'
      }
    },
    tr: {
      title: 'İletişim',
      subtitle: 'Yardım Etmek İçin Buradayız',
      description: 'Akademik yolculuğunuzun her adımında size yardımcı olmak için buradayız. Ücretsiz danışmanlık için şimdi bizimle iletişime geçin',
      backToHome: 'Ana Sayfaya Dön',
      contactMethods: [
        {
          title: 'Bizi Arayın',
          description: 'Sorularınızı yanıtlamak için 7/24 müsaitiz',
          link: 'tel:+901234567890',
          linkText: '+90 123 456 7890',
          icon: Phone,
          color: 'from-blue-600 to-indigo-700',
          bgColor: 'from-blue-600/10 to-indigo-700/10',
          textColor: 'text-blue-400'
        },
        {
          title: 'WhatsApp',
          description: 'Hızlı yanıt için WhatsApp üzerinden bizimle iletişime geçin',
          link: 'https://wa.me/901234567890',
          linkText: 'Mesaj Gönder',
          icon: MessageCircle,
          color: 'from-green-600 to-teal-700',
          bgColor: 'from-green-600/10 to-teal-700/10',
          textColor: 'text-green-400'
        },
        {
          title: 'E-posta',
          description: 'Sorularınızı bize gönderin, en kısa sürede yanıtlayalım',
          link: 'mailto:info@alaaeducational.com',
          linkText: 'info@alaaeducational.com',
          icon: Mail,
          color: 'from-red-600 to-pink-700',
          bgColor: 'from-red-600/10 to-pink-700/10',
          textColor: 'text-red-400'
        }
      ],
      additionalInfo: 'Ek Bilgiler',
      workingHours: {
        title: 'Çalışma Saatleri',
        daily: 'Her gün 08:00 - 17:00 arası'
      },
      locations: {
        title: 'Lokasyonlar',
        turkey: 'Türkiye - İstanbul',
        cyprus: 'Kuzey Kıbrıs - Lefkoşa'
      },
      languages: {
        title: 'Desteklenen Diller',
        list: 'Arapça, İngilizce, Türkçe'
      },
      socialMedia: {
        title: 'Bizi Takip Edin',
        instagram: 'Instagram',
        facebook: 'Facebook',
        twitter: 'Twitter',
        linkedin: 'LinkedIn'
      }
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <section id="contact" className="min-h-screen py-32 bg-gradient-to-br from-slate-800 to-blue-900 dark:from-slate-900 dark:to-blue-950 text-white transition-colors duration-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-pattern opacity-5"></div>
        <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gold-400/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating particles */}
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/10 animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-12 text-center">
          <button
            onClick={() => window.location.href = '/#/'}
            className={`inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300 mb-6 ${isRTL ? 'space-x-reverse' : ''}`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t.backToHome}</span>
          </button>
        </div>
        
        <AnimatedSection animation="fade-in" delay={200}>
          <div className="text-center mb-16">
            <div className="inline-block p-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm mb-6">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-3">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.title}</h1>
            <h2 className="text-2xl text-blue-300 font-semibold mb-4">{t.subtitle}</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-gold-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg opacity-90 max-w-3xl mx-auto">
              {t.description}
            </p>
          </div>
        </AnimatedSection>

        {/* Contact Methods Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {t.contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <AnimatedSection key={index} animation="slide-up" delay={300 + index * 100}>
                <div className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-full">
                  {/* Card header with gradient */}
                  <div className={`h-3 bg-gradient-to-r ${method.color}`}></div>
                  
                  {/* Card content */}
                  <div className="p-8 flex flex-col h-full">
                    <div className={`bg-gradient-to-br ${method.bgColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      <IconComponent className={`w-10 h-10 ${method.textColor}`} />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-center">{method.title}</h3>
                    <p className="text-gray-300 mb-6 text-center flex-grow">{method.description}</p>
                    
                    <div className="text-center mt-auto">
                      <a 
                        href={method.link} 
                        className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r ${method.color} text-white font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${isRTL ? 'space-x-reverse' : ''}`}
                      >
                        <IconComponent className="w-4 h-4" />
                        <span>{method.linkText}</span>
                        <ExternalLink className="w-4 h-4 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Additional Information */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <AnimatedSection animation="slide-right" delay={600}>
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl overflow-hidden relative h-full">
              {/* Background elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4">{t.additionalInfo}</h3>
                
                <div className="space-y-8">
                  <div className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className="bg-gradient-to-r from-gold-500/20 to-gold-700/20 p-4 rounded-xl shadow-inner">
                      <Clock className="w-6 h-6 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-gold-300 text-lg">{t.workingHours.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{t.workingHours.daily}</p>
                    </div>
                  </div>
                  
                  <div className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className="bg-gradient-to-r from-blue-500/20 to-blue-700/20 p-4 rounded-xl shadow-inner">
                      <MapPin className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-blue-300 text-lg">{t.locations.title}</h4>
                      <p className="text-gray-300 mb-2 leading-relaxed">{t.locations.turkey}</p>
                      <p className="text-gray-300 leading-relaxed">{t.locations.cyprus}</p>
                    </div>
                  </div>
                  
                  <div className={`flex items-start space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                    <div className="bg-gradient-to-r from-purple-500/20 to-purple-700/20 p-4 rounded-xl shadow-inner">
                      <Globe className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-purple-300 text-lg">{t.languages.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{t.languages.list}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
          
          <AnimatedSection animation="slide-left" delay={800}>
            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl overflow-hidden relative h-full">
              {/* Background elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4">{t.socialMedia.title}</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href="https://instagram.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-gradient-to-br from-pink-500/10 to-purple-600/10 hover:from-pink-500/20 hover:to-purple-600/20 p-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-3 rounded-full">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      </div>
                      <span className="text-lg font-semibold text-white group-hover:text-pink-300 transition-colors duration-300">Instagram</span>
                    </div>
                  </a>
                  
                  <a 
                    href="https://facebook.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-gradient-to-br from-blue-500/10 to-blue-700/10 hover:from-blue-500/20 hover:to-blue-700/20 p-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-3 rounded-full">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </div>
                      <span className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors duration-300">Facebook</span>
                    </div>
                  </a>
                  
                  <a 
                    href="https://twitter.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-gradient-to-br from-blue-400/10 to-blue-600/10 hover:from-blue-400/20 hover:to-blue-600/20 p-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-blue-400 to-blue-600 p-3 rounded-full">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                      </div>
                      <span className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors duration-300">Twitter</span>
                    </div>
                  </a>
                  
                  <a 
                    href="https://linkedin.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-gradient-to-br from-blue-700/10 to-blue-900/10 hover:from-blue-700/20 hover:to-blue-900/20 p-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-3 rounded-full">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </div>
                      <span className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors duration-300">LinkedIn</span>
                    </div>
                  </a>
                </div>
                
                <div className="mt-8 bg-gradient-to-br from-gold-500/10 to-amber-600/10 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gold-400 mb-4">
                    {language === 'ar' ? 'تواصل معنا للحصول على استشارة مجانية' : 
                     language === 'en' ? 'Contact us for a free consultation' : 
                     'Ücretsiz danışmanlık için bizimle iletişime geçin'}
                  </h4>
                  <p className="text-gray-300 mb-4">
                    {language === 'ar' ? 'فريقنا من الخبراء جاهز لمساعدتك في اختيار الجامعة والتخصص المناسب لك' : 
                     language === 'en' ? 'Our team of experts is ready to help you choose the right university and specialization for you' : 
                     'Uzman ekibimiz, size uygun üniversite ve uzmanlık alanını seçmenize yardımcı olmaya hazır'}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                    <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                    <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                    <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                    <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                    <span className="text-gold-400 ml-2">
                      {language === 'ar' ? '5.0 تقييم من 400+ طالب' : 
                       language === 'en' ? '5.0 rating from 400+ students' : 
                       '400+ öğrenciden 5.0 puan'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
        
        {/* Map Section */}
        <AnimatedSection animation="scale-in" delay={1000}>
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl overflow-hidden relative">
            <h3 className="text-2xl font-bold mb-6 text-center">
              {language === 'ar' ? 'موقعنا' : 
               language === 'en' ? 'Our Location' : 
               'Konumumuz'}
            </h3>
            <div className="aspect-video w-full rounded-xl overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3214.7935265760885!2d33.3571!3d35.1856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDExJzA4LjIiTiAzM8KwMjEnMjUuNiJF!5e0!3m2!1sen!2str!4v1626345678901!5m2!1sen!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Alaa Educational Consultants Location"
                className="rounded-xl"
              ></iframe>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;