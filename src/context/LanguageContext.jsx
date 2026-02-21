import { createContext, useState, useContext } from 'react'

const LanguageContext = createContext()

export const translations = {
  en: {
    // Navbar
    home: 'Home',
    team: 'Team',
    projects: 'Projects',
    contact: 'Contact',

    // Home
    welcome: 'Welcome to our startup',
    title: 'BitForge',
    description: 'We are a cutting-edge startup specializing in creating innovative websites and mobile applications online. Our team of experts crafts digital solutions that transform ideas into powerful, user-friendly experiences.',
    getStarted: 'Get Started →',
    learnMore: 'Learn More',

    // Team
    teamTitle: 'Meet Our Team',
    teamSubtitle: 'Talented professionals dedicated to excellence',
    team_1_name: 'Alex Thompson',
    team_1_role: 'Full stack developer',
    team_1_desc: 'Specialized in React, PHP, MySQL and modern CSS frameworks',
    team_2_name: 'Sarah Johnson',
    team_2_role: 'Graphic Designer',
    team_2_desc: 'graphic designer who values precision and simplicity in visual communication',
    team_3_name: 'Michael Chen',
    team_3_role: 'UI/UX Designer',
    team_3_desc: 'I am a passionate UX/UI designer with a strong background in IT, dedicated to creating user-centered digital experiences',
    team_4_name: 'Emily Rodriguez',
    team_4_role: 'Frontend Developer',
    team_4_desc: 'I am a MERN stack developer specialized in frontend technologies.',
    team_5_name: 'David Wilson',
    team_5_role: 'Backend Web Developer',
    team_5_desc: 'I am David Wilson, fullstack web developer and an open source contributor, with 2 years of professional experience in web development.',
    team_6_name: 'Jessica Lee',
    team_6_role: 'GRAPHIC DESIGNER',
    team_6_desc: 'I am a graphic designer with extensive experience in creative design',
    team_7_name: 'Robert Brown',
    team_7_role: 'IT Network Specialist',
    team_7_desc: 'I am a Specialized Technician with a diploma in Computer Networking techniques and 6 years experience.',
    team_8_name: 'Sophia Martinez',
    team_8_role: 'Full-stack developer',
    team_8_desc: 'Iam a person love to building a responsive websites,and i use react for a frontend and laravel for  a backend',
    team_9_name: 'Daniel Taylor',
    team_9_role: 'Back-end developer',
    team_9_desc: 'Passionate and adaptable web developer with experience in Laravel, Inertia.js, Vue.js, and Tailwind CSS',

    // Projects
    projectsTitle: 'Our Latest Projects',
    projectsSubtitle: 'Discover the innovative solutions we\'ve created',

    // Contact
    contactTitle: 'Get in Touch',
    contactSubtitle: 'Ready to start your next project? Let\'s talk!',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    contactEmail: 'contact@bitforge.com',
    contactPhone: '+1 (555) 000-0000',
    contactLocation: 'San Francisco, CA',
    name: 'Name',
    message: 'Message',
    enterName: 'Enter your name',
    enterEmail: 'Enter your email',
    tellProject: 'Tell us about your project...',
    sendMessage: 'Send Message',
    whyChoose: 'Why Choose BitForge?',
    expert: 'Expert team of developers and designers',
    cutting: 'Cutting-edge technology solutions',
    support: '24/7 support and maintenance',
    agile: 'Agile development methodology',

    // Footer
    services: 'Services',
    company: 'Company',
    webDev: 'Web Development',
    mobileApps: 'Mobile Apps',
    uiux: 'UI/UX Design',
    graphic: 'Graphic Design',
    consulting: 'Consulting',
    aboutUs: 'About Us',
    ourWork: 'Our Work',
    careers: 'Careers',
    blog: 'Blog',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    cookies: 'Cookie Policy',
    copyright: '© 2025 BitForge. All rights reserved.',
  },
  fr: {
    // Navbar
    home: 'Accueil',
    team: 'Équipe',
    projects: 'Projets',
    contact: 'Contact',

    // Home
    welcome: 'Bienvenue dans notre startup',
    title: 'BitForge',
    description: 'Nous sommes une startup innovante spécialisée dans la création de sites web et applications mobiles innovants. Notre équipe d\'experts crée des solutions numériques qui transforment les idées en expériences puissantes et conviviales.',
    getStarted: 'Commencer →',
    learnMore: 'En savoir plus',

    // Team
    teamTitle: 'Rencontrez notre équipe',
teamSubtitle: 'Des professionnels talentueux dédiés à l’excellence',

team_1_name: 'Alex Thompson',
team_1_role: 'Développeur Full Stack',
team_1_desc: 'Spécialisé en React, PHP, MySQL et en frameworks CSS modernes',

team_2_name: 'Sarah Johnson',
team_2_role: 'Graphiste',
team_2_desc: 'Graphiste valorisant la précision et la simplicité dans la communication visuelle',

team_3_name: 'Michael Chen',
team_3_role: 'Designer UI/UX',
team_3_desc: 'Je suis une designer UX/UI passionnée avec une solide expérience en informatique, dédiée à la création d’expériences numériques centrées sur l’utilisateur',

team_4_name: 'Emily Rodriguez',
team_4_role: 'Développeuse Frontend',
team_4_desc: 'Je suis une développeuse MERN Stack spécialisée dans les technologies frontend.',

team_5_name: 'David Wilson',
team_5_role: 'Développeur Web Backend',
team_5_desc: 'Je suis David Wilson, développeur web fullstack et contributeur open source, avec 2 ans d’expérience professionnelle en développement web.',

team_6_name: 'Jessica Lee',
team_6_role: 'Graphiste',
team_6_desc: 'Je suis un graphiste avec une vaste expérience dans le design créatif.',

team_7_name: 'Robert Brown',
team_7_role: 'Spécialiste Réseaux Informatiques',
team_7_desc: 'Je suis un technicien spécialisé titulaire d’un diplôme en techniques de réseaux informatiques et disposant de 6 ans d’expérience.',

team_8_name: 'Sophia Martinez',
team_8_role: 'Développeur Full Stack',
team_8_desc: 'Je suis une personne passionnée par la création de sites web responsives ; j’utilise React pour le frontend et Laravel pour le backend.',

team_9_name: 'Daniel Taylor',
team_9_role: 'Développeur Back-end',
team_9_desc: 'Développeur web passionné et polyvalent avec une expérience en Laravel, Inertia.js, Vue.js et Tailwind CSS.'


    ,
    // Projects
    projectsTitle: 'Nos Derniers Projets',
    projectsSubtitle: 'Découvrez les solutions innovantes que nous avons créées',

    // Contact
    contactTitle: 'Nous Contacter',
    contactSubtitle: 'Prêt à démarrer votre prochain projet? Parlons-en!',
    email: 'E-mail',
    phone: 'Téléphone',
    location: 'Localisation',
    contactEmail: 'contact@bitforge.com',
    contactPhone: '+1 (555) 000-0000',
    contactLocation: 'San Francisco, CA',
    name: 'Nom',
    message: 'Message',
    enterName: 'Entrez votre nom',
    enterEmail: 'Entrez votre e-mail',
    tellProject: 'Parlez-nous de votre projet...',
    sendMessage: 'Envoyer un Message',
    whyChoose: 'Pourquoi Choisir BitForge?',
    expert: 'Équipe d\'experts en développeurs et concepteurs',
    cutting: 'Solutions technologiques de pointe',
    support: 'Support et maintenance 24/7',
    agile: 'Méthodologie de développement Agile',

    // Footer
    services: 'Services',
    company: 'Entreprise',
    webDev: 'Développement Web',
    mobileApps: 'Applications Mobiles',
    uiux: 'Design UI/UX',
    graphic: 'Design Graphique',
    consulting: 'Conseil',
    aboutUs: 'À Propos',
    ourWork: 'Notre Travail',
    careers: 'Carrières',
    blog: 'Blog',
    privacy: 'Politique de Confidentialité',
    terms: 'Conditions de Service',
    cookies: 'Politique Relative aux Cookies',
    copyright: '© 2025 BitForge. Tous droits réservés.',
  },
  ar: {
    // Navbar
    home: 'الرئيسية',
    team: 'الفريق',
    projects: 'المشاريع',
    contact: 'اتصل بنا',

    // Home
    welcome: 'أهلا بك في شركتنا الناشئة',
    title: 'بايت فورك',
    description: 'نحن شركة ناشئة متطورة متخصصة في إنشاء مواقع ويب وتطبيقات جوال مبتكرة. يقوم فريقنا من الخبراء بإنشاء حلول رقمية تحول الأفكار إلى تجارب قوية وسهلة الاستخدام.',
    getStarted: 'ابدأ الآن →',
    learnMore: 'تعرف على المزيد',

    // Team
    teamTitle: 'تعرّف على فريقنا',
teamSubtitle: 'محترفون موهوبون ملتزمون بالتميّز',

team_1_name: 'Alex Thompson',
team_1_role: 'مطور فُل ستاك',
team_1_desc: 'متخصص في React وPHP وMySQL وإطارات العمل الحديثة لـ CSS',

team_2_name: 'Sarah Johnson',
team_2_role: 'مصمم غرافيك',
team_2_desc: 'مصمم غرافيكي يقدّر الدقة والبساطة في التواصل البصري',

team_3_name: 'Michael Chen',
team_3_role: 'مصممة UI/UX',
team_3_desc: 'أنا مصممة UX/UI شغوفة بخبرة قوية في مجال الإعلاميات، مكرّسة لإنشاء تجارب رقمية تتمحور حول المستخدم',

team_4_name: 'Emily Rodriguez',
team_4_role: 'مطورة واجهات أمامية',
team_4_desc: 'أنا مطورة MERN Stack متخصصة في تقنيات الواجهة الأمامية',

team_5_name: 'David Wilson',
team_5_role: 'مطور ويب خلفي',
team_5_desc: 'أنا David Wilson، مطور ويب فُل ستاك ومساهم في المصادر المفتوحة، ولدي سنتان من الخبرة المهنية في تطوير الويب',

team_6_name: 'Jessica Lee',
team_6_role: 'مصمم غرافيك',
team_6_desc: 'أنا مصمم غرافيكي ذو خبرة واسعة في التصميم الإبداعي',

team_7_name: 'Robert Brown',
team_7_role: 'أخصائي شبكات الحاسوب',
team_7_desc: 'أنا تقني متخصص حاصل على دبلوم في تقنيات شبكات الحاسوب ولدي 6 سنوات من الخبرة',

team_8_name: 'Sophia Martinez',
team_8_role: 'مطور فُل ستاك',
team_8_desc: 'أنا شخص شغوف ببناء مواقع ويب متجاوبة، أستخدم React للواجهة الأمامية وLaravel للواجهة الخلفية',

team_9_name: 'Daniel Taylor',
team_9_role: 'مطور باك-إند',
team_9_desc: 'مطور ويب شغوف ومرن، لديه خبرة في Laravel وInertia.js وVue.js وTailwind CSS'

    ,
    // Projects
    projectsTitle: 'أحدث مشاريعنا',
    projectsSubtitle: 'اكتشف الحلول المبتكرة التي أنشأناها',

    // Contact
    contactTitle: 'تواصل معنا',
    contactSubtitle: 'هل أنت مستعد لبدء مشروعك التالي؟ دعنا نتحدث!',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    location: 'الموقع',
    contactEmail: 'contact@bitforge.com',
    contactPhone: '+1 (555) 000-0000',
    contactLocation: 'San Francisco, CA',
    name: 'الاسم',
    message: 'الرسالة',
    enterName: 'أدخل اسمك',
    enterEmail: 'أدخل بريدك الإلكتروني',
    tellProject: 'أخبرنا عن مشروعك...',
    sendMessage: 'إرسال الرسالة',
    whyChoose: 'لماذا اختيار BitForge؟',
    expert: 'فريق خبراء من المطورين والمصممين',
    cutting: 'حلول تكنولوجية متطورة',
    support: 'دعم وصيانة على مدار الساعة',
    agile: 'منهجية تطوير رشيقة',

    // Footer
    services: 'الخدمات',
    company: 'الشركة',
    webDev: 'تطوير الويب',
    mobileApps: 'تطبيقات الجوال',
    uiux: 'تصميم واجهة المستخدم',
    graphic: 'التصميم الجرافيكي',
    consulting: 'الاستشارات',
    aboutUs: 'من نحن',
    ourWork: 'أعمالنا',
    careers: 'الوظائف',
    blog: 'المدونة',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الخدمة',
    cookies: 'سياسة ملفات تعريف الارتباط',
    copyright: '© 2025 BitForge. جميع الحقوق محفوظة.',
  },
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('bitforge-language')
    return saved || 'en'
  })

  const changeLanguage = (lang) => {
    setLanguage(lang)
    localStorage.setItem('bitforge-language', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
