import React, { useState } from 'react';
import { X, Upload, User, Mail, Phone, MapPin, GraduationCap, FileText, Camera, Check, Building, Users } from 'lucide-react';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ar' | 'en' | 'tr';
  applicationType?: 'student' | 'representative';
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({ isOpen, onClose, language, applicationType = 'student' }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    nationality: '',
    birthDate: '',
    address: '',
    specialization: '',
    university: '',
    previousEducation: '',
    englishLevel: '',
    // Representative specific fields
    organization: '',
    experience: '',
    marketingExperience: '',
    studentCapacity: '',
    businessType: ''
  });

  const [files, setFiles] = useState({
    passport: null as File | null,
    certificate: null as File | null,
    photo: null as File | null
  });

  const [uploadStatus, setUploadStatus] = useState({
    passport: false,
    certificate: false,
    photo: false
  });

  const content = {
    ar: {
      studentTitle: 'تقديم طلب التسجيل',
      studentSubtitle: 'املأ البيانات المطلوبة وارفق الوثائق اللازمة',
      representativeTitle: 'طلب انضمام كممثل',
      representativeSubtitle: 'انضم إلى شبكة ممثلينا واحصل على عمولات مجزية',
      personalInfo: 'المعلومات الشخصية',
      academicInfo: 'المعلومات الأكاديمية',
      businessInfo: 'المعلومات التجارية',
      documents: 'الوثائق المطلوبة',
      firstName: 'الاسم الأول',
      lastName: 'الاسم الأخير',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      nationality: 'الجنسية',
      birthDate: 'تاريخ الميلاد',
      address: 'العنوان',
      specialization: 'التخصص المرغوب',
      university: 'الجامعة المفضلة',
      previousEducation: 'المؤهل الدراسي السابق',
      englishLevel: 'مستوى اللغة الإنجليزية',
      passport: 'صورة جواز السفر',
      certificate: 'الشهادة الثانوية أو الجامعية',
      photo: 'صورة شخصية',
      uploadPassport: 'ارفع صورة جواز السفر',
      uploadCertificate: 'ارفع الشهادة',
      uploadPhoto: 'ارفع صورة شخصية',
      // Representative fields
      organization: 'اسم المؤسسة أو الشركة',
      experience: 'سنوات الخبرة في التعليم',
      marketingExperience: 'خبرة في التسويق بالعمولة',
      studentCapacity: 'عدد الطلاب المتوقع سنوياً',
      businessType: 'نوع النشاط التجاري',
      submit: 'إرسال الطلب',
      cancel: 'إلغاء',
      required: 'مطلوب',
      fileUploaded: 'تم الرفع بنجاح',
      selectFile: 'اختر ملف',
      dragDrop: 'أو اسحب الملف هنا',
      maxSize: 'الحد الأقصى: 5 ميجابايت',
      supportedFormats: 'الصيغ المدعومة: JPG, PNG, PDF',
      specializations: [
        { value: '', label: 'اختر التخصص' },
        { value: 'medicine', label: 'الطب' },
        { value: 'engineering', label: 'الهندسة' },
        { value: 'business', label: 'إدارة الأعمال' },
        { value: 'it', label: 'تكنولوجيا المعلومات' },
        { value: 'aviation', label: 'الطيران' },
        { value: 'petroleum', label: 'هندسة النفط' }
      ],
      universities: [
        { value: '', label: 'اختر الجامعة' },
        { value: 'emu', label: 'جامعة شرق البحر المتوسط' },
        { value: 'neu', label: 'جامعة الشرق الأدنى' },
        { value: 'ciu', label: 'الجامعة الدولية لقبرص' },
        { value: 'kyrenia', label: 'جامعة كيرينيا' },
        { value: 'final', label: 'جامعة فاينل' },
        { value: 'gau', label: 'جامعة جيرنا الأمريكية' }
      ],
      businessTypes: [
        { value: '', label: 'اختر نوع النشاط' },
        { value: 'educational_center', label: 'مركز تعليمي' },
        { value: 'consultancy', label: 'مكتب استشارات' },
        { value: 'individual', label: 'فردي' },
        { value: 'online_platform', label: 'منصة إلكترونية' },
        { value: 'other', label: 'أخرى' }
      ],
      englishLevels: [
        { value: '', label: 'اختر مستوى اللغة الإنجليزية' },
        { value: 'beginner', label: 'مبتدئ' },
        { value: 'intermediate', label: 'متوسط' },
        { value: 'advanced', label: 'متقدم' },
        { value: 'native', label: 'متحدث أصلي' }
      ]
    },
    en: {
      studentTitle: 'Submit Application',
      studentSubtitle: 'Fill in the required information and upload necessary documents',
      representativeTitle: 'Representative Application',
      representativeSubtitle: 'Join our representative network and earn attractive commissions',
      personalInfo: 'Personal Information',
      academicInfo: 'Academic Information',
      businessInfo: 'Business Information',
      documents: 'Required Documents',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      phone: 'Phone Number',
      nationality: 'Nationality',
      birthDate: 'Date of Birth',
      address: 'Address',
      specialization: 'Desired Specialization',
      university: 'Preferred University',
      previousEducation: 'Previous Education',
      englishLevel: 'English Level',
      passport: 'Passport Photo',
      certificate: 'High School or University Certificate',
      photo: 'Personal Photo',
      uploadPassport: 'Upload Passport Photo',
      uploadCertificate: 'Upload Certificate',
      uploadPhoto: 'Upload Personal Photo',
      // Representative fields
      organization: 'Organization or Company Name',
      experience: 'Years of Experience in Education',
      marketingExperience: 'Commission Marketing Experience',
      studentCapacity: 'Expected Annual Student Count',
      businessType: 'Business Type',
      submit: 'Submit Application',
      cancel: 'Cancel',
      required: 'Required',
      fileUploaded: 'Successfully Uploaded',
      selectFile: 'Select File',
      dragDrop: 'or drag file here',
      maxSize: 'Max size: 5MB',
      supportedFormats: 'Supported formats: JPG, PNG, PDF',
      specializations: [
        { value: '', label: 'Choose Specialization' },
        { value: 'medicine', label: 'Medicine' },
        { value: 'engineering', label: 'Engineering' },
        { value: 'business', label: 'Business Administration' },
        { value: 'it', label: 'Information Technology' },
        { value: 'aviation', label: 'Aviation' },
        { value: 'petroleum', label: 'Petroleum Engineering' }
      ],
      universities: [
        { value: '', label: 'Choose University' },
        { value: 'emu', label: 'Eastern Mediterranean University' },
        { value: 'neu', label: 'Near East University' },
        { value: 'ciu', label: 'Cyprus International University' },
        { value: 'kyrenia', label: 'Kyrenia University' },
        { value: 'final', label: 'Final University' },
        { value: 'gau', label: 'Girne American University' }
      ],
      businessTypes: [
        { value: '', label: 'Choose Business Type' },
        { value: 'educational_center', label: 'Educational Center' },
        { value: 'consultancy', label: 'Consultancy Office' },
        { value: 'individual', label: 'Individual' },
        { value: 'online_platform', label: 'Online Platform' },
        { value: 'other', label: 'Other' }
      ],
      englishLevels: [
        { value: '', label: 'Choose English Level' },
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'advanced', label: 'Advanced' },
        { value: 'native', label: 'Native Speaker' }
      ]
    },
    tr: {
      studentTitle: 'Başvuru Gönder',
      studentSubtitle: 'Gerekli bilgileri doldurun ve gerekli belgeleri yükleyin',
      representativeTitle: 'Temsilci Başvurusu',
      representativeSubtitle: 'Temsilci ağımıza katılın ve cazip komisyonlar kazanın',
      personalInfo: 'Kişisel Bilgiler',
      academicInfo: 'Akademik Bilgiler',
      businessInfo: 'İş Bilgileri',
      documents: 'Gerekli Belgeler',
      firstName: 'Ad',
      lastName: 'Soyad',
      email: 'E-posta',
      phone: 'Telefon Numarası',
      nationality: 'Uyruk',
      birthDate: 'Doğum Tarihi',
      address: 'Adres',
      specialization: 'İstenen Bölüm',
      university: 'Tercih Edilen Üniversite',
      previousEducation: 'Önceki Eğitim',
      englishLevel: 'İngilizce Seviyesi',
      passport: 'Pasaport Fotoğrafı',
      certificate: 'Lise veya Üniversite Diploması',
      photo: 'Kişisel Fotoğraf',
      uploadPassport: 'Pasaport Fotoğrafı Yükle',
      uploadCertificate: 'Diploma Yükle',
      uploadPhoto: 'Kişisel Fotoğraf Yükle',
      // Representative fields
      organization: 'Kurum veya Şirket Adı',
      experience: 'Eğitim Alanında Deneyim Yılı',
      marketingExperience: 'Komisyon Pazarlama Deneyimi',
      studentCapacity: 'Beklenen Yıllık Öğrenci Sayısı',
      businessType: 'İş Türü',
      submit: 'Başvuruyu Gönder',
      cancel: 'İptal',
      required: 'Gerekli',
      fileUploaded: 'Başarıyla Yüklendi',
      selectFile: 'Dosya Seç',
      dragDrop: 'veya dosyayı buraya sürükle',
      maxSize: 'Maksimum boyut: 5MB',
      supportedFormats: 'Desteklenen formatlar: JPG, PNG, PDF',
      specializations: [
        { value: '', label: 'Bölüm Seçin' },
        { value: 'medicine', label: 'Tıp' },
        { value: 'engineering', label: 'Mühendislik' },
        { value: 'business', label: 'İşletme' },
        { value: 'it', label: 'Bilgi Teknolojileri' },
        { value: 'aviation', label: 'Havacılık' },
        { value: 'petroleum', label: 'Petrol Mühendisliği' }
      ],
      universities: [
        { value: '', label: 'Üniversite Seçin' },
        { value: 'emu', label: 'Doğu Akdeniz Üniversitesi' },
        { value: 'neu', label: 'Yakın Doğu Üniversitesi' },
        { value: 'ciu', label: 'Kıbrıs Uluslararası Üniversitesi' },
        { value: 'kyrenia', label: 'Girne Üniversitesi' },
        { value: 'final', label: 'Final Üniversitesi' },
        { value: 'gau', label: 'Girne Amerikan Üniversitesi' }
      ],
      businessTypes: [
        { value: '', label: 'İş Türünü Seçin' },
        { value: 'educational_center', label: 'Eğitim Merkezi' },
        { value: 'consultancy', label: 'Danışmanlık Ofisi' },
        { value: 'individual', label: 'Bireysel' },
        { value: 'online_platform', label: 'Online Platform' },
        { value: 'other', label: 'Diğer' }
      ],
      englishLevels: [
        { value: '', label: 'İngilizce Seviyesi Seçin' },
        { value: 'beginner', label: 'Başlangıç' },
        { value: 'intermediate', label: 'Orta' },
        { value: 'advanced', label: 'İleri' },
        { value: 'native', label: 'Ana Dil' }
      ]
    }
  };

  const t = content[language];
  const isRTL = language === 'ar';
  const isRepresentative = applicationType === 'representative';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileUpload = (fileType: 'passport' | 'certificate' | 'photo', file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت');
      return;
    }

    setFiles({
      ...files,
      [fileType]: file
    });

    setUploadStatus({
      ...uploadStatus,
      [fileType]: true
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, fileType: 'passport' | 'certificate' | 'photo') => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(fileType, file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Create FormData object
      const formDataToSend = new FormData();
      
      // Add form fields
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });
      
      // Add files
      Object.entries(files).forEach(([key, file]) => {
        if (file) {
          formDataToSend.append(key, file);
        }
      });
      
      // Add language
      formDataToSend.append('language', language);
      
      // Send to backend (you'll need to implement this endpoint)
      const response = await fetch('/api/submit-application', {
        method: 'POST',
        body: formDataToSend,
      });
      
      if (response.ok) {
        alert('تم إرسال الطلب بنجاح! سنتواصل معك قريباً.');
        onClose();
      } else {
        throw new Error('Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.');
    }
  };

  if (!isOpen) return null;

  const FileUploadArea = ({ 
    fileType, 
    icon: Icon, 
    title, 
    uploadText 
  }: { 
    fileType: 'passport' | 'certificate' | 'photo';
    icon: React.ComponentType<any>;
    title: string;
    uploadText: string;
  }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {title} <span className="text-red-500">*</span>
      </label>
      <div
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300 ${
          uploadStatus[fileType]
            ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
            : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 bg-slate-50 dark:bg-slate-800'
        }`}
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, fileType)}
      >
        <input
          type="file"
          accept="image/*,.pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileUpload(fileType, file);
          }}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        {uploadStatus[fileType] ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="bg-green-500 p-3 rounded-full">
              <Check className="w-6 h-6 text-white" />
            </div>
            <p className="text-green-600 dark:text-green-400 font-medium">{t.fileUploaded}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{files[fileType]?.name}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
              <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-medium">{uploadText}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t.selectFile}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{t.dragDrop}</p>
            <div className="text-xs text-slate-400 dark:text-slate-500 space-y-1">
              <p>{t.maxSize}</p>
              <p>{t.supportedFormats}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="flex items-center">
              <div className="bg-white/20 p-3 rounded-full mr-4">
                {isRepresentative ? (
                  <Building className="w-6 h-6 text-white" />
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {isRepresentative ? t.representativeTitle : t.studentTitle}
                </h2>
                <p className="opacity-90">
                  {isRepresentative ? t.representativeSubtitle : t.studentSubtitle}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h3 className={`text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center ${isRTL ? 'space-x-reverse' : 'space-x-3'}`}>
                <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <span>{t.personalInfo}</span>
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.firstName} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.lastName} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.phone} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.nationality} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.birthDate} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    required
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {t.address} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  required
                />
              </div>
            </div>

            {/* Academic Information (Students only) */}
            {!isRepresentative && (
              <div>
                <h3 className={`text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center ${isRTL ? 'space-x-reverse' : 'space-x-3'}`}>
                  <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  <span>{t.academicInfo}</span>
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.specialization} <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      required
                    >
                      {t.specializations.map((spec) => (
                        <option key={spec.value} value={spec.value}>
                          {spec.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.university} <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="university"
                      value={formData.university}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      required
                    >
                      {t.universities.map((uni) => (
                        <option key={uni.value} value={uni.value}>
                          {uni.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.previousEducation} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="previousEducation"
                      value={formData.previousEducation}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      placeholder="مثال: الثانوية العامة، البكالوريوس"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.englishLevel} <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="englishLevel"
                      value={formData.englishLevel}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      required
                    >
                      {t.englishLevels.map((level) => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Business Information (Representatives only) */}
            {isRepresentative && (
              <div>
                <h3 className={`text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center ${isRTL ? 'space-x-reverse' : 'space-x-3'}`}>
                  <Building className="w-6 h-6 text-green-600 dark:text-green-400" />
                  <span>{t.businessInfo}</span>
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.organization} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.businessType} <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      required
                    >
                      {t.businessTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.experience} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      min="0"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {t.studentCapacity} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="studentCapacity"
                      value={formData.studentCapacity}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                      min="1"
                      required
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t.marketingExperience} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="marketingExperience"
                    value={formData.marketingExperience}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white resize-none"
                    placeholder="اذكر خبرتك في التسويق بالعمولة والمجالات التي عملت بها"
                    required
                  />
                </div>
              </div>
            )}

            {/* Documents Upload (Students only) */}
            {!isRepresentative && (
              <div>
                <h3 className={`text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center ${isRTL ? 'space-x-reverse' : 'space-x-3'}`}>
                  <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
                  <span>{t.documents}</span>
                </h3>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <FileUploadArea
                    fileType="passport"
                    icon={FileText}
                    title={t.passport}
                    uploadText={t.uploadPassport}
                  />
                  
                  <FileUploadArea
                    fileType="certificate"
                    icon={GraduationCap}
                    title={t.certificate}
                    uploadText={t.uploadCertificate}
                  />
                  
                  <FileUploadArea
                    fileType="photo"
                    icon={Camera}
                    title={t.photo}
                    uploadText={t.uploadPhoto}
                  />
                </div>
              </div>
            )}

            {/* Submit Buttons */}
            <div className={`flex gap-4 pt-6 border-t border-slate-200 dark:border-slate-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                type="submit"
                className={`flex-1 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg ${
                  isRepresentative 
                    ? 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                }`}
              >
                {t.submit}
              </button>
              
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-4 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-300"
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;