import React, { useState } from 'react';
import { FileText, Upload, CheckCircle, GraduationCap } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import ApplicationModal from './ApplicationModal';

interface RegistrationStepsProps {
  language: 'ar' | 'en' | 'tr';
}

const RegistrationSteps: React.FC<RegistrationStepsProps> = ({ language }) => {
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);

  const content = {
    ar: {
      title: 'خطوات وإجراءات تسجيل الطلاب',
      description: 'عملية بسيطة وسهلة للحصول على قبولك الجامعي في أفضل الجامعات',
      steps: [
        {
          title: 'اختيار التخصص المناسب',
          description: 'نساعدك في اختيار التخصص الذي يناسب ميولك وأهدافك المهنية'
        },
        {
          title: 'إرسال الوثائق المطلوبة',
          description: 'للبكالوريوس: شهادة ثالث ثانوي أو دبلوم + جواز سفر'
        },
        {
          title: 'للماجستير والدكتوراه',
          description: 'شهادة البكالوريوس/الماجستير مع كشف الدرجات + جواز سفر'
        },
        {
          title: 'الحصول على القبول',
          description: 'نضمن لك الحصول على القبول في الجامعة المناسبة'
        }
      ],
      bottomTitle: 'سهولة المتطلبات والإجراءات وضمان القبول',
      bottomDescription: 'فما عليك إلا إرسال شهادة موثقة وجواز سفرك حتى يتسنى استخراج قبولك الجامعي',
      registerNow: 'ابدأ التسجيل الآن'
    },
    en: {
      title: 'Student Registration Steps and Procedures',
      description: 'A simple and easy process to get your university admission at the best universities',
      steps: [
        {
          title: 'Choose the Right Specialization',
          description: 'We help you choose the specialization that suits your interests and professional goals'
        },
        {
          title: 'Send Required Documents',
          description: 'For Bachelor\'s: High school diploma or equivalent + passport'
        },
        {
          title: 'For Master\'s and PhD',
          description: 'Bachelor\'s/Master\'s degree with transcript + passport'
        },
        {
          title: 'Get Admission',
          description: 'We guarantee you admission to the appropriate university'
        }
      ],
      bottomTitle: 'Easy Requirements and Procedures with Guaranteed Admission',
      bottomDescription: 'All you need to do is send a certified certificate and your passport to obtain your university admission',
      registerNow: 'Start Registration Now'
    },
    tr: {
      title: 'Öğrenci Kayıt Adımları ve Prosedürleri',
      description: 'En iyi üniversitelerde üniversite kabulünüzü almak için basit ve kolay bir süreç',
      steps: [
        {
          title: 'Doğru Uzmanlığı Seçin',
          description: 'İlgi alanlarınıza ve profesyonel hedeflerinize uygun uzmanlığı seçmenize yardımcı oluyoruz'
        },
        {
          title: 'Gerekli Belgeleri Gönderin',
          description: 'Lisans için: Lise diploması veya eşdeğeri + pasaport'
        },
        {
          title: 'Yüksek Lisans ve Doktora için',
          description: 'Lisans/Yüksek Lisans derecesi ve transkript + pasaport'
        },
        {
          title: 'Kabul Alın',
          description: 'Uygun üniversiteye kabulünüzü garanti ediyoruz'
        }
      ],
      bottomTitle: 'Kolay Gereksinimler ve Prosedürler ile Garantili Kabul',
      bottomDescription: 'Üniversite kabulünüzü almak için tek yapmanız gereken onaylı bir sertifika ve pasaportunuzu göndermektir',
      registerNow: 'Şimdi Kayıt Olun'
    }
  };

  const t = content[language];
  const stepIcons = [GraduationCap, FileText, Upload, CheckCircle];
  const isRTL = language === 'ar';

  return (
    <>
      <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-500">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-4">
                {t.title}
              </h2>
              <div className="w-20 h-1 bg-navy-600 dark:bg-gold-400 mx-auto mb-6 rounded-full"></div>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                {t.description}
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.steps.map((step, index) => {
              const IconComponent = stepIcons[index];
              return (
                <AnimatedSection key={index} animation="slide-up" delay={300 + index * 100}>
                  <div className="relative">
                    <div className="bg-gradient-to-br from-navy-50 to-white dark:from-slate-800 dark:to-slate-700 p-6 rounded-lg shadow-md hover:shadow-lg dark:shadow-slate-900/50 transition-all duration-300 text-center card-hover hover-lift">
                      <div className="bg-navy-100 dark:bg-navy-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-6 h-6 text-navy-600 dark:text-gold-400" />
                      </div>
                      <div className="absolute -top-3 -right-3 bg-navy-600 dark:bg-gold-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">
                        {index + 1}
                      </div>
                      <h3 className="text-base font-bold text-slate-800 dark:text-white mb-3">{step.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.description}</p>
                    </div>
                    {index < t.steps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-navy-200 dark:bg-navy-700 transform -translate-y-1/2"></div>
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection animation="scale-in" delay={800}>
            <div className="mt-12 bg-gradient-to-r from-navy-600 to-indigo-700 dark:from-navy-700 dark:to-indigo-800 rounded-xl p-8 text-white text-center">
              <h3 className="text-xl font-bold mb-4">{t.bottomTitle}</h3>
              <p className="text-sm mb-6 opacity-90">
                {t.bottomDescription}
              </p>
              <button 
                onClick={() => setIsApplicationModalOpen(true)}
                className="bg-white text-navy-600 dark:bg-slate-800 dark:text-gold-400 px-6 py-3 rounded-full font-medium text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg btn-animate"
              >
                {t.registerNow}
              </button>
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

export default RegistrationSteps;