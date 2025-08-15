import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone, Mail, ArrowLeft, Search, Filter, Star } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

interface FAQPageProps {
  language: 'ar' | 'en' | 'tr';
}

const FAQPage: React.FC<FAQPageProps> = ({ language }) => {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const content = {
    ar: {
      title: 'الأسئلة الشائعة',
      subtitle: 'مركز المساعدة الشامل',
      description: 'ابحث عن إجابات لجميع أسئلتك حول الدراسة في قبرص التركية والخدمات التي نقدمها',
      backToHome: 'العودة للرئيسية',
      searchPlaceholder: 'ابحث في الأسئلة الشائعة...',
      categories: {
        all: 'جميع الأسئلة',
        admission: 'القبول والتسجيل',
        fees: 'الرسوم والتكاليف',
        scholarships: 'المنح الدراسية',
        life: 'الحياة الطلابية',
        services: 'خدماتنا',
        documents: 'الوثائق المطلوبة'
      },
      contactTitle: 'لم تجد إجابة لسؤالك؟',
      contactDescription: 'فريق الدعم متاح 24/7 للإجابة على جميع استفساراتك',
      contactUs: 'تواصل معنا',
      popularQuestions: 'الأسئلة الأكثر شيوعاً',
      relatedQuestions: 'أسئلة ذات صلة',
      helpful: 'هل كانت هذه الإجابة مفيدة؟',
      yes: 'نعم',
      no: 'لا',
      faqs: [
        {
          category: 'admission',
          question: 'ما هي متطلبات التسجيل في الجامعات؟',
          answer: 'للبكالوريوس: شهادة الثانوية العامة أو ما يعادلها + جواز السفر + صورة شخصية. للماجستير: شهادة البكالوريوس + كشف الدرجات + جواز السفر + خطابات توصية. للدكتوراه: شهادة الماجستير + كشف الدرجات + جواز السفر + اقتراح البحث.',
          popular: true
        },
        {
          category: 'life',
          question: 'هل يمكنني العمل أثناء الدراسة؟',
          answer: 'نعم، يُسمح للطلاب بالعمل بدوام جزئي لمدة تصل إلى 20 ساعة أسبوعياً. يمكن أن تصل الأجور إلى 1000 دولار شهرياً، مما يساعد في تغطية تكاليف المعيشة. يجب الحصول على تصريح عمل من الجامعة.',
          popular: true
        },
        {
          category: 'fees',
          question: 'ما هي تكلفة المعيشة في قبرص التركية؟',
          answer: 'تتراوح تكلفة المعيشة بين 400-800 دولار شهرياً شاملة السكن والطعام والمواصلات. السكن الجامعي: 150-300 دولار شهرياً. الطعام: 200-400 دولار شهرياً. المواصلات: مجانية للطلاب في معظم الجامعات.',
          popular: true
        },
        {
          category: 'admission',
          question: 'هل الشهادات معترف بها دولياً؟',
          answer: 'نعم، جميع الجامعات التي نتعامل معها معتمدة من التعليم العالي التركي والقبرصي ومعترف بها دولياً وعربياً. كما أن معظمها عضو في برنامج إراسموس للتبادل الطلابي ومعترف بها في الاتحاد الأوروبي.',
          popular: true
        },
        {
          category: 'admission',
          question: 'ما هي لغة التدريس؟',
          answer: 'معظم البرامج تُدرس باللغة الإنجليزية، مما يساعد الطلاب على تطوير مهاراتهم اللغوية والتفاعل مع بيئة دولية متنوعة. بعض البرامج متاحة باللغة التركية أيضاً.',
          popular: false
        },
        {
          category: 'scholarships',
          question: 'كيف يمكنني الحصول على منحة دراسية؟',
          answer: 'نوفر منح دراسية تتراوح من 25% إلى 50% للطلاب المتميزين. يمكنك التقديم من خلال نموذج المنحة الآمنة على موقعنا وسنقوم بتقييم طلبك بناءً على الدرجات الأكاديمية والأنشطة اللاصفية.',
          popular: true
        },
        {
          category: 'services',
          question: 'ما هي الخدمات التي تقدمونها؟',
          answer: 'نقدم خدمات شاملة تشمل: الاستشارة المجانية، استخراج القبول الجامعي، ترجمة وتعميد الوثائق، حجز السكن، استقبال من المطار، استخراج الإقامة، والمتابعة الأكاديمية طوال فترة الدراسة.',
          popular: false
        },
        {
          category: 'admission',
          question: 'كم يستغرق استخراج القبول الجامعي؟',
          answer: 'عادة ما يستغرق استخراج القبول الجامعي من 3-7 أيام عمل بعد تقديم الوثائق المطلوبة كاملة. في بعض الحالات الخاصة قد يستغرق وقتاً أطول حسب التخصص والجامعة.',
          popular: false
        },
        {
          category: 'documents',
          question: 'ما هي الوثائق المطلوبة للتقديم؟',
          answer: 'الوثائق الأساسية: جواز سفر ساري المفعول، شهادة آخر مؤهل دراسي مترجمة ومعتمدة، كشف درجات مترجم ومعتمد، صورة شخصية، شهادة صحية، وثيقة إثبات القدرة المالية (في بعض الحالات).',
          popular: false
        },
        {
          category: 'life',
          question: 'كيف هي الحياة الطلابية في قبرص التركية؟',
          answer: 'الحياة الطلابية نشطة ومتنوعة مع أنشطة ثقافية ورياضية متعددة. يوجد مساجد في الجامعات، مطاعم متنوعة، مراكز تسوق، وشواطئ جميلة. المناخ معتدل والبيئة آمنة ومرحبة بالطلاب الدوليين.',
          popular: false
        },
        {
          category: 'fees',
          question: 'هل يمكن دفع الرسوم على أقساط؟',
          answer: 'نعم، معظم الجامعات تسمح بدفع الرسوم الدراسية على أقساط. عادة ما يكون القسط الأول عند التسجيل والباقي على فصول دراسية. نساعدك في ترتيب خطة دفع مناسبة لظروفك المالية.',
          popular: false
        },
        {
          category: 'services',
          question: 'هل تقدمون خدمة المتابعة بعد التسجيل؟',
          answer: 'نعم، نقدم خدمة متابعة شاملة تشمل: المساعدة في الإجراءات الإدارية، حل المشاكل الأكاديمية، التواصل مع الأهل، المساعدة في تجديد الإقامة، والدعم في جميع جوانب الحياة الطلابية.',
          popular: false
        }
      ]
    },
    en: {
      title: 'Frequently Asked Questions',
      subtitle: 'Comprehensive Help Center',
      description: 'Find answers to all your questions about studying in Northern Cyprus and the services we provide',
      backToHome: 'Back to Home',
      searchPlaceholder: 'Search in FAQs...',
      categories: {
        all: 'All Questions',
        admission: 'Admission & Registration',
        fees: 'Fees & Costs',
        scholarships: 'Scholarships',
        life: 'Student Life',
        services: 'Our Services',
        documents: 'Required Documents'
      },
      contactTitle: 'Didn\'t find an answer to your question?',
      contactDescription: 'Support team available 24/7 to answer all your inquiries',
      contactUs: 'Contact Us',
      popularQuestions: 'Most Popular Questions',
      relatedQuestions: 'Related Questions',
      helpful: 'Was this answer helpful?',
      yes: 'Yes',
      no: 'No',
      faqs: [
        {
          category: 'admission',
          question: 'What are the registration requirements for universities?',
          answer: 'For Bachelor\'s: High school diploma or equivalent + passport + personal photo. For Master\'s: Bachelor\'s degree + transcript + passport + recommendation letters. For PhD: Master\'s degree + transcript + passport + research proposal.',
          popular: true
        },
        {
          category: 'life',
          question: 'Can I work while studying?',
          answer: 'Yes, students are allowed to work part-time for up to 20 hours per week. Wages can reach up to $1000 per month, helping to cover living costs. You must obtain a work permit from the university.',
          popular: true
        },
        {
          category: 'fees',
          question: 'What is the cost of living in Northern Cyprus?',
          answer: 'Living costs range between $400-800 per month including accommodation, food, and transportation. University accommodation: $150-300 per month. Food: $200-400 per month. Transportation: free for students at most universities.',
          popular: true
        },
        {
          category: 'admission',
          question: 'Are the degrees internationally recognized?',
          answer: 'Yes, all universities we work with are accredited by Turkish and Cypriot higher education and internationally and regionally recognized. Most are also members of the Erasmus student exchange program and recognized in the European Union.',
          popular: true
        },
        {
          category: 'admission',
          question: 'What is the language of instruction?',
          answer: 'Most programs are taught in English, helping students develop their language skills and interact with a diverse international environment. Some programs are also available in Turkish.',
          popular: false
        },
        {
          category: 'scholarships',
          question: 'How can I get a scholarship?',
          answer: 'We provide scholarships ranging from 25% to 50% for outstanding students. You can apply through the secure scholarship form on our website and we will evaluate your application based on academic grades and extracurricular activities.',
          popular: true
        },
        {
          category: 'services',
          question: 'What services do you provide?',
          answer: 'We provide comprehensive services including: free consultation, university admission processing, document translation and authentication, accommodation booking, airport reception, residence permit processing, and academic follow-up throughout the study period.',
          popular: false
        },
        {
          category: 'admission',
          question: 'How long does it take to get university admission?',
          answer: 'University admission usually takes 3-7 business days after submitting all required documents. In some special cases, it may take longer depending on the specialization and university.',
          popular: false
        },
        {
          category: 'documents',
          question: 'What documents are required for application?',
          answer: 'Basic documents: valid passport, translated and certified last educational qualification certificate, translated and certified transcript, personal photo, health certificate, proof of financial capability (in some cases).',
          popular: false
        },
        {
          category: 'life',
          question: 'How is student life in Northern Cyprus?',
          answer: 'Student life is active and diverse with multiple cultural and sports activities. There are mosques in universities, diverse restaurants, shopping centers, and beautiful beaches. The climate is moderate and the environment is safe and welcoming to international students.',
          popular: false
        },
        {
          category: 'fees',
          question: 'Can tuition fees be paid in installments?',
          answer: 'Yes, most universities allow tuition fees to be paid in installments. Usually the first installment is upon registration and the rest over academic semesters. We help you arrange a payment plan suitable for your financial circumstances.',
          popular: false
        },
        {
          category: 'services',
          question: 'Do you provide follow-up service after registration?',
          answer: 'Yes, we provide comprehensive follow-up service including: assistance with administrative procedures, solving academic problems, communication with parents, help with residence renewal, and support in all aspects of student life.',
          popular: false
        }
      ]
    },
    tr: {
      title: 'Sıkça Sorulan Sorular',
      subtitle: 'Kapsamlı Yardım Merkezi',
      description: 'Kuzey Kıbrıs\'ta eğitim ve sunduğumuz hizmetler hakkında tüm sorularınızın cevaplarını bulun',
      backToHome: 'Ana Sayfaya Dön',
      searchPlaceholder: 'SSS\'de ara...',
      categories: {
        all: 'Tüm Sorular',
        admission: 'Kabul ve Kayıt',
        fees: 'Ücretler ve Maliyetler',
        scholarships: 'Burslar',
        life: 'Öğrenci Yaşamı',
        services: 'Hizmetlerimiz',
        documents: 'Gerekli Belgeler'
      },
      contactTitle: 'Sorunuzun cevabını bulamadınız mı?',
      contactDescription: 'Destek ekibi tüm sorularınızı yanıtlamak için 7/24 müsait',
      contactUs: 'İletişime Geçin',
      popularQuestions: 'En Popüler Sorular',
      relatedQuestions: 'İlgili Sorular',
      helpful: 'Bu cevap yardımcı oldu mu?',
      yes: 'Evet',
      no: 'Hayır',
      faqs: [
        {
          category: 'admission',
          question: 'Üniversitelere kayıt gereksinimleri nelerdir?',
          answer: 'Lisans için: Lise diploması veya eşdeğeri + pasaport + kişisel fotoğraf. Yüksek lisans için: Lisans derecesi + transkript + pasaport + tavsiye mektupları. Doktora için: Yüksek lisans derecesi + transkript + pasaport + araştırma önerisi.',
          popular: true
        },
        {
          category: 'life',
          question: 'Okurken çalışabilir miyim?',
          answer: 'Evet, öğrencilerin haftada 20 saate kadar yarı zamanlı çalışmasına izin verilir. Ücretler ayda 1000 dolara kadar çıkabilir ve yaşam maliyetlerini karşılamaya yardımcı olur. Üniversiteden çalışma izni almanız gerekir.',
          popular: true
        },
        {
          category: 'fees',
          question: 'Kuzey Kıbrıs\'ta yaşam maliyeti nedir?',
          answer: 'Yaşam maliyetleri konaklama, yemek ve ulaşım dahil ayda 400-800 dolar arasında değişir. Üniversite konaklaması: ayda 150-300 dolar. Yemek: ayda 200-400 dolar. Ulaşım: çoğu üniversitede öğrenciler için ücretsiz.',
          popular: true
        },
        {
          category: 'admission',
          question: 'Diplomalar uluslararası olarak tanınıyor mu?',
          answer: 'Evet, çalıştığımız tüm üniversiteler Türk ve Kıbrıs yükseköğretimi tarafından akredite edilmiş ve uluslararası ve bölgesel olarak tanınmıştır. Çoğu aynı zamanda Erasmus öğrenci değişim programının üyesidir ve Avrupa Birliği\'nde tanınır.',
          popular: true
        },
        {
          category: 'admission',
          question: 'Öğretim dili nedir?',
          answer: 'Çoğu program İngilizce olarak öğretilir, bu da öğrencilerin dil becerilerini geliştirmelerine ve çeşitli uluslararası ortamla etkileşim kurmalarına yardımcı olur. Bazı programlar Türkçe olarak da mevcuttur.',
          popular: false
        },
        {
          category: 'scholarships',
          question: 'Nasıl burs alabilirim?',
          answer: 'Başarılı öğrenciler için %25 ile %50 arasında değişen burslar sağlıyoruz. Web sitemizdeki güvenli burs formu aracılığıyla başvurabilirsiniz ve başvurunuzu akademik notlar ve ders dışı etkinliklere göre değerlendireceğiz.',
          popular: true
        },
        {
          category: 'services',
          question: 'Hangi hizmetleri sağlıyorsunuz?',
          answer: 'Kapsamlı hizmetler sağlıyoruz: ücretsiz danışmanlık, üniversite kabul işlemleri, belge çevirisi ve onayı, konaklama rezervasyonu, havaalanı karşılama, oturma izni işlemleri ve eğitim süresi boyunca akademik takip.',
          popular: false
        },
        {
          category: 'admission',
          question: 'Üniversite kabulü ne kadar sürer?',
          answer: 'Üniversite kabulü genellikle tüm gerekli belgeler teslim edildikten sonra 3-7 iş günü sürer. Bazı özel durumlarda uzmanlık ve üniversiteye bağlı olarak daha uzun sürebilir.',
          popular: false
        },
        {
          category: 'documents',
          question: 'Başvuru için hangi belgeler gereklidir?',
          answer: 'Temel belgeler: geçerli pasaport, çevrilmiş ve onaylanmış son eğitim yeterlilik belgesi, çevrilmiş ve onaylanmış transkript, kişisel fotoğraf, sağlık sertifikası, mali yeterlilik belgesi (bazı durumlarda).',
          popular: false
        },
        {
          category: 'life',
          question: 'Kuzey Kıbrıs\'ta öğrenci yaşamı nasıl?',
          answer: 'Öğrenci yaşamı çoklu kültürel ve spor etkinlikleriyle aktif ve çeşitlidir. Üniversitelerde camiler, çeşitli restoranlar, alışveriş merkezleri ve güzel plajlar vardır. İklim ılıman ve ortam uluslararası öğrencilere güvenli ve misafirperverdir.',
          popular: false
        },
        {
          category: 'fees',
          question: 'Öğrenim ücretleri taksitle ödenebilir mi?',
          answer: 'Evet, çoğu üniversite öğrenim ücretlerinin taksitle ödenmesine izin verir. Genellikle ilk taksit kayıt sırasında, geri kalanı akademik dönemler boyunca ödenir. Mali durumunuza uygun bir ödeme planı düzenlemenize yardımcı oluyoruz.',
          popular: false
        },
        {
          category: 'services',
          question: 'Kayıt sonrası takip hizmeti sağlıyor musunuz?',
          answer: 'Evet, kapsamlı takip hizmeti sağlıyoruz: idari prosedürlerde yardım, akademik sorunları çözme, ebeveynlerle iletişim, oturma izni yenileme yardımı ve öğrenci yaşamının tüm yönlerinde destek.',
          popular: false
        }
      ]
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const filteredFAQs = t.faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularFAQs = t.faqs.filter(faq => faq.popular);

  const toggleQuestion = (index: number) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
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
              <div className="flex items-center justify-center mb-6">
                <button
                  onClick={() => window.location.href = '/#/'}
                  className={`flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300 mb-4 ${isRTL ? 'space-x-reverse' : ''}`}
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>{t.backToHome}</span>
                </button>
              </div>
              
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                  <HelpCircle className="w-8 h-8 text-white" />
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

      {/* Popular Questions */}
      {searchTerm === '' && selectedCategory === 'all' && (
        <section className="py-16 bg-slate-800">
          <div className="container mx-auto px-4">
            <AnimatedSection animation="slide-up" delay={200}>
              <div className="text-center mb-12">
                <div className="flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-yellow-500 mr-2" />
                  <h2 className="text-3xl font-bold text-white">{t.popularQuestions}</h2>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {popularFAQs.slice(0, 4).map((faq, index) => (
                  <div key={index} className="bg-slate-700 rounded-xl p-6 hover:bg-slate-600 transition-colors duration-300">
                    <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                    <p className="text-slate-300 text-sm line-clamp-3">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* FAQ List */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <AnimatedSection key={index} animation="slide-up" delay={100 + index * 50}>
                  <div className="bg-slate-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
                    <button
                      onClick={() => toggleQuestion(index)}
                      className={`w-full p-6 text-left transition-all duration-300 hover:bg-slate-700 ${
                        activeQuestion === index ? 'bg-blue-900/20' : ''
                      }`}
                    >
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="flex items-center space-x-4">
                          {faq.popular && (
                            <Star className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                          )}
                          <h3 className="text-lg font-semibold text-white pr-4">
                            {faq.question}
                          </h3>
                        </div>
                        <div className={`flex-shrink-0 transition-transform duration-300 ${
                          activeQuestion === index ? 'rotate-180' : ''
                        }`}>
                          <ChevronDown className="w-6 h-6 text-blue-400" />
                        </div>
                      </div>
                    </button>
                    
                    <div className={`overflow-hidden transition-all duration-500 ${
                      activeQuestion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="p-6 pt-0 border-t border-slate-700">
                        <p className="text-slate-300 leading-relaxed mb-4">
                          {faq.answer}
                        </p>
                        
                        {/* Helpful feedback */}
                        <div className="flex items-center space-x-4 pt-4 border-t border-slate-700">
                          <span className="text-sm text-slate-400">{t.helpful}</span>
                          <button className="text-green-400 hover:text-green-300 text-sm transition-colors duration-300">
                            {t.yes}
                          </button>
                          <button className="text-red-400 hover:text-red-300 text-sm transition-colors duration-300">
                            {t.no}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">لم نجد أي نتائج</h3>
                <p className="text-slate-400">جرب البحث بكلمات مختلفة أو تصفح الفئات المختلفة</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="scale-in" delay={200}>
            <div className="text-center text-white">
              <div className="flex items-center justify-center mb-6">
                <MessageCircle className="w-12 h-12 mr-4" />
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
  );
};

export default FAQPage;