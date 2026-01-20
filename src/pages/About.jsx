import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Calendar,
  Users,
  CheckCircle,
  Star,
  Award,
  Shield,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Compass,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { team, pcaData } from "../data/team";
// Simulated assets - replace with your actual imports
import about from "../assets/sobreNos.jpg";
import about2 from "../assets/CGC/DJI_0280.jpg";
import CEO from "../assets/pcaFoto.jpg";

// Hook para animações de scroll
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return [elementRef, isVisible];
};

// Componente de animação personalizada
const AnimatedSection = ({
  children,
  className = "",
  delay = 0,
  animation = "fadeInUp",
}) => {
  const [ref, isVisible] = useScrollAnimation();

  const animationStyles = {
    fadeInUp: {
      transform: isVisible ? "translateY(0)" : "translateY(50px)",
      opacity: isVisible ? 1 : 0,
    },
    fadeInLeft: {
      transform: isVisible ? "translateX(0)" : "translateX(-50px)",
      opacity: isVisible ? 1 : 0,
    },
    fadeInRight: {
      transform: isVisible ? "translateX(0)" : "translateX(50px)",
      opacity: isVisible ? 1 : 0,
    },
    scaleIn: {
      transform: isVisible ? "scale(1)" : "scale(0.8)",
      opacity: isVisible ? 1 : 0,
    },
    slideInUp: {
      transform: isVisible ? "translateY(0)" : "translateY(100px)",
      opacity: isVisible ? 1 : 0,
    },
    rotateIn: {
      transform: isVisible
        ? "rotate(0deg) scale(1)"
        : "rotate(10deg) scale(0.9)",
      opacity: isVisible ? 1 : 0,
    },
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...animationStyles[animation],
        transition: `all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const About = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showPcaBiography, setShowPcaBiography] = useState(false);
  const navigate = useNavigate();

  // Simulação de carregamento para elementos da página
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  // Valores baseados no PDF
  const values = [
    {
      title: "Resiliência",
      description:
        "Capacidade de superar desafios e adaptar-se às mudanças do mercado com determinação.",
      icon: Shield,
    },
    {
      title: "Aposta em Jovens Talentos",
      description:
        "Investimento no desenvolvimento e valorização da nova geração de profissionais.",
      icon: Users,
    },
    {
      title: "Gratidão",
      description:
        "Reconhecimento e valorização de todos os que contribuem para o nosso sucesso.",
      icon: Heart,
    },
    {
      title: "Inovação",
      description:
        "Busca constante por soluções criativas e tecnologias avançadas para nossos clientes.",
      icon: Lightbulb,
    },
    {
      title: "Excelência",
      description:
        "Compromisso com os mais altos padrões de qualidade e desempenho em tudo que fazemos.",
      icon: Award,
    },
    {
      title: "Transparência",
      description:
        "Conduta ética e comunicação clara em todas as nossas operações e relacionamentos.",
      icon: Eye,
    },
    {
      title: "Flexibilidade",
      description:
        "Capacidade de adaptação às necessidades específicas de cada projectos e cliente.",
      icon: Target,
    },
    {
      title: "Sustentabilidade",
      description:
        "Desenvolvimento responsável com foco no futuro das próximas gerações.",
      icon: Compass,
    },
    {
      title: "Persistência",
      description:
        "Determinação para superar obstáculos e alcançar objetivos de longo prazo.",
      icon: CheckCircle,
    },
    {
      title: "Otimismo",
      description:
        "Visão positiva do futuro e confiança na capacidade de transformar desafios em oportunidades.",
      icon: Star,
    },
  ];

  const timelineEvents = [
    {
      year: 2015,
      title: "Fundação da COPIA Group",
      description:
        "Criação da empresa com sede no Estaleiro Imbondeiro, Talatona, estabelecendo as bases para o crescimento futuro",
    },
    {
      year: 2018,
      title: "Consolidação no Mercado",
      description:
        "Estabelecimento como referência nacional em fiscalização de obras civis e tecnologias de construção",
    },
    {
      year: 2023,
      title: "Consórcio AIBC",
      description:
        "Liderança no consórcio de fiscalização do Aproveitamento Hidroelétrico de Caculo Cabaça",
    },
    {
      year: 2025,
      title: "Expansão de Serviços",
      description:
        "Ampliação para magnetometria, gravimetria e controle de qualidade sísmica onshore",
    },
  ];

  const businessAreas = [
    {
      title: "Fiscalização de Obras Civis",
      description:
        "Supervisão, monitoramento e gestão de obras, incluindo projectos estratégicos como a barragem Caculo Cabaça, garantindo qualidade e conformidade com normas técnicas.",
      icon: CheckCircle,
    },
    {
      title: "Topografia e Geociências",
      description:
        "Serviços especializados em levantamentos topográficos, magnetometria e gravimetria, apoiando projectos de engenharia energética e geológica.",
      icon: Target,
    },
    {
      title: "Controle de Qualidade Sísmica",
      description:
        "Supervisão de procedimentos técnicos, operacionais e de segurança em campanhas sísmicas onshore, com foco na aquisição de dados de alta qualidade.",
      icon: Award,
    },
  ];

  // Mensagem do PCA
  const pcaMessage = {
    intro:
      "Caros colaboradores, parceiros e todos que caminham connosco; Na CGC, não temos apenas uma Missão, temos uma Visão e um conjunto de Valores que nos definem e que se reflectem no que entregamos aos nossos clientes e à sociedade.",
    fullMessage: `A nossa missão não é um propósito estático. É o compromisso de desenvolver soluções e tecnologias de construção com rigor técnico, profissionalismo e que respondam às necessidades dos nossos clientes, contribuindo para o progresso do nosso País.

A nossa visão é uma janela ao futuro: ela resume-se à vontade de ir além do presente. O nosso futuro começa agora, e é com como trabalhamos hoje que impactamos positivamente o amanhã.

Somos uma empresa construída com resiliência, respeito, excelência e inovação. Acreditamos nos jovens talentos, valorizamos o espírito de equipa e cultivamos o profissionalismo como pilares fundamentais da nossa actuação. A confiança dos nossos clientes e parceiros é fruto do empenho colectivo e da busca contínua pela melhoria da qualidade dos nossos serviços.

Na CGC, somos especialistas em fiscalização de obras civis de grande impacto, aproveitando a nossa experiência em projectos de engenharia internacionais. Oferecemos serviços de controlo de qualidade para todas as fases de campanhas sísmicas, garantindo rigor técnico, operacional e de segurança, e impulsionamos as geociências em Angola com as nossas soluções avançadas de magnetometria e gravimetria. Estamos prontos para ser um parceiro activo na cadeia de valor do sector petrolífero nacional, especialmente nas actividades de aquisição sísmica onshore.

A entrega responsável e eficiente é reflexo de uma cultura organizacional sólida, guiada por princípios que vão além de palavras, são vividos e aplicados diariamente.

Este compromisso é um convite a todos: que continuemos a transformar palavras em acções, desafios em oportunidades e compromisso em resultados concretos.

Obrigado por fazer parte desta jornada connosco. O futuro constrói-se todos os dias, e ele está nas nossas mãos.

CGC – Construindo sonhos, fiscalizando o futuro!`,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[700px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={about}
            alt="COPIA Group Companies"
            className="w-full h-full object-cover zoom-continuous"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
        </div>

        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-3xl">
              <AnimatedSection animation="fadeInUp" delay={0.2}>
                <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                  Conheça Nossa Empresa
                </div>
              </AnimatedSection>
              <AnimatedSection animation="fadeInUp" delay={0.4}>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  Sobre a <span className="text-[#dc9859]">COPIA Group</span>
                </h1>
              </AnimatedSection>
              <AnimatedSection animation="fadeInUp" delay={0.6}>
                <p className="text-lg text-gray-200 max-w-2xl mb-6">
                  Grupo empresarial de direito angolano, consolidado como
                  referência nacional em fiscalização de obras civis e
                  tecnologias de construção.
                </p>
              </AnimatedSection>
              <AnimatedSection animation="fadeInUp" delay={0.8}>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => {
                      const historySection =
                        document.getElementById("history-section");
                      historySection.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2 group"
                  >
                    <span>Conheça Nossa História</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Decoração - Formas geométricas */}
        <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full animate-pulse hidden md:block"></div>
        <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full hidden md:block"></div>
      </div>

      {/* Company Overview Section */}
      <section
        className="py-20 bg-white relative overflow-hidden"
        id="history-section"
      >
        {/* Background decorations */}
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection
              animation="fadeInLeft"
              className="relative order-2 md:order-1"
            >
              <img
                src={about2}
                alt="COPIA Group Facilities"
                className="rounded-xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
              />
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-[#dc9859]/20 rounded-xl -z-10"></div>
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#dc9859]/10 rounded-xl -z-10"></div>
            </AnimatedSection>
            <AnimatedSection
              animation="fadeInRight"
              className="order-1 md:order-2"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                <h2 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">
                  Apresentação Institucional
                </h2>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                COPIA Group of Companies, S.A.
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                A COPIA Group of Companies, S.A. (CGC) é um grupo empresarial de
                direito angolano, fundado em 2015, com sede em Talatona, no
                Estaleiro Imbondeiro. Consolidada como uma referência nacional,
                a empresa atua com excelência no setor da Fiscalização de Obras
                Civis e Tecnologias de Construção, Gestão de Projectos, voltadas
                para o desenvolvimento de infraestruturas sustentáveis em
                Angola.
              </p>

              <p className="text-lg text-gray-700 mb-6">
                Desde a sua fundação, a CGC tem-se distinguido por uma proposta
                de valor abrangente, dirigida aos diversos setores da sociedade
                angolana, com foco na inovação, na eficiência e na geração de
                resultados concretos.
              </p>

              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 mb-6 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 flex items-center gap-2">
                  <Target className="w-6 h-6 text-[#dc9859]" />
                  Compromisso com a Excelência
                </h3>
                <p className="text-gray-700">
                  A empresa é liderada por uma equipa jovem, dinâmica e
                  altamente qualificada, comprometida com uma visão de longo
                  prazo e com a construção de uma Angola mais moderna,
                  resiliente e competitiva.
                </p>
              </div>

              <ul className="space-y-4">
                <li className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-full bg-[#dc9859]/10 flex items-center justify-center group-hover:bg-[#dc9859]/20 transition-colors">
                    <CheckCircle className="w-5 h-5 text-[#dc9859]" />
                  </div>
                  <span className="text-gray-700">
                    Fundada em 2015 - Sede no Estaleiro Imbondeiro
                  </span>
                </li>
                <li className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-full bg-[#dc9859]/10 flex items-center justify-center group-hover:bg-[#dc9859]/20 transition-colors">
                    <CheckCircle className="w-5 h-5 text-[#dc9859]" />
                  </div>
                  <span className="text-gray-700">
                    Referência nacional em fiscalização de obras
                  </span>
                </li>
                <li className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-full bg-[#dc9859]/10 flex items-center justify-center group-hover:bg-[#dc9859]/20 transition-colors">
                    <CheckCircle className="w-5 h-5 text-[#dc9859]" />
                  </div>
                  <span className="text-gray-700">
                    Foco em infraestruturas sustentáveis
                  </span>
                </li>
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background decorations */}
        <div
          className="absolute top-0 left-0 w-full h-20 bg-white"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}
        ></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection animation="fadeInUp" className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                Nosso Propósito
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Missão & Visão
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Nosso compromisso com a excelência e o desenvolvimento sustentável
              de Angola
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection
              animation="fadeInLeft"
              className="bg-gradient-to-br from-[#dc9859] to-[#b37a47] p-8 rounded-2xl text-white relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-4">Nossa Missão</h3>
                <p className="text-white/90 leading-relaxed">
                  Construir um legado de excelência na fiscalização de obras,
                  tecnologias de construção e consultoria, impulsionando a
                  inovação, a eficiência, a promoção do crescimento sustentável
                  e da responsabilidade socioambiental, gerando valor contínuo
                  para as nossas partes interessadas.
                </p>
              </div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
            </AnimatedSection>

            <AnimatedSection
              animation="fadeInRight"
              className="bg-white p-8 rounded-2xl border-2 border-[#dc9859]/20 relative overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#dc9859]/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-[#dc9859]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Nossa Missão</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ser a principal referência em fiscalização de obras a nível
                  regional, promovendo soluções inovadoras e sustentáveis que
                  impulsionem o crescimento responsável e o desenvolvimento da
                  infraestrutura no continente.
                </p>
              </div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#dc9859]/5 rounded-full"></div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection animation="fadeInUp" className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                O Que Nos Define
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Nossos Valores
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Princípios que fundamentam nossa atuação e compromisso com Angola
            </p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedSection
                key={index}
                animation="fadeInUp"
                delay={index * 0.1}
                className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group hover:bg-white border border-gray-100"
              >
                <div className="w-16 h-16 rounded-full bg-[#dc9859]/10 flex items-center justify-center text-[#dc9859] mb-6 group-hover:bg-[#dc9859]/20 transition-colors group-hover:scale-110">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-4 group-hover:text-[#dc9859] transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#dc9859]/5 -z-10"></div>
      </section>

      {/* Areas of Expertise */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background decorations */}
        <div
          className="absolute top-0 left-0 w-full h-20 bg-white"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)" }}
        ></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection
            animation="fadeInUp"
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                Áreas de Atuação
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Especialidades e Serviços
            </h2>
            <p className="text-lg text-gray-700">
              Soluções especializadas que impulsionam o desenvolvimento de
              infraestruturas sustentáveis
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {businessAreas.map((area, index) => (
              <AnimatedSection
                key={index}
                animation="scaleIn"
                delay={index * 0.2}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#dc9859] to-[#b37a47] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-md">
                  <area.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-[#dc9859] transition-colors">
                  {area.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {area.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* PCA Message Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection animation="fadeInUp" className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                Liderança
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Mensagem do Presidente do Conselho de Administração
            </h2>
          </AnimatedSection>

          {/* PCA com mensagem expansível */}
          <AnimatedSection
            animation="scaleIn"
            className="mb-20 max-w-5xl mx-auto"
          >
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
              <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="text-center">
                  <div className="relative w-48 h-64 mx-auto mb-6 rounded-2xl overflow-hidden ring-4 ring-offset-4 ring-[#dc9859] ring-offset-white shadow-xl">
                    <img
                      src={CEO}
                      alt="Adilson Mangueira Nelumba - PCA"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold text-xl mb-2 text-gray-900">
                    Adilson Mangueira Nelumba
                  </h4>
                  <p className="text-[#dc9859] font-medium text-base mb-4">
                    Presidente do Conselho de Administração
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm">
                      <Award className="w-4 h-4 text-[#dc9859]" />
                      <span>Visão Estratégica</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm">
                      <Users className="w-4 h-4 text-[#dc9859]" />
                      <span>Liderança</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowPcaBiography(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#dc9859]/10 hover:bg-[#dc9859]/20 text-[#dc9859] rounded-lg transition-colors group/btn"
                  >
                    <span className="text-sm font-medium">Ver Biografia</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="md:col-span-2">
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6 text-base italic">
                      &ldquo;{pcaMessage.intro}&rdquo;
                    </p>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isExpanded
                          ? "max-h-none opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="space-y-4 text-gray-700 leading-relaxed">
                        {pcaMessage.fullMessage
                          .split("\n\n")
                          .map((paragraph, index) => (
                            <p key={index} className="text-sm">
                              {paragraph}
                            </p>
                          ))}
                      </div>
                      <div className="mt-6 text-right">
                        <p className="text-base font-semibold text-[#dc9859] mb-2">
                          Com gratidão,
                        </p>
                        <p className="text-base font-bold text-gray-900">
                          Adilson Mangueira Nelumba
                        </p>
                        <p className="text-sm text-gray-600">
                          Presidente do Conselho de Administração
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-center mt-6">
                      <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="group inline-flex items-center gap-2 px-6 py-3 bg-[#dc9859] hover:bg-[#b37a47] text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                      >
                        <span>
                          {isExpanded ? "Ler menos" : "Continuar leitura"}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        ) : (
                          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection animation="fadeInUp" className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                Nossa Equipa
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Administração
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Profissionais qualificados dedicados ao crescimento e
              desenvolvimento de Angola.
            </p>
          </AnimatedSection>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
            {team.map((member, index) => (
              <AnimatedSection
                key={index}
                animation="scaleIn"
                delay={index * 0.1}
                className="text-center group hover:-translate-y-2 transition-all duration-300"
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="relative w-48 h-72 mx-auto mb-4 rounded-2xl overflow-hidden ring-2 ring-offset-4 ring-[#dc9859] ring-offset-white shadow-lg group-hover:shadow-xl transition-all">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-fill group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                      <div className="p-4 w-full">
                        <p className="text-white/80 text-sm">{member.role}</p>
                      </div>
                    </div>
                  </div>
                  <h4 className="font-bold text-xl mb-2 group-hover:text-[#dc9859] transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">{member.role}</p>

                  <button
                    onClick={() => setSelectedMember(member)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#dc9859]/10 hover:bg-[#dc9859]/20 text-[#dc9859] rounded-lg transition-colors group/btn"
                  >
                    <span className="text-sm font-medium">Ver Biografia</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {selectedMember && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors z-10"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-6 mb-8">
                  {/* Image on the left */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-48 mx-auto md:mx-0 rounded-xl overflow-hidden ring-4 ring-[#dc9859] ring-offset-4 ring-offset-white shadow-lg">
                      <img
                        src={selectedMember.image}
                        alt={selectedMember.name}
                        className="w-full h-full object-fill"
                      />
                    </div>
                  </div>

                  {/* Name and role on the right */}
                  <div className="flex-1 text-center md:text-left flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {selectedMember.name}
                    </h3>
                    <p className="text-[#dc9859] font-medium text-lg">
                      {selectedMember.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="prose prose-gray max-w-none">
                    {Object.entries(selectedMember.biography).map(
                      ([, paragraph], index) => (
                        <p
                          key={index}
                          className="text-gray-700 leading-relaxed text-base text-justify"
                        >
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PCA Biography Modal */}
        {showPcaBiography && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
              <button
                onClick={() => setShowPcaBiography(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors z-10"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-6 mb-8">
                  {/* Image on the left */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-48 mx-auto md:mx-0 rounded-xl overflow-hidden ring-4 ring-[#dc9859] ring-offset-4 ring-offset-white shadow-lg">
                      <img
                        src={pcaData.image}
                        alt={pcaData.name}
                        className="w-full h-full object-fill"
                      />
                    </div>
                  </div>

                  {/* Name and role on the right */}
                  <div className="flex-1 text-center md:text-left flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {pcaData.name}
                    </h3>
                    <p className="text-[#dc9859] font-medium text-lg">
                      {pcaData.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="prose prose-gray max-w-none">
                    {Object.entries(pcaData.biography).map(
                      ([, paragraph], index) => (
                        <p
                          key={index}
                          className="text-gray-700 leading-relaxed text-base text-justify"
                        >
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Decorative elements */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#dc9859]/5 -z-10"></div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <AnimatedSection animation="fadeInUp" className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
              <span className="text-sm font-medium text-[#dc9859]">
                Nossa Evolução
              </span>
              <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
            </div>
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
              Evolução e Expansão Corporativa
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Nascida com o propósito de assegurar padrões elevados de
              qualidade, transparência e rigor técnico, consolidando a reputação
              junto de entidades públicas e privadas
            </p>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#dc9859]/30 via-[#dc9859] to-[#dc9859]/30 rounded-full" />

            <div className="space-y-16">
              {timelineEvents.map((event, index) => (
                <AnimatedSection
                  key={index}
                  animation={index % 2 === 0 ? "fadeInLeft" : "fadeInRight"}
                  delay={index * 0.2}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-1/2" />
                  <div className="w-16 h-16 bg-gradient-to-br from-[#dc9859] to-[#b37a47] rounded-full flex items-center justify-center relative z-10 mx-auto shadow-lg hover:scale-110 transition-transform duration-300">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <div
                    className={`w-1/2 p-8 bg-gray-50 rounded-xl shadow-xl hover:shadow-2xl transition-all ${
                      index % 2 === 0 ? "text-right mr-8" : "ml-8"
                    } hover:-translate-y-1 duration-300 border border-gray-100`}
                  >
                    <span className="inline-block px-4 py-1 bg-[#dc9859]/10 rounded-full text-[#dc9859] font-bold text-xl mb-3">
                      {event.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">
                      {event.title}
                    </h3>
                    <p className="text-gray-600">{event.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-[#673d1d] z-0">
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          <img
            src={about}
            alt="Background"
            className="w-full h-full object-cover mix-blend-overlay opacity-30"
          />
        </div>

        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <AnimatedSection animation="fadeInUp" className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Let's embrace the future together
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Junte-se a nós na construção de um futuro próspero para Angola
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/contact")}
                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
              >
                <span className="flex items-center justify-center gap-2">
                  Entre em Contacto
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button
                onClick={() => navigate("/projects")}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Conheça Nossos Projectos
              </button>
            </div>
          </AnimatedSection>
        </div>

        {/* Decoração */}
        <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full hidden md:block"></div>
        <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full hidden md:block"></div>
      </section>

      <style>{`
        /* Continuous zoom effect */
        .zoom-continuous {
          animation: continuousZoom 8s ease-out infinite;
          transform-origin: center center;
        }

        @keyframes continuousZoom {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.15);
          }
        }

        /* Enhanced animations */
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Line clamp utilities */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default About;
