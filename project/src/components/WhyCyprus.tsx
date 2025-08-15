import React, { useState } from 'react';
import { DollarSign, Globe, MapPin, Users, Briefcase, Heart, ChevronRight, Star, Award, Zap } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import ApplicationModal from './ApplicationModal';

interface WhyCyprusProps {
  language: 'ar' | 'en' | 'tr';
}

const WhyCyprus: React.FC<WhyCyprusProps> = ({ language }) => {
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [activeBenefit, setActiveBenefit] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const content = {
    ar: {
      title: 'لماذا قبرص التركية',
      subtitle: 'وجهتك المثالية للتعليم العالي',
      description: 'تعتبر قبرص التركية خيار أفضل للسفر والدراسة ومن الفوائد المميزة لها',
      benefits: [
        {
          title: 'جودة تعليم ورسوم معقولة',
          shortDesc: 'توفير يصل إلى 40% مع منح دراسية',
          description: 'يصل التوفير إلى 40% مقارنة بدول أخرى من تقديم منح، تخفيض خاص بالطلاب في المحلات التجارية وتوفر باصات مجانية من وإلى الجامعة',
          highlights: ['منح تصل إلى 50%', 'تخفيضات طلابية', 'مواصلات مجانية']
        },
        {
          title: 'الدراسة باللغة الإنجليزية',
          shortDesc: 'تطوير مهارات اللغة في بيئة دولية',
          description: 'مما يساعد الطالب بتطوير مهارة اللغة والتعايش مع بيئات ثقافية متنوعة، حيث تتاح الفرصة للتفاعل مع طلاب من مختلف الجنسيات',
          highlights: ['تعليم باللغة الإنجليزية', 'بيئة متعددة الثقافات', 'تطوير المهارات اللغوية']
        },
        {
          title: 'جمال الطبيعة الخلابة',
          shortDesc: 'جامعات بجانب البحر في بيئة ساحرة',
          description: 'تتفرد بعض الجامعات بوجودها بجانب البحر مما يساعد الطالب على الاستمتاع والتركيز على دراسته في مزيج سحري بين الشرق والغرب',
          highlights: ['جامعات ساحلية', 'طبيعة خلابة', 'مناخ متوسطي']
        },
        {
          title: 'سهولة المتطلبات والإجراءات',
          shortDesc: 'ضمان القبول بإجراءات مبسطة',
          description: 'ضمان القبول فما عليك إلا إرسال شهادة موثقة وجواز سفرك حتى يتسنى استخراج قبولك الجامعي',
          highlights: ['ضمان القبول 100%', 'إجراءات مبسطة', 'وثائق قليلة']
        },
        {
          title: 'فرص العمل الجزئية',
          shortDesc: 'أجور تصل إلى 1000 دولار شهرياً',
          description: 'للطلاب بأجور تصل إلى 1000 دولار وأكثر، مما يساعد في تغطية تكاليف المعيشة',
          highlights: ['عمل جزئي مسموح', 'أجور مجزية', 'تغطية تكاليف المعيشة']
        },
        {
          title: 'طابع شرقي وغربي',
          shortDesc: 'مساجد في الجامعات وثقافة متنوعة',
          description: 'حيث تجد المساجد الكبيرة موجودة في الجامعات مما يتيح للطالب أن لا يقصر في الجانب الديني',
          highlights: ['مساجد في الجامعات', 'احترام التنوع الديني', 'ثقافة شرقية وغربية']
        }
      ],
      culturalTitle: 'تجربة ثقافية فريدة',
      culturalDescription: 'تخيل نفسك في حرم جامعي تعجّ بأصوات مختلفة، ووجوه تحمل ملامح من شتى أنحاء العالم. هذه هي الحياة اليومية في قبرص التركية، حيث تتاح لك الفرصة للتفاعل مع طلاب من مختلف الجنسيات، وتكوين صداقات عابرة للقارات.',
      culturalFeatures: [
        'بيئة متعددة الثقافات',
        'تطوير المهارات الاجتماعية',
        'صداقات دولية',
        'نظرة عالمية واسعة'
      ],
      finalTitle: 'هل تخيلت يوماً أن تدرس وأنت تستمتع بأشعة الشمس الذهبية؟',
      finalDescription: 'في قبرص التركية، يمكنك الجمع بين الدراسة والاسترخاء على شواطئ البحر المتوسط الخلابة. الجامعات القبرصية التركية هي بوتقة تنصهر فيها الثقافات الشرقية والغربية، مما يمنحك فرصة فريدة لتوسيع آفاقك واكتساب نظرة عالمية.',
      startJourney: 'ابدأ رحلتك إلى قبرص التركية',
      clickToExpand: 'اضغط للمزيد',
      clickToCollapse: 'اضغط لإخفاء'
    },
    en: {
      title: 'Why Northern Cyprus',
      subtitle: 'Your Ideal Destination for Higher Education',
      description: 'Northern Cyprus is considered the best choice for travel and study, with distinctive benefits including',
      benefits: [
        {
          title: 'Quality Education and Reasonable Fees',
          shortDesc: 'Savings up to 40% with scholarships',
          description: 'Savings reach up to 40% compared to other countries through scholarships, special student discounts in stores, and free buses to and from the university',
          highlights: ['Scholarships up to 50%', 'Student Discounts', 'Free Transportation']
        },
        {
          title: 'Study in English',
          shortDesc: 'Develop language skills in international environment',
          description: 'Which helps students develop language skills and coexist with diverse cultural environments, where opportunities are available to interact with students from different nationalities',
          highlights: ['English Education', 'Multicultural Environment', 'Language Skills Development']
        },
        {
          title: 'Beautiful Scenic Nature',
          shortDesc: 'Universities by the sea in magical environment',
          description: 'Some universities are uniquely located by the sea, helping students enjoy and focus on their studies in a magical blend of East and West',
          highlights: ['Coastal Universities', 'Beautiful Nature', 'Mediterranean Climate']
        },
        {
          title: 'Easy Requirements and Procedures',
          shortDesc: 'Guaranteed admission with simple procedures',
          description: 'Guaranteed admission - all you need to do is send a certified certificate and your passport to obtain your university admission',
          highlights: ['100% Admission Guarantee', 'Simple Procedures', 'Minimal Documents']
        },
        {
          title: 'Part-time Work Opportunities',
          shortDesc: 'Wages up to $1000 monthly',
          description: 'For students with wages reaching $1000 and more, helping to cover living costs',
          highlights: ['Part-time Work Allowed', 'Good Wages', 'Cover Living Costs']
        },
        {
          title: 'Eastern and Western Character',
          shortDesc: 'Mosques in universities and diverse culture',
          description: 'Where you find large mosques present in universities, allowing students not to neglect the religious aspect',
          highlights: ['Mosques in Universities', 'Religious Diversity Respect', 'Eastern & Western Culture']
        }
      ],
      culturalTitle: 'Unique Cultural Experience',
      culturalDescription: 'Imagine yourself on a university campus bustling with different voices and faces bearing features from all corners of the world. This is daily life in Northern Cyprus, where you have the opportunity to interact with students from different nationalities and form friendships across continents.',
      culturalFeatures: [
        'Multicultural Environment',
        'Social Skills Development',
        'International Friendships',
        'Broad Global Perspective'
      ],
      finalTitle: 'Have you ever imagined studying while enjoying golden sunshine?',
      finalDescription: 'In Northern Cyprus, you can combine study and relaxation on the beautiful Mediterranean beaches. Northern Cyprus universities are a melting pot where Eastern and Western cultures merge, giving you a unique opportunity to broaden your horizons and gain a global perspective.',
      startJourney: 'Start Your Journey to Northern Cyprus',
      clickToExpand: 'Click for more',
      clickToCollapse: 'Click to hide'
    },
    tr: {
      title: 'Neden Kuzey Kıbrıs',
      subtitle: 'Yükseköğrenim için İdeal Destinasyonunuz',
      description: 'Kuzey Kıbrıs, seyahat ve eğitim için en iyi seçenek olarak kabul edilir, aşağıdaki avantajlarla',
      benefits: [
        {
          title: 'Kaliteli Eğitim ve Makul Ücretler',
          shortDesc: 'Burslarla %40\'a varan tasarruf',
          description: 'Burslar, mağazalarda özel öğrenci indirimleri ve üniversiteye gidiş-dönüş ücretsiz otobüsler sayesinde diğer ülkelere kıyasla %40\'a varan tasarruf',
          highlights: ['%50\'ye varan burslar', 'Öğrenci İndirimleri', 'Ücretsiz Ulaşım']
        },
        {
          title: 'İngilizce Eğitim',
          shortDesc: 'Uluslararası ortamda dil becerilerini geliştirme',
          description: 'Öğrencilerin dil becerilerini geliştirmelerine ve farklı kültürel ortamlarda bir arada yaşamalarına yardımcı olur, farklı milliyetlerden öğrencilerle etkileşim kurma fırsatları mevcuttur',
          highlights: ['İngilizce Eğitim', 'Çok Kültürlü Ortam', 'Dil Becerilerinin Geliştirilmesi']
        },
        {
          title: 'Güzel Manzaralı Doğa',
          shortDesc: 'Büyülü ortamda deniz kenarında üniversiteler',
          description: 'Bazı üniversiteler, öğrencilerin Doğu ve Batı\'nın büyülü bir karışımında çalışmalarını keyifle sürdürmelerine ve odaklanmalarına yardımcı olan deniz kenarında benzersiz bir konuma sahiptir',
          highlights: ['Sahil Üniversiteleri', 'Güzel Doğa', 'Akdeniz İklimi']
        },
        {
          title: 'Kolay Gereksinimler ve Prosedürler',
          shortDesc: 'Basit prosedürlerle garantili kabul',
          description: 'Garantili kabul - üniversite kabulünüzü almak için tek yapmanız gereken onaylı bir sertifika ve pasaportunuzu göndermektir',
          highlights: ['%100 Kabul Garantisi', 'Basit Prosedürler', 'Minimum Belgeler']
        },
        {
          title: 'Yarı Zamanlı İş Fırsatları',
          shortDesc: 'Aylık 1000$\'a kadar ücretler',
          description: 'Yaşam maliyetlerini karşılamaya yardımcı olan, 1000$ ve üzeri ücretlerle öğrenciler için',
          highlights: ['Yarı Zamanlı Çalışmaya İzin Verilir', 'İyi Ücretler', 'Yaşam Maliyetlerini Karşılama']
        },
        {
          title: 'Doğu ve Batı Karakteri',
          shortDesc: 'Üniversitelerde camiler ve çeşitli kültür',
          description: 'Üniversitelerde büyük camilerin bulunduğu, öğrencilerin dini yönü ihmal etmemesine olanak tanıyan yerler',
          highlights: ['Üniversitelerde Camiler', 'Dini Çeşitlilik Saygısı', 'Doğu ve Batı Kültürü']
        }
      ],
      culturalTitle: 'Benzersiz Kültürel Deneyim',
      culturalDescription: 'Dünyanın dört bir yanından özellikler taşıyan farklı sesler ve yüzlerle dolu bir üniversite kampüsünde kendinizi hayal edin. Bu, Kuzey Kıbrıs\'taki günlük yaşamdır; burada farklı milliyetlerden öğrencilerle etkileşim kurma ve kıtalararası dostluklar kurma fırsatına sahipsiniz.',
      culturalFeatures: [
        'Çok Kültürlü Ortam',
        'Sosyal Becerilerin Geliştirilmesi',
        'Uluslararası Dostluklar',
        'Geniş Küresel Perspektif'
      ],
      finalTitle: 'Altın güneş ışığının tadını çıkarırken ders çalışmayı hiç hayal ettiniz mi?',
      finalDescription: 'Kuzey Kıbrıs\'ta, güzel Akdeniz plajlarında çalışma ve dinlenmeyi birleştirebilirsiniz. Kuzey Kıbrıs üniversiteleri, Doğu ve Batı kültürlerinin birleştiği bir potadır ve size ufkunuzu genişletme ve küresel bir bakış açısı kazanma benzersiz fırsatı sunar.',
      startJourney: 'Kuzey Kıbrıs\'a Yolculuğunuzu Başlatın',
      clickToExpand: 'Daha fazlası için tıklayın',
      clickToCollapse: 'Gizlemek için tıklayın'
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const benefitIcons = [DollarSign, Globe, MapPin, Users, Briefcase, Heart];
  const colors = [
    { primary: 'from-green-500 to-emerald-600', secondary: 'from-green-50 to-emerald-50', icon: 'text-green-600', bg: 'bg-green-100' },
    { primary: 'from-blue-500 to-cyan-600', secondary: 'from-blue-50 to-cyan-50', icon: 'text-blue-600', bg: 'bg-blue-100' },
    { primary: 'from-purple-500 to-pink-600', secondary: 'from-purple-50 to-pink-50', icon: 'text-purple-600', bg: 'bg-purple-100' },
    { primary: 'from-orange-500 to-red-600', secondary: 'from-orange-50 to-red-50', icon: 'text-orange-600', bg: 'bg-orange-100' },
    { primary: 'from-teal-500 to-blue-600', secondary: 'from-teal-50 to-blue-50', icon: 'text-teal-600', bg: 'bg-teal-100' },
    { primary: 'from-rose-500 to-pink-600', secondary: 'from-rose-50 to-pink-50', icon: 'text-rose-600', bg: 'bg-rose-100' }
  ];

  const handleBenefitClick = (index: number) => {
    setActiveBenefit(activeBenefit === index ? null : index);
  };

  return (
    <>
      <section id="cyprus" className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900/20 transition-colors duration-500 overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Header with floating elements */}
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16 relative">
              {/* Floating background elements */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-r from-blue-200/30 to-purple-200/30 dark:from-blue-800/30 dark:to-purple-800/30 rounded-full animate-pulse"></div>
              <div className="absolute -top-5 -right-5 w-24 h-24 bg-gradient-to-r from-green-200/30 to-blue-200/30 dark:from-green-800/30 dark:to-blue-800/30 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-3 relative z-10">
                {t.title}
              </h2>
              <p className="text-lg text-navy-600 dark:text-gold-400 font-semibold mb-4 relative z-10">
                {t.subtitle}
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-navy-600 to-gold-500 dark:from-navy-400 dark:to-gold-400 mx-auto mb-6 rounded-full relative z-10"></div>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-4xl mx-auto relative z-10">
                {t.description}
              </p>
            </div>
          </AnimatedSection>

          {/* Interactive Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {t.benefits.map((benefit, index) => {
              const IconComponent = benefitIcons[index];
              const isActive = activeBenefit === index;
              const isHovered = hoveredCard === index;
              const colorScheme = colors[index];
              
              return (
                <AnimatedSection key={index} animation="slide-up" delay={400 + index * 100}>
                  <div 
                    className="relative group cursor-pointer"
                    onClick={() => handleBenefitClick(index)}
                  >
                    {/* Main Card */}
                    <div className={`relative bg-white dark:bg-slate-800 rounded-lg shadow-md dark:shadow-slate-900/50 overflow-hidden transition-all duration-500 transform ${
                      isActive ? 'scale-102 -translate-y-1' : 'hover:scale-101'
                    }`}>
                      
                      {/* Animated Background Gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorScheme.secondary} dark:from-slate-700 dark:to-slate-600 transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}></div>
                      
                      {/* Floating Particles */}
                      <div className={`absolute top-4 right-4 w-2 h-2 ${colorScheme.bg} rounded-full transition-all duration-500 ${
                        isActive ? 'opacity-100 animate-bounce' : 'opacity-0'
                      }`}></div>
                      <div className={`absolute bottom-6 left-6 w-1.5 h-1.5 ${colorScheme.bg} rounded-full transition-all duration-500 ${
                        isActive ? 'opacity-100 animate-bounce' : 'opacity-0'
                      }`} style={{ animationDelay: '0.2s' }}></div>
                      <div className={`absolute top-1/2 right-8 w-1 h-1 ${colorScheme.bg} rounded-full transition-all duration-500 ${
                        isActive ? 'opacity-100 animate-bounce' : 'opacity-0'
                      }`} style={{ animationDelay: '0.4s' }}></div>
                      
                      <div className="relative z-10 p-5">
                        {/* Icon Section */}
                        <div className={`mb-3 transition-all duration-500 ${
                          isActive ? 'transform scale-105 rotate-6' : ''
                        }`}>
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center mx-auto transition-all duration-500 ${
                            isActive 
                              ? `bg-gradient-to-r ${colorScheme.primary}` 
                              : `${colorScheme.bg} dark:bg-slate-700`
                          }`}>
                            <IconComponent className={`w-5 h-5 transition-colors duration-500 ${
                              isActive 
                                ? 'text-white' 
                                : `${colorScheme.icon} dark:text-slate-300`
                            }`} />
                          </div>
                        </div>
                        
                        {/* Title */}
                        <h3 className={`text-base font-bold mb-2 text-center transition-colors duration-300 ${
                          isActive 
                            ? `${colorScheme.icon} dark:${colorScheme.icon.replace('600', '400')}` 
                            : 'text-slate-800 dark:text-white'
                        }`}>
                          {benefit.title}
                        </h3>
                        
                        {/* Short Description */}
                        <p className="text-xs text-slate-600 dark:text-slate-300 text-center mb-3 leading-relaxed">
                          {benefit.shortDesc}
                        </p>
                        
                        {/* Expand/Collapse Indicator */}
                        <div className="text-center">
                          <div className={`inline-flex items-center space-x-2 text-xs font-medium transition-all duration-300 ${
                            isActive 
                              ? `${colorScheme.icon} dark:${colorScheme.icon.replace('600', '400')}` 
                              : 'text-slate-500 dark:text-slate-400'
                          } ${isRTL ? 'space-x-reverse' : ''}`}>
                            <span>{isActive ? t.clickToCollapse : t.clickToExpand}</span>
                            <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${
                              isActive ? 'rotate-90' : ''
                            }`} />
                          </div>
                        </div>
                        
                        {/* Expanded Content */}
                        <div className={`overflow-hidden transition-all duration-500 ${
                          isActive ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
                        }`}>
                          <div className={`p-4 rounded-lg bg-gradient-to-r ${colorScheme.secondary} dark:from-slate-700 dark:to-slate-600`}>
                            <p className="text-xs text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                              {benefit.description}
                            </p>
                            
                            {/* Highlights */}
                            <div className="space-y-1.5">
                              {benefit.highlights.map((highlight, hIndex) => (
                                <div key={hIndex} className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                                  <Star className={`w-3 h-3 ${colorScheme.icon} dark:${colorScheme.icon.replace('600', '400')}`} />
                                  <span className="text-slate-700 dark:text-slate-300 text-xs font-medium">{highlight}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Shine Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-1000 ${
                        isActive || isHovered ? 'translate-x-full' : '-translate-x-full'
                      }`}></div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Cultural Experience Section */}
          <AnimatedSection animation="scale-in" delay={1000}>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md dark:shadow-slate-900/50 mb-12 relative overflow-hidden">
              {/* Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 animate-pulse"></div>
              
              {/* Floating Elements */}
              <div className="absolute top-6 left-6 w-3 h-3 bg-blue-200/50 dark:bg-blue-800/50 rounded-full animate-bounce"></div>
              <div className="absolute top-12 right-8 w-2 h-2 bg-purple-200/50 dark:bg-purple-800/50 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-8 left-12 w-1.5 h-1.5 bg-green-200/50 dark:bg-green-800/50 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-6 right-6 w-4 h-4 bg-orange-200/50 dark:bg-orange-800/50 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
              
              <div className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="bg-gradient-to-r from-navy-600 to-gold-500 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                        <Globe className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">{t.culturalTitle}</h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                      {t.culturalDescription}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {t.culturalFeatures.map((feature, index) => (
                        <div key={index} className={`flex items-center space-x-2 p-2 rounded-lg bg-gradient-to-r from-navy-50 to-gold-50 dark:from-slate-700 dark:to-slate-600 hover:shadow-sm transition-all duration-300 ${isRTL ? 'space-x-reverse' : ''}`}>
                          <Award className="w-4 h-4 text-navy-600 dark:text-gold-400 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300 text-xs font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" 
                      alt="Cyprus landscape"
                      className="w-full h-64 object-cover rounded-lg shadow-md hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-600/20 to-transparent rounded-lg"></div>
                    
                    {/* Floating badges on image */}
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-md">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-3 h-3 text-gold-500" />
                        <span className="text-xs font-medium text-slate-800 dark:text-white">جودة عالية</span>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-md">
                      <div className="flex items-center space-x-2">
                        <Heart className="w-3 h-3 text-red-500" />
                        <span className="text-xs font-medium text-slate-800 dark:text-white">بيئة ودودة</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Final CTA Section */}
          <AnimatedSection animation="slide-up" delay={1200}>
            <div className="bg-gradient-to-r from-navy-600 to-gold-500 dark:from-navy-700 dark:to-gold-600 rounded-xl p-8 text-white text-center relative overflow-hidden">
              {/* Background Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-navy-400/20 to-gold-400/20 animate-pulse"></div>
              
              {/* Floating Elements */}
              <div className="absolute top-6 left-6 w-4 h-4 bg-white/20 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="absolute top-12 right-8 w-3 h-3 bg-white/15 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-8 left-12 w-2 h-2 bg-white/25 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-6 right-6 w-5 h-5 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
              
              <div className="relative z-10">
                <h3 className="text-xl lg:text-2xl font-bold mb-4">{t.finalTitle}</h3>
                <p className="text-sm mb-6 opacity-90 max-w-4xl mx-auto leading-relaxed">
                  {t.finalDescription}
                </p>
                <button 
                  onClick={() => setIsApplicationModalOpen(true)}
                  className="group bg-white text-navy-600 dark:bg-slate-800 dark:text-gold-400 px-6 py-3 rounded-full font-medium text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl btn-animate relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center space-x-3">
                    <span>{t.startJourney}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-navy-500/20 to-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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

export default WhyCyprus;