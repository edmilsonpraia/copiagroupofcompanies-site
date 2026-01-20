import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Building,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle,
  ChevronRight,
  MessageSquare,
  ArrowRight,
  Globe,
  Users,
  Calendar,
  Download,
  FileText,
} from "lucide-react";
import image from "../assets/contacto.jpg";
import { useLanguage } from '../context/LanguageContext';

// Placeholder images - substituir pelas reais

// Mock do FaTiktok para funcionar no ambiente
const FaTiktok = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

// Hook personalizado para animações de scroll
const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold, rootMargin: "50px" }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [elementRef, isVisible];
};

// Componente para seções animadas
const AnimatedSection = ({
  children,
  className = "",
  animation = "fadeUp",
  delay = 0,
}) => {
  const [ref, isVisible] = useScrollAnimation(0.1);

  const getAnimationClass = () => {
    const baseClass = isVisible ? "animate-in" : "animate-out";
    return `${baseClass} ${animation} animation-delay-${delay}`;
  };

  return (
    <div ref={ref} className={`${className} ${getAnimationClass()}`}>
      {children}
    </div>
  );
};

// Componente para cards animados
const AnimatedCard = ({ children, className = "", delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [formTouched, setFormTouched] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  const [scrollY, setScrollY] = useState(0);

  // Para controlar animações de scroll
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Simulação de carregamento de dados iniciais
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBlur = (e) => {
    setFormTouched({
      ...formTouched,
      [e.target.name]: true,
    });
  };

  const handleSubmit = () => {
    setIsLoading(true);

    // Simular envio do formulário
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setFormStatus({
        submitted: true,
        success: true,
        message: t.contact.successMessage,
      });
      setIsLoading(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Building,
      title: t.contact.contactInfo.office.title,
      details: [
        t.contact.contactInfo.office.details,
      ],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Phone,
      title: t.contact.contactInfo.phone.title,
      details: ["+244 942 051 114", "+244 942 051 114"],
      color: "from-green-500 to-teal-600",
    },
    {
      icon: Mail,
      title: t.contact.contactInfo.email.title,
      details: ["info@cgc-angola.com"],
      color: "from-orange-500 to-amber-600",
    },
    {
      icon: Clock,
      title: t.contact.contactInfo.hours.title,
      details: [t.contact.contactInfo.hours.weekdays, t.contact.contactInfo.hours.saturday],
      color: "from-purple-500 to-pink-600",
    },
  ];

  const socialMediaLinks = [
    {
      icon: Facebook,
      link: "https://www.facebook.com/profile.php?id=61575849821508",
      name: "facebook",
      color: "hover:text-blue-600",
      bgHover: "hover:bg-blue-50",
    },
    {
      icon: FaTiktok,
      link: "https://www.tiktok.com/@cgc.ao?_t=ZM-8wLhKmeyDuY&_r=1",
      name: "tiktok",
      color: "hover:text-black-400",
      bgHover: "hover:bg-black-50",
    },
    {
      icon: Instagram,
      link: "https://www.instagram.com/cgc.ao/",
      name: "instagram",
      color: "hover:text-pink-600",
      bgHover: "hover:bg-pink-50",
    },
    {
      icon: Linkedin,
      link: "https://www.linkedin.com/company/copia-group-of-companies-s-a/?viewAsMember=true",
      name: "linkedin",
      color: "hover:text-blue-700",
      bgHover: "hover:bg-blue-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `
                    @keyframes fadeUp {
                        from {
                            opacity: 0;
                            transform: translateY(40px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes fadeLeft {
                        from {
                            opacity: 0;
                            transform: translateX(-40px);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    @keyframes fadeRight {
                        from {
                            opacity: 0;
                            transform: translateX(40px);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    @keyframes scaleIn {
                        from {
                            opacity: 0;
                            transform: scale(0.8);
                        }
                        to {
                            opacity: 1;
                            transform: scale(1);
                        }
                    }

                    @keyframes slideDown {
                        from {
                            opacity: 0;
                            transform: translateY(-40px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .animate-in.fadeUp {
                        animation: fadeUp 0.8s ease-out forwards;
                    }

                    .animate-in.fadeLeft {
                        animation: fadeLeft 0.8s ease-out forwards;
                    }

                    .animate-in.fadeRight {
                        animation: fadeRight 0.8s ease-out forwards;
                    }

                    .animate-in.scaleIn {
                        animation: scaleIn 0.8s ease-out forwards;
                    }

                    .animate-in.slideDown {
                        animation: slideDown 0.8s ease-out forwards;
                    }

                    .animate-out {
                        opacity: 0;
                        transform: translateY(40px);
                    }

                    .animation-delay-0 {
                        animation-delay: 0ms;
                    }

                    .animation-delay-200 {
                        animation-delay: 200ms;
                    }

                    .animation-delay-400 {
                        animation-delay: 400ms;
                    }

                    .animation-delay-600 {
                        animation-delay: 600ms;
                    }

                    .animation-delay-800 {
                        animation-delay: 800ms;
                    }

                    .parallax-bg {
                        transform: translateY(${scrollY * 0.5}px);
                    }

                    .floating {
                        animation: floating 6s ease-in-out infinite;
                    }

                    @keyframes floating {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-20px); }
                    }

                    .hover-lift {
                        transition: all 0.3s ease;
                    }

                    .hover-lift:hover {
                        transform: translateY(-8px);
                        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                    }

                    .animate-pulse-slow {
                        animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                    }

                    @keyframes pulse {
                        0%, 100% {
                            opacity: 1;
                        }
                        50% {
                            opacity: .5;
                        }
                    }
                `,
        }}
      />

      {/* Hero Section - Com parallax */}
      <div className="relative h-[700px] w-full overflow-hidden">
        <div className="absolute inset-0 parallax-bg">
          <img
            src={image}
            alt="Contacto CGC"
            className="w-full h-[120%] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
        </div>

        <div className="relative h-full flex items-center z-10">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-3xl">
              <AnimatedSection animation="slideDown" delay={0}>
                <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                  {t.contact.heroSubtitle}
                </div>
              </AnimatedSection>

              <AnimatedSection animation="fadeLeft" delay={200}>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  {t.contact.heroTitle}
                </h1>
              </AnimatedSection>

              <AnimatedSection animation="fadeUp" delay={400}>
                <p className="text-lg text-gray-200 max-w-2xl mb-6">
                  {t.contact.heroSubtitle}
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fadeUp" delay={600}>
                <div className="flex items-center gap-4">
                  <a
                    href="#contact-form"
                    className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-all duration-300 flex items-center gap-2 group hover-lift"
                  >
                    <span>{t.contact.sendButton}</span>
                    <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Elementos flutuantes */}
        <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full floating hidden md:block"></div>
        <div
          className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full floating hidden md:block"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Contact Info Cards */}
      <section className="-mt-16 mb-12 relative z-10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <AnimatedCard
                key={index}
                delay={index * 100}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:-translate-y-1 hover-lift"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <info.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 group-hover:text-[#dc9859] transition-colors">
                      {info.title}
                    </h3>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 relative overflow-hidden" id="contact-form">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                Estamos à sua disposição
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Como Podemos Ajudar?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Preencha o formulário abaixo e nossa equipa entrará em contacto
              com você o mais breve possível
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Left Sidebar */}
            <AnimatedSection animation="fadeLeft" className="md:col-span-1">
              <div className="sticky top-8">
                <div className="bg-white p-8 rounded-xl shadow-lg mb-8 border border-gray-100 hover-lift">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#dc9859]" />
                    Material Institucional
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Baixe nossa brochura institucional e conheça mais sobre
                    nossos serviços e capacidades.
                  </p>
                  <button
                    onClick={() => {
                      // Aqui você pode adicionar o link real do PDF
                      const link = document.createElement("a");
                      link.href = "/BROCHURA_A5_DIAGRAMADA_CGC_RETIFICADA.pdf"; // Substitua pelo caminho real
                      link.download = "COPIA-Group-Brochura.pdf";
                      link.click();
                    }}
                    className="w-full px-4 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-all duration-300 flex items-center justify-center gap-2 group hover-lift mb-6"
                  >
                    <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>Baixar Brochura</span>
                  </button>

                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#dc9859]" />
                    Redes Sociais
                  </h3>
                  <div className="flex gap-4 mb-8">
                    {socialMediaLinks.map((social) => (
                      <a
                        key={social.name}
                        href={`${social.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-md hover-lift ${social.bgHover}`}
                      >
                        <social.icon className={`w-5 h-5 ${social.color}`} />
                      </a>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#dc9859]" />
                    Agende uma Visita
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Prefere conversar pessoalmente? Agende uma visita ao nosso
                    escritório.
                  </p>
                  <button className="w-full px-4 py-3 border border-[#dc9859] text-[#dc9859] rounded-lg hover:bg-[#dc9859] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group hover-lift">
                    <span>Agendar Visita</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#dc9859]" />
                      Carreiras
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Interessado em fazer parte da nossa equipa? Confira nossas
                      vagas disponíveis.
                    </p>
                    <a
                      href="/careers"
                      className="text-[#dc9859] font-medium hover:underline flex items-center gap-1 transition-all duration-300"
                    >
                      Ver oportunidades
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection animation="fadeRight" className="md:col-span-2">
              <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-100 hover-lift">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Mail className="w-6 h-6 text-[#dc9859]" />
                  {t.contact.formTitle}
                </h2>

                {formStatus.submitted && formStatus.success ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-green-800 mb-2">
                      Mensagem Enviada!
                    </h3>
                    <p className="text-green-700 mb-6">{formStatus.message}</p>
                    <button
                      onClick={() => {
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                        setFormStatus({
                          submitted: false,
                          success: false,
                          message: "",
                        });
                      }}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors hover-lift"
                    >
                      Enviar Nova Mensagem
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.contact.nameLabel} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                          placeholder={t.contact.namePlaceholder}
                        />
                        {formTouched.name && !formData.name && (
                          <p className="text-red-500 text-xs mt-1">
                            {t.contact.errorRequired}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t.contact.emailLabel} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                          placeholder={t.contact.emailPlaceholder}
                        />
                        {formTouched.email && !formData.email && (
                          <p className="text-red-500 text-xs mt-1">
                            {t.contact.errorRequired}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                        placeholder={t.contact.phonePlaceholder}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.contact.subjectLabel} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                        placeholder={t.contact.subjectPlaceholder}
                      />
                      {formTouched.subject && !formData.subject && (
                        <p className="text-red-500 text-xs mt-1">
                          {t.contact.errorRequired}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t.contact.messageLabel} <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none"
                        placeholder={t.contact.messagePlaceholder}
                      />
                      {formTouched.message && !formData.message && (
                        <p className="text-red-500 text-xs mt-1">
                          {t.contact.errorRequired}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="w-full px-6 py-4 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed hover-lift"
                    >
                      {isLoading ? (
                        <>
                          <span className="animate-pulse">{t.contact.sending}</span>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        </>
                      ) : (
                        <>
                          {t.contact.sendButton}
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-20 bg-white"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}
        ></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                {t.contact.findUs}
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.contact.findUs}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t.contact.address}
            </p>
          </AnimatedSection>

          <AnimatedCard className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 relative hover-lift">
            <div className="absolute top-4 left-4 z-10 bg-white px-4 py-2 rounded-lg shadow-md border border-gray-200 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#dc9859]" />
              <span className="font-medium">COPIA Group of Companies</span>
            </div>
            <div className="aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.5882326724994!2d13.189762675774965!3d-8.932773392554864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f54125f14651%3A0x37a640a7a9de0018!2sCopia%20Group%20of%20Companies%20S.A.!5e0!3m2!1spt-PT!2sao!4v1711052173358!5m2!1spt-PT!2sao"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                title="Copia Group of Companies Location Map"
              />
            </div>
          </AnimatedCard>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#673d1d] z-0">
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          <img
            src={image}
            alt="Background"
            className="w-full h-full object-cover mix-blend-overlay opacity-30 parallax-bg"
          />
        </div>

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <AnimatedSection className="max-w-3xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 floating">
              <Building className="w-8 h-8 text-[#dc9859]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Vamos Construir Algo Juntos?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Entre em contacto para discutir como podemos ajudar no seu
              Projecto e transformar suas ideias em realidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group hover-lift">
                <span className="flex items-center justify-center gap-2">
                  Agendar uma Reunião
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover-lift">
                <span className="flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  Enviar Email
                </span>
              </button>
            </div>
          </AnimatedSection>
        </div>

        {/* Elementos flutuantes */}
        <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full floating hidden md:block"></div>
        <div
          className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full floating hidden md:block"
          style={{ animationDelay: "3s" }}
        ></div>
      </section>
    </div>
  );
};

export default Contact;
