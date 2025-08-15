import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin, Heart, ExternalLink, ArrowUp } from 'lucide-react';

interface FooterProps {
  language: 'ar' | 'en' | 'tr';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const content = {
    ar: {
      quickLinks: 'روابط سريعة',
      services: 'خدماتنا',
      contactInfo: 'معلومات التواصل',
      followUs: 'تابعنا على',
      newsletter: 'النشرة الإخبارية',
      newsletterDesc: 'اشترك للحصول على آخر الأخبار والعروض',
      subscribe: 'اشتراك',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      home: 'الرئيسية',
      about: 'من نحن',
      founders: 'المؤسسون',
      partners: 'الشركاء',
      universities: 'الجامعات',
      specializations: 'التخصصات',
      cyprus: 'قبرص التركية',
      whyChooseUs: 'لماذا نحن',
      steps: 'خطوات التسجيل',
      faq: 'الأسئلة الشائعة',
      contact: 'تواصل معنا',
      servicesList: [
        'استشارة تعليمية مجانية',
        'التسجيل في الجامعات',
        'استخراج القبول الجامعي',
        'ترجمة وتعميد الوثائق',
        'حجز السكن الجامعي',
        'استقبال من المطار',
        'استخراج الإقامة'
      ],
      description: 'جسرك للتعليم القوي ولمستقبل مهني دولياً. نحن رفيق السفر ورحلة البحث عن المعرفة والتعلم. نؤمن بأن التعليم هو المفتاح لتحقيق الأحلام وبناء مستقبل أفضل.',
      madeWith: 'صُنع بـ',
      madeBy: 'من قبل فريق علاء للاستشارات التعليمية',
      copyright: '© 2024 علاء للاستشارات التعليمية. جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',
      allRightsReserved: 'جميع الحقوق محفوظة',
      privacy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام'
    },
    en: {
      quickLinks: 'Quick Links',
      services: 'Our Services',
      contactInfo: 'Contact Information',
      followUs: 'Follow Us',
      newsletter: 'Newsletter',
      newsletterDesc: 'Subscribe to get latest news and offers',
      subscribe: 'Subscribe',
      emailPlaceholder: 'Enter your email',
      home: 'Home',
      about: 'About Us',
      founders: 'Founders',
      partners: 'Partners',
      universities: 'Universities',
      specializations: 'Specializations',
      cyprus: 'Northern Cyprus',
      whyChooseUs: 'Why Choose Us',
      steps: 'Registration Steps',
      faq: 'FAQ',
      contact: 'Contact Us',
      servicesList: [
        'Free Educational Consultation',
        'University Registration',
        'University Admission Processing',
        'Document Translation & Authentication',
        'University Accommodation Booking',
        'Airport Reception',
        'Residence Permit Processing'
      ],
      description: 'Your bridge to quality education and international professional future. We are your travel companion on the journey of seeking knowledge and learning. We believe that education is the key to achieving dreams and building a better future.',
      madeWith: 'Made with',
      madeBy: 'by Alaa Educational Consultancy Team',
      copyright: '© 2024 Alaa Educational Consultants. All rights reserved.',
      backToTop: 'Back to Top',
      allRightsReserved: 'All rights reserved',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions'
    },
    tr: {
      quickLinks: 'Hızlı Bağlantılar',
      services: 'Hizmetlerimiz',
      contactInfo: 'İletişim Bilgileri',
      followUs: 'Bizi Takip Edin',
      newsletter: 'Haber Bülteni',
      newsletterDesc: 'Son haberler ve teklifler için abone olun',
      subscribe: 'Abone Ol',
      emailPlaceholder: 'E-postanızı girin',
      home: 'Ana Sayfa',
      about: 'Hakkımızda',
      founders: 'Kurucular',
      partners: 'Ortaklar',
      universities: 'Üniversiteler',
      specializations: 'Uzmanlık Alanları',
      cyprus: 'Kuzey Kıbrıs',
      whyChooseUs: 'Neden Biz',
      steps: 'Kayıt Adımları',
      faq: 'SSS',
      contact: 'İletişim',
      servicesList: [
        'Ücretsiz Eğitim Danışmanlığı',
        'Üniversite Kaydı',
        'Üniversite Kabul İşlemleri',
        'Belge Çevirisi ve Onayı',
        'Üniversite Konaklama Rezervasyonu',
        'Havaalanı Karşılama',
        'Oturma İzni İşlemleri'
      ],
      description: 'Kaliteli eğitime ve uluslararası profesyonel geleceğe köprünüz. Bilgi ve öğrenme arayışı yolculuğunda seyahat arkadaşınızız. Eğitimin hayalleri gerçekleştirmenin ve daha iyi bir gelecek inşa etmenin anahtarı olduğuna inanıyoruz.',
      madeWith: 'İle yapıldı',
      madeBy: 'Alaa Eğitim Danışmanlığı Ekibi tarafından',
      copyright: '© 2024 Alaa Eğitim Danışmanları. Tüm hakları saklıdır.',
      backToTop: 'Başa Dön',
      allRightsReserved: 'Tüm hakları saklıdır',
      privacy: 'Gizlilik Politikası',
      terms: 'Şartlar ve Koşullar'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-purple-400/5 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-pink-400/5 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8 relative z-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className={`flex items-center space-x-3 mb-6 ${isRTL ? 'space-x-reverse' : ''}`}>
              <img src="/logo.jpeg" alt="Alaa Educational" className="h-24 w-auto hover:scale-105 transition-transform duration-300 drop-shadow-2xl" />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed text-sm">
              {t.description}
            </p>
            
            {/* Social Media */}
            <div className="mb-6">
              <h4 className="text-base font-bold mb-3 text-gold-300">{t.followUs}</h4>
              <div className={`flex space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                <a href="#" className="group bg-navy-600 p-2 rounded-full hover:bg-navy-700 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-md hover:shadow-navy-500/25">
                  <Facebook className="w-4 h-4 group-hover:animate-pulse" />
                </a>
                <a href="https://instagram.com/" className="group bg-gradient-to-r from-pink-500 to-purple-600 p-2 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-md hover:shadow-pink-500/25">
                  <Instagram className="w-4 h-4 group-hover:animate-pulse" />
                </a>
                <a href="https://twitter.com/" className="group bg-blue-400 p-2 rounded-full hover:bg-blue-500 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-md hover:shadow-blue-400/25">
                  <Twitter className="w-4 h-4 group-hover:animate-pulse" />
                </a>
                <a href="https://linkedin.com/" className="group bg-blue-800 p-2 rounded-full hover:bg-blue-900 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-md hover:shadow-blue-800/25">
                  <Linkedin className="w-4 h-4 group-hover:animate-pulse" />
                </a>
                <a href="https://wa.me/901234567890" className="group bg-green-500 p-2 rounded-full hover:bg-green-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-md hover:shadow-green-500/25">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white group-hover:animate-pulse">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
                  </svg>
                </a>
                <a href="https://t.me/alaaeducational" className="group bg-blue-500 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-md hover:shadow-blue-500/25">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white group-hover:animate-pulse">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* Newsletter */}
            <div>
              <h4 className="text-base font-bold mb-3 text-green-300">{t.newsletter}</h4>
              <p className="text-gray-400 mb-3 text-sm">{t.newsletterDesc}</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent placeholder-white/50 text-white text-sm"
                />
                <button className="bg-gradient-to-r from-navy-600 to-gold-500 px-4 py-2 rounded-lg hover:from-navy-700 hover:to-gold-600 transition-all duration-300 transform hover:scale-105 font-medium text-sm">
                  {t.subscribe}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold mb-4 text-gold-300">{t.quickLinks}</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.home}
              </a></li> 
              <li><a href="/#/team" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {language === 'ar' ? 'فريقنا' : language === 'en' ? 'Our Team' : 'Ekibimiz'}
              </a></li>
              <li><a href="#partners" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.partners}
              </a></li> 
              <li><a href="/#/partnership" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {language === 'ar' ? 'الشراكات' : language === 'en' ? 'Partnerships' : 'Ortaklıklar'}
              </a></li>
              <li><a href="/#/universities" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.universities}
              </a></li>
              <li><a href="/#/specializations" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.specializations}
              </a></li>
              <li><a href="#cyprus" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.cyprus}
              </a></li> 
              <li><a href="/#/faq" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.faq}
              </a></li>
              <li><a href="/#/contact" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group">
                <ExternalLink className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {t.contact}
              </a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base font-bold mb-4 text-purple-300">{t.services}</h4>
            <ul className="space-y-2">
              {t.servicesList.map((service, index) => (
                <li key={index} className="text-gray-300 hover:text-white transition-colors duration-300 flex items-start text-sm">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-bold mb-4 text-green-300">{t.contactInfo}</h4>
            <div className="space-y-3">
              <div className={`flex items-center space-x-3 group hover:translate-x-2 transition-transform duration-300 ${isRTL ? 'space-x-reverse' : ''}`}>
                <div className="bg-blue-500/20 p-2 rounded-full group-hover:bg-blue-500/30 transition-colors duration-300">
                  <Phone className="w-4 h-4 text-blue-400" />
                </div>
                <a href="tel:+901234567890" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">+90 123 456 7890</a>
              </div>
              <div className={`flex items-center space-x-3 group hover:translate-x-2 transition-transform duration-300 ${isRTL ? 'space-x-reverse' : ''}`}>
                <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-green-500/30 transition-colors duration-300">
                  <Mail className="w-4 h-4 text-green-400" />
                </div>
                <a href="mailto:info@alaaeducational.com" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">info@alaaeducational.com</a>
              </div>
              <div className={`flex items-start space-x-3 group hover:translate-x-2 transition-transform duration-300 ${isRTL ? 'space-x-reverse' : ''}`}>
                <div className="bg-purple-500/20 p-2 rounded-full group-hover:bg-purple-500/30 transition-colors duration-300">
                  <MapPin className="w-4 h-4 text-purple-400 mt-1" />
                </div>
                <div className="text-gray-300 text-sm">
                  <p>{language === 'ar' ? 'تركيا - إسطنبول' : language === 'tr' ? 'Türkiye - İstanbul' : 'Turkey - Istanbul'}</p>
                  <p>{language === 'ar' ? 'قبرص التركية - نيقوسيا' : language === 'tr' ? 'Kuzey Kıbrıs - Lefkoşa' : 'Northern Cyprus - Nicosia'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-16 pt-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className={`flex items-center space-x-2 ${isRTL ? 'space-x-reverse' : ''}`}>
              <span className="text-gray-400 text-sm">{t.madeWith}</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-gray-400 text-sm">
                {language === 'ar' ? t.madeBy : 
                 language === 'en' ? 'by Alaa Educational Consultancy Team' : 
                 'Alaa Eğitim Danışmanlığı Ekibi tarafından'}
              </span>
            </div>
            
            <p className="text-gray-400 text-sm text-center">
              {language === 'ar' ? t.copyright : 
               language === 'en' ? '© 2024 Alaa Educational Consultants. All rights reserved.' : 
               '© 2024 Alaa Eğitim Danışmanları. Tüm hakları saklıdır.'}
            </p>
            
            <div className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''}`}>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{t.privacy}</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{t.terms}</a>
              <button 
                onClick={scrollToTop}
                className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-blue-500/25 group"
                title={t.backToTop}
              >
                <ArrowUp className="w-4 h-4 text-white group-hover:animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;