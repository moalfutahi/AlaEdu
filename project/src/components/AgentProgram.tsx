import React, { useState } from 'react';
import { DollarSign, Users, TrendingUp, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface AgentProgramProps {
  language: 'ar' | 'en';
}

const AgentProgram: React.FC<AgentProgramProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    experience: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const content = {
    ar: {
      title: 'كن وكيلاً لنا واستفد من العمولات المجزية والقوية',
      description: 'انضم إلى شبكة وكلائنا المعتمدين واحصل على عمولات مجزية مقابل كل طالب تساعده في تحقيق حلمه الأكاديمي',
      featuresTitle: 'مميزات برنامج الوكلاء',
      features: [
        {
          title: 'عمولات مجزية',
          description: 'احصل على عمولات تنافسية مقابل كل طالب تقوم بتسجيله'
        },
        {
          title: 'دعم شامل',
          description: 'نوفر لك كافة المواد التسويقية والدعم الفني اللازم'
        },
        {
          title: 'نمو مستمر',
          description: 'فرصة لبناء شبكة عملاء دائمة ودخل مستمر'
        },
        {
          title: 'تدريب متخصص',
          description: 'برامج تدريبية شاملة لتطوير مهاراتك في المجال'
        }
      ],
      formTitle: 'فورما لتعبئة البيانات',
      formFields: {
        name: 'الاسم',
        organization: 'الجهة المقدمة',
        experience: 'هل سبق أن تم العمل في مجال التسويق بالعمولة وفي أي مجال كانت',
        phone: 'أرقام التواصل'
      },
      submitButton: 'إرسال الطلب'
    },
    en: {
      title: 'Become Our Agent and Benefit from Rewarding and Strong Commissions',
      description: 'Join our network of certified agents and earn rewarding commissions for every student you help achieve their academic dream',
      featuresTitle: 'Agent Program Features',
      features: [
        {
          title: 'Rewarding Commissions',
          description: 'Get competitive commissions for every student you register'
        },
        {
          title: 'Comprehensive Support',
          description: 'We provide you with all marketing materials and necessary technical support'
        },
        {
          title: 'Continuous Growth',
          description: 'Opportunity to build a permanent client network and continuous income'
        },
        {
          title: 'Specialized Training',
          description: 'Comprehensive training programs to develop your skills in the field'
        }
      ],
      formTitle: 'Data Entry Form',
      formFields: {
        name: 'Name',
        organization: 'Organization',
        experience: 'Have you previously worked in commission marketing and in what field?',
        phone: 'Contact Numbers'
      },
      submitButton: 'Submit Application'
    }
  };

  const t = content[language];
  const featureIcons = [DollarSign, Users, TrendingUp, Award];
  const colors = ['text-green-600', 'text-blue-600', 'text-purple-600', 'text-orange-600'];
  const bgColors = ['bg-green-100 dark:bg-green-900/50', 'bg-blue-100 dark:bg-blue-900/50', 'bg-purple-100 dark:bg-purple-900/50', 'bg-orange-100 dark:bg-orange-900/50'];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50 dark:from-slate-800 dark:to-blue-900/20 transition-colors duration-500">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-in" delay={200}>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 dark:text-white mb-6">
              {t.title}
            </h2>
            <div className="w-24 h-1 bg-green-600 dark:bg-green-400 mx-auto mb-8"></div>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              {t.description}
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <AnimatedSection animation="slide-right" delay={400}>
            <div>
              <h3 className="text-3xl font-bold text-slate-800 dark:text-white mb-8">{t.featuresTitle}</h3>
              
              <div className="space-y-6">
                {t.features.map((feature, index) => {
                  const IconComponent = featureIcons[index];
                  return (
                    <div key={index} className="flex items-start space-x-4 space-x-reverse">
                      <div className={`${bgColors[index]} p-3 rounded-full flex-shrink-0`}>
                        <IconComponent className={`w-6 h-6 ${colors[index]} dark:${colors[index].replace('600', '400')}`} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{feature.title}</h4>
                        <p className="text-slate-600 dark:text-slate-300">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="slide-left" delay={600}>
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl dark:shadow-slate-900/50">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center">{t.formTitle}</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.formFields.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.formFields.organization}
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.formFields.experience}
                  </label>
                  <textarea
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white resize-none"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.formFields.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg btn-animate"
                >
                  {t.submitButton}
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AgentProgram;