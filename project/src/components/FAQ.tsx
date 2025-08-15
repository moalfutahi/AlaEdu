import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone, Mail } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface FAQProps {
  language: 'ar' | 'en' | 'tr';
}

const FAQ: React.FC<FAQProps> = ({ language }) => {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  const content = {
    ar: {
      title: 'الأسئلة الشائعة',
      subtitle: 'إجابات على أكثر الأسئلة شيوعاً حول الدراسة في قبرص التركية',
      contactTitle: 'لم تجد إجابة لسؤالك؟',
      contactDescription: 'تواصل معنا وسنجيب على جميع استفساراتك',
      contactUs: 'تواصل معنا',
      faqs: [
        {
          question: 'ما هي متطلبات التسجيل في الجامعات؟',
          answer: 'للبكالوريوس: شهادة الثانوية العامة أو ما يعادلها + جواز السفر. للماجستير: شهادة البكالوريوس + كشف الدرجات + جواز السفر. للدكتوراه: شهادة الماجستير + كشف الدرجات + جواز السفر.'
        },
        {
          question: 'هل يمكنني العمل أثناء الدراسة؟',
          answer: 'نعم، يُسمح للطلاب بالعمل بدوام جزئي لمدة تصل إلى 20 ساعة أسبوعياً. يمكن أن تصل الأجور إلى 1000 دولار شهرياً، مما يساعد في تغطية تكاليف المعيشة.'
        },
        {
          question: 'ما هي تكلفة المعيشة في قبرص التركية؟',
          answer: 'تتراوح تكلفة المعيشة بين 400-800 دولار شهرياً شاملة السكن والطعام والمواصلات. هذا يجعلها أقل تكلفة بنسبة 40% مقارنة بالدول الأوروبية الأخرى.'
        },
        {
          question: 'هل الشهادات معترف بها دولياً؟',
          answer: 'نعم، جميع الجامعات التي نتعامل معها معتمدة من التعليم العالي التركي والقبرصي ومعترف بها دولياً وعربياً. كما أن معظمها عضو في برنامج إراسموس للتبادل الطلابي.'
        },
        {
          question: 'ما هي لغة التدريس؟',
          answer: 'معظم البرامج تُدرس باللغة الإنجليزية، مما يساعد الطلاب على تطوير مهاراتهم اللغوية والتفاعل مع بيئة دولية متنوعة.'
        },
        {
          question: 'كيف يمكنني الحصول على منحة دراسية؟',
          answer: 'نوفر منح دراسية تتراوح من 25% إلى 50% للطلاب المتميزين. يمكنك التقديم من خلال نموذج المنحة الآمنة على موقعنا وسنقوم بتقييم طلبك.'
        },
        {
          question: 'ما هي الخدمات التي تقدمونها؟',
          answer: 'نقدم خدمات شاملة تشمل: الاستشارة المجانية، استخراج القبول الجامعي، ترجمة وتعميد الوثائق، حجز السكن، استقبال من المطار، استخراج الإقامة، والمتابعة الأكاديمية.'
        },
        {
          question: 'كم يستغرق استخراج القبول الجامعي؟',
          answer: 'عادة ما يستغرق استخراج القبول الجامعي من 3-7 أيام عمل بعد تقديم الوثائق المطلوبة كاملة.'
        }
      ]
    },
    en: {
      title: 'Frequently Asked Questions',
      subtitle: 'Answers to the most common questions about studying in Northern Cyprus',
      contactTitle: 'Didn\'t find an answer to your question?',
      contactDescription: 'Contact us and we will answer all your inquiries',
      contactUs: 'Contact Us',
      faqs: [
        {
          question: 'What are the registration requirements for universities?',
          answer: 'For Bachelor\'s: High school diploma or equivalent + passport. For Master\'s: Bachelor\'s degree + transcript + passport. For PhD: Master\'s degree + transcript + passport.'
        },
        {
          question: 'Can I work while studying?',
          answer: 'Yes, students are allowed to work part-time for up to 20 hours per week. Wages can reach up to $1000 per month, helping to cover living costs.'
        },
        {
          question: 'What is the cost of living in Northern Cyprus?',
          answer: 'Living costs range between $400-800 per month including accommodation, food, and transportation. This makes it 40% less expensive compared to other European countries.'
        },
        {
          question: 'Are the degrees internationally recognized?',
          answer: 'Yes, all universities we work with are accredited by Turkish and Cypriot higher education and internationally and regionally recognized. Most are also members of the Erasmus student exchange program.'
        },
        {
          question: 'What is the language of instruction?',
          answer: 'Most programs are taught in English, helping students develop their language skills and interact with a diverse international environment.'
        },
        {
          question: 'How can I get a scholarship?',
          answer: 'We provide scholarships ranging from 25% to 50% for outstanding students. You can apply through the secure scholarship form on our website and we will evaluate your application.'
        },
        {
          question: 'What services do you provide?',
          answer: 'We provide comprehensive services including: free consultation, university admission processing, document translation and authentication, accommodation booking, airport reception, residence permit processing, and academic follow-up.'
        },
        {
          question: 'How long does it take to get university admission?',
          answer: 'University admission usually takes 3-7 business days after submitting all required documents.'
        }
      ]
    },
    tr: {
      title: 'Sıkça Sorulan Sorular',
      subtitle: 'Kuzey Kıbrıs\'ta eğitim hakkında en sık sorulan soruların cevapları',
      contactTitle: 'Sorunuzun cevabını bulamadınız mı?',
      contactDescription: 'Bizimle iletişime geçin, tüm sorularınızı yanıtlayalım',
      contactUs: 'İletişime Geçin',
      faqs: [
        {
          question: 'Üniversitelere kayıt gereksinimleri nelerdir?',
          answer: 'Lisans için: Lise diploması veya eşdeğeri + pasaport. Yüksek lisans için: Lisans derecesi + transkript + pasaport. Doktora için: Yüksek lisans derecesi + transkript + pasaport.'
        },
        {
          question: 'Okurken çalışabilir miyim?',
          answer: 'Evet, öğrencilerin haftada 20 saate kadar yarı zamanlı çalışmasına izin verilir. Ücretler ayda 1000 dolara kadar çıkabilir ve yaşam maliyetlerini karşılamaya yardımcı olur.'
        },
        {
          question: 'Kuzey Kıbrıs\'ta yaşam maliyeti nedir?',
          answer: 'Yaşam maliyetleri konaklama, yemek ve ulaşım dahil ayda 400-800 dolar arasında değişir. Bu, diğer Avrupa ülkelerine kıyasla %40 daha ucuz yapar.'
        },
        {
          question: 'Diplomalar uluslararası olarak tanınıyor mu?',
          answer: 'Evet, çalıştığımız tüm üniversiteler Türk ve Kıbrıs yükseköğretimi tarafından akredite edilmiş ve uluslararası ve bölgesel olarak tanınmıştır. Çoğu aynı zamanda Erasmus öğrenci değişim programının üyesidir.'
        },
        {
          question: 'Öğretim dili nedir?',
          answer: 'Çoğu program İngilizce olarak öğretilir, bu da öğrencilerin dil becerilerini geliştirmelerine ve çeşitli uluslararası ortamla etkileşim kurmalarına yardımcı olur.'
        },
        {
          question: 'Nasıl burs alabilirim?',
          answer: 'Başarılı öğrenciler için %25 ile %50 arasında değişen burslar sağlıyoruz. Web sitemizdeki güvenli burs formu aracılığıyla başvurabilirsiniz ve başvurunuzu değerlendireceğiz.'
        },
        {
          question: 'Hangi hizmetleri sağlıyorsunuz?',
          answer: 'Kapsamlı hizmetler sağlıyoruz: ücretsiz danışmanlık, üniversite kabul işlemleri, belge çevirisi ve onayı, konaklama rezervasyonu, havaalanı karşılama, oturma izni işlemleri ve akademik takip.'
        },
        {
          question: 'Üniversite kabulü ne kadar sürer?',
          answer: 'Üniversite kabulü genellikle tüm gerekli belgeler teslim edildikten sonra 3-7 iş günü sürer.'
        }
      ]
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';

  const toggleQuestion = (index: number) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900/20 transition-colors duration-500">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-in" delay={200}>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white">{t.title}</h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              {t.subtitle}
            </p>
          </div>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {t.faqs.map((faq, index) => (
              <AnimatedSection key={index} animation="slide-up" delay={300 + index * 50}>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg dark:shadow-slate-900/50 overflow-hidden transition-all duration-300 hover:shadow-xl">
                  <button
                    onClick={() => toggleQuestion(index)}
                    className={`w-full p-6 text-left transition-all duration-300 hover:bg-gray-50 dark:hover:bg-slate-700 ${
                      activeQuestion === index ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                  >
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h3 className="text-lg font-semibold text-slate-800 dark:text-white pr-4">
                        {faq.question}
                      </h3>
                      <div className={`flex-shrink-0 transition-transform duration-300 ${
                        activeQuestion === index ? 'rotate-180' : ''
                      }`}>
                        <ChevronDown className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-500 ${
                    activeQuestion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="p-6 pt-0 border-t border-gray-100 dark:border-slate-700">
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <AnimatedSection animation="scale-in" delay={800}>
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 rounded-3xl p-12 text-white text-center">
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
  );
};

export default FAQ;