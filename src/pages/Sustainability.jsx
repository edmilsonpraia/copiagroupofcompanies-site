import React, { useState, useEffect, useRef } from 'react';
import { Leaf, Droplet, Sun, Wind, ArrowRight, CheckCircle, Globe, Mountain, ChevronRight, Camera, CloudRain, Zap, Building2, Award, Eye } from 'lucide-react';
import sustentability from '../assets/pen-4969580_1920.jpg'
import Barragem from '../assets/Barragem/DJI_0212.jpg'
import topografia from "../assets/CGC/766400652.jpg"
import onShore from '../assets/bg_base_dumbo.png'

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
            { threshold: 0.1, rootMargin: '50px' }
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
const AnimatedSection = ({ children, className = "", delay = 0, animation = "fadeInUp" }) => {
    const [ref, isVisible] = useScrollAnimation();

    const animationStyles = {
        fadeInUp: {
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
            opacity: isVisible ? 1 : 0,
        },
        fadeInLeft: {
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
            opacity: isVisible ? 1 : 0,
        },
        fadeInRight: {
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
            opacity: isVisible ? 1 : 0,
        },
        scaleIn: {
            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
            opacity: isVisible ? 1 : 0,
        },
        slideInUp: {
            transform: isVisible ? 'translateY(0)' : 'translateY(100px)',
            opacity: isVisible ? 1 : 0,
        }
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

const Sustainability = () => {
    const [isLoading, setIsLoading] = useState(true);
    
    // Simulação de carregamento
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, []);
    
    const environmentalCommitments = [
        {
            title: 'Energia Renovável Hidroelétrica',
            description: 'Compromisso com a geração de energia limpa através do Aproveitamento Hidroelétrico de Caculo Cabaça, contribuindo para a matriz energética sustentável de Angola.',
            icon: Zap,
            color: 'from-blue-500 to-cyan-600',
            details: [
                '2.172 Megawatts de capacidade instalada',
                'Redução da dependência de combustíveis fósseis',
                'Energia limpa para desenvolvimento nacional',
                'Tecnologia de ponta em energia renovável'
            ],
            image: {Barragem}
        },
        {
            title: 'Fiscalização Responsável',
            description: 'Supervisão técnica especializada que garante a qualidade e conformidade ambiental em grandes projectos de infraestrutura.',
            icon: CheckCircle,
            color: 'from-emerald-500 to-green-600',
            details: [
                'Controle de qualidade rigoroso',
                'Conformidade com normas ambientais',
                'Supervisão de práticas sustentáveis',
                'Parcerias internacionais especializadas'
            ],
            image: sustentability
        },
        {
            title: 'Gestão Ambiental Integrada',
            description: 'Implementação de práticas ambientais responsáveis em todos os projectos, desde o planejamento até a execução.',
            icon: Leaf,
            color: 'from-amber-500 to-yellow-400',
            details: [
                'Monitoramento ambiental contínuo',
                'Gestão sustentável de recursos',
                'Preservação de ecossistemas locais',
                'Práticas de construção verde'
            ],
            image: sustentability
        }
    ];

    const projectHighlights = [
        {
            title: 'Aproveitamento Hidroelétrico de Caculo Cabaça',
            description: 'O maior projectos de energia renovável em fiscalização pela COPIA GROUP',
            points: [
                'Terceiro escalão da cascata do rio Kwanza',
                'Altura da barragem: 130 metros',
                '440 milhões de metros cúbicos de água',
                'Localizado 19KM a jusante de Laúca',
                'Conclusão prevista para 2027'
            ],
            image: Barragem
        }
    ];

    // Galeria de serviços sustentáveis
    const sustainableServices = [
        {
            title: 'Controle de Qualidade Sísmico',
            description: 'Supervisão técnica em campanhas sísmicas terrestres com foco ambiental',
            category: 'Geociências',
            image: onShore
        },
        {
            title: 'Topografia de Precisão',
            description: 'Levantamentos topográficos com tecnologia GNSS de baixo impacto',
            category: 'Tecnologia',
            image: topografia
        },
    ];

    // Função para renderizar o skeleton loader durante o carregamento
    const renderSkeletons = (count, height = "64") => {
        return Array(count).fill(0).map((_, index) => (
            <AnimatedSection key={index} animation="scaleIn" delay={index * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg animate-pulse">
                    <div className={`h-${height} bg-gray-300`}></div>
                    <div className="p-6">
                        <div className="h-4 bg-gray-300 rounded w-1/4 mb-4"></div>
                        <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-300 rounded w-full mb-4"></div>
                        <div className="h-4 bg-gray-300 rounded w-5/6 mb-6"></div>
                    </div>
                </div>
            </AnimatedSection>
        ));
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={sustentability}
                        alt="Sustentabilidade COPIA GROUP"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="max-w-3xl">
                            <AnimatedSection animation="fadeInUp" delay={0.2}>
                                <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                                    Responsabilidade Ambiental
                                </div>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInUp" delay={0.4}>
                                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                    Compromisso com a <span className="text-[#dc9859]">Sustentabilidade</span>
                                </h1>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInUp" delay={0.6}>
                                <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                    A COPIA GROUP OF COMPANIES abraça práticas sustentáveis em todos os projectos, 
                                    promovendo desenvolvimento responsável e preservação ambiental em Angola.
                                </p>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInUp" delay={0.8}>
                                <div className="flex flex-wrap gap-4">
                                    <button 
                                        onClick={() => {
                                            const commitmentSection = document.getElementById('commitment-section');
                                            commitmentSection.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2 group"
                                    >
                                        <span>Nossas Iniciativas</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button 
                                        onClick={() => navigate("/projects")}
                                        className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors"
                                    >
                                        Ver Projectos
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

            {/* Stats Section */}
            <section className="bg-white border-b border-gray-200 py-16">
                <div className="container mx-auto px-4 md:px-8">
                    <AnimatedSection animation="fadeInUp" className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Impacto Sustentável</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Números que demonstram nosso compromisso com o desenvolvimento sustentável de Angola
                        </p>
                    </AnimatedSection>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <AnimatedSection animation="scaleIn" delay={0.1} className="text-center p-6 hover:shadow-xl transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <Zap className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">2.172</h3>
                            <p className="text-gray-600">MW de Energia Limpa</p>
                        </AnimatedSection>
                        
                        <AnimatedSection animation="scaleIn" delay={0.2} className="text-center p-6 hover:shadow-xl transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">100%</h3>
                            <p className="text-gray-600">Conformidade Ambiental</p>
                        </AnimatedSection>
                        
                        <AnimatedSection animation="scaleIn" delay={0.3} className="text-center p-6 hover:shadow-xl transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <Droplet className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">440M</h3>
                            <p className="text-gray-600">m³ de Gestão Hídrica</p>
                        </AnimatedSection>
                        
                        <AnimatedSection animation="scaleIn" delay={0.4} className="text-center p-6 hover:shadow-xl transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <Award className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">2027</h3>
                            <p className="text-gray-600">Meta de Conclusão</p>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Featured Project Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>
                
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    {projectHighlights.map((project, index) => (
                        <div key={index} className="grid md:grid-cols-2 gap-12 items-center">
                            <AnimatedSection animation="fadeInLeft" className="relative order-2 md:order-1">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="rounded-xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                                />
                                {/* Decorative elements */}
                                <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-[#dc9859]/20 rounded-xl -z-10"></div>
                                <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#dc9859]/10 rounded-xl -z-10"></div>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInRight" className="order-1 md:order-2">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">Projecto Estratégico</h2>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">{project.title}</h2>
                                <p className="text-lg text-gray-700 mb-6">{project.description}</p>
                                <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 mb-6">
                                    <p className="text-gray-700 italic">
                                        "O Aproveitamento Hidroelétrico de Caculo Cabaça representa nosso compromisso 
                                        com o desenvolvimento sustentável de Angola, sendo supervisionado pelo consórcio AIBC 
                                        liderado pela COPIA GROUP OF COMPANIES."
                                    </p>
                                </div>
                                <ul className="space-y-4">
                                    {project.points.map((point, pointIndex) => (
                                        <li key={pointIndex} className="flex items-center gap-3 group">
                                            <div className="w-8 h-8 rounded-full bg-[#dc9859]/10 flex items-center justify-center group-hover:bg-[#dc9859]/20 transition-colors">
                                                <CheckCircle className="w-5 h-5 text-[#dc9859]" />
                                            </div>
                                            <span className="text-gray-700">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </AnimatedSection>
                        </div>
                    ))}
                </div>
            </section>

            {/* Environmental Commitments */}
            <section id="commitment-section" className="py-20 bg-gray-50 relative overflow-hidden">
                {/* Background decorations */}
                <div className="absolute top-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}></div>
                <div className="absolute bottom-0 right-0 w-full h-20 bg-white" style={{ clipPath: 'polygon(100% 100%, 0 100%, 100% 0)' }}></div>
                
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection animation="fadeInUp" className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Sustentabilidade em Ação</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Compromissos Ambientais</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Iniciativas e práticas que demonstram nossa dedicação à preservação ambiental 
                            e ao desenvolvimento sustentável
                        </p>
                    </AnimatedSection>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        {isLoading ? (
                            renderSkeletons(3)
                        ) : (
                            environmentalCommitments.map((commitment, index) => (
                                <AnimatedSection key={index} animation="scaleIn" delay={index * 0.1}>
                                    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                                        <div className={`w-16 h-16 rounded-lg bg-gradient-to-br from-[#dc9859] to-[#b37a47] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-md`}>
                                            <commitment.icon className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-4 group-hover:text-[#dc9859] transition-colors">{commitment.title}</h3>
                                        <p className="text-gray-600 mb-6">{commitment.description}</p>
                                        <ul className="space-y-3">
                                            {commitment.details.map((detail, detailIndex) => (
                                                <li key={detailIndex} className="flex items-start gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859] mt-2" />
                                                    <span className="text-gray-600">{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </AnimatedSection>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                        <AnimatedSection animation="fadeInLeft">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                <h2 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">Serviços</h2>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Práticas Sustentáveis
                            </h2>
                            <p className="text-gray-600 max-w-2xl">
                                Nossos serviços especializados aplicando práticas ambientalmente responsáveis
                            </p>
                        </AnimatedSection>
                        <AnimatedSection animation="fadeInRight">
                            <button 
                                onClick={() => navigate("/services")} 
                                className="mt-4 md:mt-0 inline-flex items-center gap-2 text-[#dc9859] font-semibold group hover:text-[#b37a47] transition-colors"
                            >
                                Ver Todos os Serviços
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </AnimatedSection>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                        {isLoading ? (
                            renderSkeletons(3, "80")
                        ) : (
                            sustainableServices.map((item, index) => (
                                <AnimatedSection key={index} animation="scaleIn" delay={index * 0.1}>
                                    <div className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-80">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="absolute top-4 right-4">
                                                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs">
                                                    {item.category}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-8 left-8 right-8">
                                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                                <p className="text-white/90">{item.description}</p>
                                                {/* <button className="mt-4 inline-flex items-center gap-2 text-[#dc9859] font-medium group">
                                                    <Eye className="w-5 h-5" />
                                                    <span>Ver Detalhes</span>
                                                </button> */}
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))
                        )}
                    </div>
                </div>
                
                {/* Decoração */}
                <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src="/api/placeholder/1920/1080" alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
                </div>
                
                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <AnimatedSection animation="fadeInUp" className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Let's embrace the future together
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            Junte-se à COPIA GROUP OF COMPANIES na construção de um futuro sustentável 
                            para Angola através de práticas ambientalmente responsáveis.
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
        </div>
    );
};

export default Sustainability;