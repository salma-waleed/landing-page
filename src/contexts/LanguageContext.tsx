import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    "nav.features": "Features",
    "nav.about": "About",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact",
    "nav.getStarted": "Get Started",

    // Hero
    "hero.title1": "Build the Future",
    "hero.title2": "with Innovation",
    "hero.subtitle": "Empowering businesses with cutting-edge solutions that drive growth, enhance productivity, and transform digital experiences.",
    "hero.cta": "Start Your Journey",
    "hero.ctaSecondary": "Learn More",

    // Features
    "features.badge": "Our Features",
    "features.title": "Everything You Need to Succeed",
    "features.subtitle": "Powerful tools and features designed to accelerate your business growth and streamline operations.",
    "features.1.title": "Lightning Fast",
    "features.1.desc": "Optimized performance that delivers results in milliseconds, ensuring seamless user experiences.",
    "features.2.title": "Secure & Reliable",
    "features.2.desc": "Enterprise-grade security with 99.9% uptime guarantee to protect your valuable data.",
    "features.3.title": "Smart Analytics",
    "features.3.desc": "AI-powered insights and real-time dashboards to make data-driven decisions effortlessly.",
    "features.4.title": "Global Scale",
    "features.4.desc": "Infrastructure that scales with your ambition, serving millions of users worldwide.",
    "features.5.title": "Easy Integration",
    "features.5.desc": "Seamlessly connect with your existing tools and workflows in just a few clicks.",
    "features.6.title": "24/7 Support",
    "features.6.desc": "Dedicated expert support team available around the clock to help you succeed.",

    // About / Stats
    "about.badge": "Why Choose Us",
    "about.title": "Trusted by Thousands Worldwide",
    "about.subtitle": "We combine innovation with reliability to deliver exceptional results for our clients across the globe.",
    "about.stat1": "Happy Clients",
    "about.stat2": "Projects Delivered",
    "about.stat3": "Countries Served",
    "about.stat4": "Uptime",
    "about.p1": "Our platform is built on years of research and development, combining the latest technologies with proven methodologies to deliver solutions that truly make a difference.",
    "about.p2": "From startups to Fortune 500 companies, our solutions have been the catalyst for digital transformation across industries.",

    // Testimonials
    "testimonials.badge": "Testimonials",
    "testimonials.title": "What Our Clients Say",
    "testimonials.subtitle": "Don't just take our word for it — hear from some of our satisfied customers.",
    "testimonials.1.text": "This platform completely transformed our workflow. The results exceeded our expectations in every way possible.",
    "testimonials.1.name": "Sarah Johnson",
    "testimonials.1.role": "CEO, TechVentures",
    "testimonials.2.text": "The best investment we've made for our business. The ROI was visible within the first month of implementation.",
    "testimonials.2.name": "Ahmed Hassan",
    "testimonials.2.role": "CTO, InnovateCo",
    "testimonials.3.text": "Incredible support team and an even more incredible product. It's rare to find both in one package.",
    "testimonials.3.name": "Maria Garcia",
    "testimonials.3.role": "Director, GlobalTech",

    // CTA
    "cta.title": "Ready to Transform Your Business?",
    "cta.subtitle": "Join thousands of companies already using our platform to drive innovation and growth.",
    "cta.button": "Get Started Free",
    "cta.note": "No credit card required • Free 14-day trial",

    // Contact
    "contact.badge": "Contact Us",
    "contact.title": "Get in Touch",
    "contact.subtitle": "Have a question or want to work together? We'd love to hear from you.",
    "contact.name": "Full Name",
    "contact.namePlaceholder": "John Doe",
    "contact.email": "Email Address",
    "contact.emailPlaceholder": "john@example.com",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Tell us about your project...",
    "contact.send": "Send Message",
    "contact.success": "Message Sent!",
    "contact.successDesc": "Thank you for reaching out. We'll get back to you within 24 hours.",
    "contact.error.required": "This field is required.",
    "contact.error.invalidEmail": "Please enter a valid email address.",

    // Footer
    "footer.desc": "Empowering businesses with innovative solutions for a digital-first world.",
    "footer.product": "Product",
    "footer.company": "Company",
    "footer.legal": "Legal",
    "footer.rights": "All rights reserved.",
  },
  ar: {
    "nav.features": "المميزات",
    "nav.about": "من نحن",
    "nav.testimonials": "آراء العملاء",
    "nav.contact": "اتصل بنا",
    "nav.getStarted": "ابدأ الآن",

    "hero.title1": "ابنِ المستقبل",
    "hero.title2": "مع الابتكار",
    "hero.subtitle": "نُمكّن الشركات بحلول متطورة تدفع النمو وتعزز الإنتاجية وتحوّل التجارب الرقمية.",
    "hero.cta": "ابدأ رحلتك",
    "hero.ctaSecondary": "اعرف المزيد",

    "features.badge": "مميزاتنا",
    "features.title": "كل ما تحتاجه للنجاح",
    "features.subtitle": "أدوات وميزات قوية مصممة لتسريع نمو أعمالك وتبسيط العمليات.",
    "features.1.title": "سرعة فائقة",
    "features.1.desc": "أداء محسّن يقدم النتائج في أجزاء من الثانية، مما يضمن تجارب سلسة للمستخدمين.",
    "features.2.title": "آمن وموثوق",
    "features.2.desc": "أمان على مستوى المؤسسات مع ضمان وقت تشغيل 99.9% لحماية بياناتك القيمة.",
    "features.3.title": "تحليلات ذكية",
    "features.3.desc": "رؤى مدعومة بالذكاء الاصطناعي ولوحات معلومات في الوقت الفعلي لاتخاذ قرارات مبنية على البيانات.",
    "features.4.title": "نطاق عالمي",
    "features.4.desc": "بنية تحتية تتوسع مع طموحاتك، تخدم ملايين المستخدمين حول العالم.",
    "features.5.title": "تكامل سهل",
    "features.5.desc": "تواصل بسلاسة مع أدواتك وسير عملك الحالي ببضع نقرات فقط.",
    "features.6.title": "دعم على مدار الساعة",
    "features.6.desc": "فريق دعم متخصص متاح على مدار الساعة لمساعدتك على النجاح.",

    "about.badge": "لماذا تختارنا",
    "about.title": "موثوق به من الآلاف حول العالم",
    "about.subtitle": "نجمع بين الابتكار والموثوقية لتقديم نتائج استثنائية لعملائنا في جميع أنحاء العالم.",
    "about.stat1": "عميل سعيد",
    "about.stat2": "مشروع منجز",
    "about.stat3": "دولة نخدمها",
    "about.stat4": "وقت التشغيل",
    "about.p1": "تم بناء منصتنا على سنوات من البحث والتطوير، حيث نجمع بين أحدث التقنيات والمنهجيات المثبتة لتقديم حلول تحدث فرقاً حقيقياً.",
    "about.p2": "من الشركات الناشئة إلى شركات فورتشن 500، كانت حلولنا حافزاً للتحول الرقمي عبر الصناعات.",

    "testimonials.badge": "آراء العملاء",
    "testimonials.title": "ماذا يقول عملاؤنا",
    "testimonials.subtitle": "لا تأخذ كلامنا فقط — اسمع من بعض عملائنا الراضين.",
    "testimonials.1.text": "حوّلت هذه المنصة سير عملنا بالكامل. النتائج تجاوزت توقعاتنا بكل الطرق الممكنة.",
    "testimonials.1.name": "سارة جونسون",
    "testimonials.1.role": "الرئيس التنفيذي، تك فنتشرز",
    "testimonials.2.text": "أفضل استثمار قمنا به لأعمالنا. كان العائد واضحاً خلال الشهر الأول من التنفيذ.",
    "testimonials.2.name": "أحمد حسن",
    "testimonials.2.role": "المدير التقني، إنوفيت كو",
    "testimonials.3.text": "فريق دعم رائع ومنتج أكثر روعة. من النادر أن تجد الاثنين في حزمة واحدة.",
    "testimonials.3.name": "ماريا غارسيا",
    "testimonials.3.role": "مديرة، غلوبال تك",

    "cta.title": "هل أنت مستعد لتحويل عملك؟",
    "cta.subtitle": "انضم إلى آلاف الشركات التي تستخدم منصتنا بالفعل لدفع الابتكار والنمو.",
    "cta.button": "ابدأ مجاناً",
    "cta.note": "لا حاجة لبطاقة ائتمان • تجربة مجانية لمدة 14 يوماً",

    "contact.badge": "اتصل بنا",
    "contact.title": "تواصل معنا",
    "contact.subtitle": "هل لديك سؤال أو ترغب في العمل معنا؟ يسعدنا سماعك.",
    "contact.name": "الاسم الكامل",
    "contact.namePlaceholder": "أحمد محمد",
    "contact.email": "البريد الإلكتروني",
    "contact.emailPlaceholder": "ahmed@example.com",
    "contact.message": "الرسالة",
    "contact.messagePlaceholder": "أخبرنا عن مشروعك...",
    "contact.send": "إرسال الرسالة",
    "contact.success": "تم الإرسال!",
    "contact.successDesc": "شكراً لتواصلك معنا. سنرد عليك خلال 24 ساعة.",
    "contact.error.required": "هذا الحقل مطلوب.",
    "contact.error.invalidEmail": "يرجى إدخال بريد إلكتروني صالح.",

    "footer.desc": "نُمكّن الشركات بحلول مبتكرة لعالم رقمي أولاً.",
    "footer.product": "المنتج",
    "footer.company": "الشركة",
    "footer.legal": "قانوني",
    "footer.rights": "جميع الحقوق محفوظة.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>("en");
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
  }, [lang, dir]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"));

  const t = (key: string) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
