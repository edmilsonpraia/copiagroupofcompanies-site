import React, { useState, useEffect, useRef } from 'react';
import { Heart, Home, Sparkles, Calendar, ArrowRight, ChevronRight, ChevronLeft, Gift, Users, BookOpen, BookmarkCheck, Star, HandHeart, BarChart3, CheckCircle } from 'lucide-react';

// Placeholder images - substituir pelas reais
import projectimg from '../assets/Joshua/NOVA CAPA JOSHUA.jpg'
import project1 from '../assets/Joshua/CAPA DO CARD.jpg' //casa de ocolhimento
import project2 from '../assets/Joshua/JoshuaRoupas.jpg'
import { useNavigate } from 'react-router-dom';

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
            { threshold, rootMargin: '50px' }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, [threshold]);

    return [elementRef, isVisible];
};

// Hook para contador animado
const useAnimatedCounter = (end, duration = 2000, shouldStart = false) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!shouldStart) return;

        let startTime;
        const startCount = 0;

        const updateCounter = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
            const currentCount = Math.floor(startCount + (end - startCount) * easeOutQuart);

            setCount(currentCount);

            if (percentage < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        requestAnimationFrame(updateCounter);
    }, [end, duration, shouldStart]);

    return count;
};

// Componente para seções animadas
const AnimatedSection = ({ children, className = "", animation = "fadeUp", delay = 0 }) => {
    const [ref, isVisible] = useScrollAnimation(0.1);

    const getAnimationClass = () => {
        const baseClass = isVisible ? 'animate-in' : 'animate-out';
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
            className={`${className} transition-all duration-700 ease-out ${isVisible
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-8 scale-95'
                }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

const Joshua = () => {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [scrollY, setScrollY] = useState(0);

    // Para controlar animações de scroll
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Simulação de carregamento
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, []);

    const projects = [
        {
            id: 1,
            title: "Lar Asca",
            description: "Construção de uma casa de acolhimento para 50 crianças em situação de vulnerabilidade na província de Luanda.",
            image: project1,
            date: "Março 2023",
            impact: "50 crianças beneficiadas",
            category: "Construção",
            icon: <Home className="w-5 h-5" />
        },
        {
            id: 2,
            title: "Campanha Vestir com Dignidade",
            description: "Doação de roupas, calçados e itens de higiene pessoal para pessoas em situação de vulnerabilidade.",
            image: project2,
            date: "Dezembro 2023",
            impact: "500 pessoas beneficiadas",
            category: "Doação",
            icon: <Gift className="w-5 h-5" />
        },
    ];

    const stats = [
        { value: 8, label: 'Projectos Sociais', icon: <Gift className="w-6 h-6" /> },
        { value: 2500, label: 'Pessoas Beneficiadas', icon: <Users className="w-6 h-6" /> },
        { value: 3, label: 'Casas de Acolhimento', icon: <Home className="w-6 h-6" /> },
        { value: 1.2, label: 'Investimento Social (M$)', icon: <HandHeart className="w-6 h-6" /> }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
    };

    const handleProjectClick = (projectId) => {
        navigate(`/joshua/${projectId}`);
    };

    const benefits = [
        "Promoção da educação e formação profissional para jovens",
        "Segurança alimentar para famílias em situação de vulnerabilidade",
        "Acolhimento e proteção para crianças em risco social",
        "Acesso à saúde em comunidades de difícil acesso",
        "Desenvolvimento de habilidades profissionais e geração de renda"
    ];

    return (
        <div className="min-h-screen bg-white overflow-hidden">
            <style jsx>{`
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

                .progress-bar {
                    transition: width 2s ease-out;
                }

                .stagger-item {
                    opacity: 0;
                    transform: translateY(20px);
                    transition: all 0.6s ease-out;
                }

                .stagger-item.show {
                    opacity: 1;
                    transform: translateY(0);
                }
            `}</style>

            {/* Hero Section com parallax */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0 parallax-bg">
                    <img
                        src={projectimg}
                        alt="Projecto Joshua"
                        className="w-full h-[120%] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center z-10">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="max-w-3xl">
                            <AnimatedSection animation="slideDown" delay={0}>
                                <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                                    Responsabilidade Social
                                </div>
                            </AnimatedSection>

                            <AnimatedSection animation="fadeLeft" delay={200}>
                                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                    Projecto <span className="text-[#dc9859]">Joshua</span>
                                </h1>
                            </AnimatedSection>

                            <AnimatedSection animation="fadeUp" delay={400}>
                                <div className="flex items-center gap-3 mb-6">
                                    <Heart className="text-[#dc9859] w-6 h-6" />
                                    <p className="text-xl text-[#dc9859] font-medium">Compromisso com o futuro de Angola</p>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection animation="fadeUp" delay={600}>
                                <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                    Transformando vidas através de ações sociais e projectos de impacto que promovem dignidade, educação e esperança para as comunidades mais vulneráveis.
                                </p>
                            </AnimatedSection>

                            <AnimatedSection animation="fadeUp" delay={800}>
                                <div className="flex flex-wrap gap-4">
                                    <button
                                        onClick={() => {
                                            const projectsSection = document.getElementById('projects-section');
                                            projectsSection.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-all duration-300 flex items-center gap-2 group hover-lift"
                                    >
                                        <span>Conheça Nossos Projectos</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover-lift">
                                        Como Ajudar
                                    </button>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>

                {/* Elementos flutuantes */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full floating hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full floating hidden md:block" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* About Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Sobre o Projecto</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Responsabilidade Social</h2>
                        <p className="text-lg text-gray-600 mb-8">
                            O Projecto Joshua representa o compromisso da Copia Group of Companies com a construção de um futuro mais justo e inclusivo para todos os angolanos.
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <AnimatedSection animation="fadeLeft">
                            <div className="rounded-2xl overflow-hidden shadow-xl h-[500px] relative group hover-lift">
                                <img
                                    src={projects[currentSlide].image}
                                    alt={projects[currentSlide].title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-6 left-6">
                                        <span className="px-3 py-1 bg-white/80 backdrop-blur-sm text-gray-800 text-sm font-medium rounded-full">
                                            {currentSlide + 1} / {projects.length}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection animation="fadeRight">
                            <div>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="px-4 py-2 bg-[#dc9859]/10 text-[#dc9859] rounded-full text-sm font-medium flex items-center gap-2">
                                        {projects[currentSlide].icon}
                                        {projects[currentSlide].category}
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <Calendar className="w-4 h-4" />
                                        <span>{projects[currentSlide].date}</span>
                                    </div>
                                </div>
                                <h3 className="text-3xl font-bold mb-4">{projects[currentSlide].title}</h3>
                                <p className="text-lg text-gray-600 mb-6">{projects[currentSlide].description}</p>
                                <div className="bg-gradient-to-r from-[#dc9859]/10 to-[#dc9859]/5 p-6 rounded-xl mb-8 border-l-4 border-[#dc9859]">
                                    <div className="font-medium text-gray-700 mb-2">Impacto do Projecto:</div>
                                    <div className="text-xl font-bold text-[#dc9859]">{projects[currentSlide].impact}</div>
                                </div>

                                <div className="flex gap-4 items-center">
                                    <button
                                        onClick={prevSlide}
                                        className="p-3 border border-gray-300 rounded-full hover:bg-gray-100 transition-all duration-300 hover-lift"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={nextSlide}
                                        className="p-3 bg-[#dc9859] text-white rounded-full hover:bg-[#b37a47] transition-all duration-300 hover-lift"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>

                                    <div className="flex-1 ml-4">
                                        <div className="h-1 bg-gray-200 rounded-full w-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#dc9859] rounded-full transition-all duration-500 progress-bar"
                                                style={{ width: `${((currentSlide + 1) / projects.length) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Benefits Section */}
                    <AnimatedSection className="mt-20">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-6 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h3 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">Nosso Compromisso</h3>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold">Impacto na Sociedade</h2>
                            </div>
                            <p className="text-gray-600 max-w-xl">
                                Através do Projecto Joshua, trabalhamos para criar um impacto positivo e duradouro nas comunidades mais vulneráveis de Angola.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {benefits.map((benefit, index) => (
                                <AnimatedCard key={index} delay={index * 100} className="hover-lift">
                                    <div className="flex items-start gap-4 bg-gray-50 p-6 rounded-xl hover:shadow-md transition-all duration-300">
                                        <div className="w-10 h-10 rounded-full bg-[#dc9859]/10 flex items-center justify-center text-[#dc9859] flex-shrink-0">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-gray-800 font-medium">{benefit}</p>
                                        </div>
                                    </div>
                                </AnimatedCard>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* Stats Section com contadores animados */}
            <StatsSection stats={stats} />

            {/* Featured Projects */}
            <section id="projects-section" className="py-20 bg-gray-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}></div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Nossas Ações</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Projectos em Destaque</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Conheça algumas das nossas principais iniciativas que estão transformando vidas em Angola
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <AnimatedCard key={project.id} delay={index * 200} className="hover-lift">
                                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="absolute bottom-4 left-4">
                                                <div className="px-3 py-1 bg-white/80 backdrop-blur-sm text-gray-800 text-xs font-medium rounded-full flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {project.date}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-8 rounded-full bg-[#dc9859]/10 flex items-center justify-center text-[#dc9859]">
                                                {project.icon}
                                            </div>
                                            <div className="px-3 py-1 bg-[#dc9859]/10 text-[#dc9859] rounded-full text-sm font-medium">
                                                {project.category}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold mb-3 group-hover:text-[#dc9859] transition-colors">{project.title}</h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>

                                        
                                        <button
                                            onClick={() => handleProjectClick(project.id)}
                                            className="text-[#dc9859] font-medium flex items-center gap-2 group-hover:gap-3 transition-all hover:underline focus:outline-none focus:ring-2 focus:ring-[#dc9859] focus:ring-offset-2 rounded-md px-2 py-1"
                                        >
                                            <span>Saiba mais</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>

                    <AnimatedSection className="text-center mt-12">
                        <button className="px-8 py-4 border-2 border-[#dc9859] text-[#dc9859] rounded-lg hover:bg-[#dc9859] hover:text-white transition-all duration-300 flex items-center gap-2 mx-auto group hover-lift">
                            <span>Ver Todos os Projectos</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </AnimatedSection>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={projectimg} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30 parallax-bg" />
                </div>

                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <AnimatedSection className="max-w-3xl mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 floating">
                            <Heart className="w-8 h-8 text-[#dc9859]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Junte-se a Nós Nesta Missão
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            Cada contribuição, por menor que seja, pode fazer uma grande diferença na vida de quem mais precisa. Você pode ser parte desta transformação.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group hover-lift">
                                <span className="flex items-center justify-center gap-2">
                                    Como Contribuir
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover-lift">
                                Seja Voluntário
                            </button>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    );
};

// Componente separado para Stats com contadores animados
const StatsSection = ({ stats }) => {
    const [ref, isVisible] = useScrollAnimation(0.3);

    return (
        <section ref={ref} className="py-20 bg-[#673d1d] relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#dc9859]/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#dc9859]/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <AnimatedSection className="text-center mb-12">
                    <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-white/10 rounded-full mb-4">
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                        <span className="text-sm font-medium text-white">Resultados</span>
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nosso Impacto</h2>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">
                        Números que refletem nosso compromisso com a transformação social em Angola
                    </p>
                </AnimatedSection>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <StatCard key={index} stat={stat} index={index} shouldStart={isVisible} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// Componente para cada card de estatística
const StatCard = ({ stat, index, shouldStart }) => {
    const animatedValue = useAnimatedCounter(stat.value, 2000 + (index * 200), shouldStart);

    return (
        <AnimatedCard delay={index * 100} className="hover-lift">
            <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 group">
                <div className="w-16 h-16 bg-[#dc9859]/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <div className="w-12 h-12 bg-[#dc9859] rounded-full flex items-center justify-center text-white">
                        {stat.icon}
                    </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center">
                    <span className="relative group-hover:text-[#dc9859] transition-colors">
                        {stat.label.includes('M$') ? `${animatedValue.toFixed(1)}` : animatedValue}
                        {stat.label.includes('+') && '+'}
                        {stat.label.includes('M$') && 'M'}
                        <span className="absolute -bottom-1 left-0 w-full h-2 bg-[#dc9859]/30"></span>
                    </span>
                </div>
                <div className="text-lg text-[#dc9859] font-medium">{stat.label}</div>
            </div>
        </AnimatedCard>
    );
};

export default Joshua;