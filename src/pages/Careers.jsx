import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Building2, GraduationCap, Users, Heart, Star, ArrowRight, Briefcase, Clock, ChevronRight, Shield, Trophy, BookOpen, HandHeart, Wrench, UserCheck, BadgeCheck, TrendingUp, Mail, Calendar, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import carrer from "../assets/Carreira/847A0225.jpg"

// Placeholder images - substituir pelas reais
const sustentability = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop';
const Banner = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=800&fit=crop';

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
            className={`${className} transition-all duration-700 ease-out ${
                isVisible 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95'
            }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

// Componente para estatísticas com contadores animados
const StatCard = ({ value, label, shouldStart }) => {
    const numericValue = parseInt(value.toString().replace(/\+/g, ''));
    const animatedValue = useAnimatedCounter(numericValue, 2000, shouldStart);
    
    return (
        <div className="text-center">
            <div className="text-4xl font-bold text-[#dc9859] mb-2">
                {animatedValue}{value.toString().includes('+') ? '+' : ''}
            </div>
            <p className="text-gray-600">{label}</p>
        </div>
    );
};

const Careers = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const [scrollY, setScrollY] = useState(0);
     const navigate = useNavigate();
    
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

    const companyValues = [
        {
            title: 'Profissionalismo',
            description: 'É o conjunto de características que compõem um profissional, formado por suas competências e ética, no que rege o seu campo de trabalho.',
            icon: Star
        },
        {
            title: 'Carreira',
            description: 'É a construção da reputação e da imagem, promovendo a credibilidade para a realização da actividade profissional.',
            icon: Briefcase
        },
        {
            title: 'Liderança',
            description: 'É arte de comandar pessoas atraindo seguidores e influenciando de forma positiva mentalidades e comportamentos.',
            icon: Users
        },
        {
            title: 'Humanismo',
            description: 'É o conjunto de ideiais e princípios que valorizam as acções humanas e valores morais.',
            icon: Heart
        }
    ];

    const jobCategories = [
        { id: 'all', name: 'Todas', icon: <Star className="w-4 h-4" /> },
        { id: 'engineering', name: 'Engenharia', icon: <Building2 className="w-4 h-4" /> },
        { id: 'technical', name: 'Técnico', icon: <Wrench className="w-4 h-4" /> },
        { id: 'administrative', name: 'Administrativo', icon: <Briefcase className="w-4 h-4" /> }
    ];

    const jobs = [
        {
            id: 1,
            title: 'Engenheiro Civil',
            department: 'Engenharia',
            image: sustentability,
            location: 'Caculo Cabaça',
            type: 'Tempo Integral',
            category: 'engineering',
            posted: '2 dias atrás',
            isOpen: false,
            description: 'Supervisão técnica de obras de infraestrutura hidrelétrica.',
            requirements: [
                'Formação em Engenharia Civil',
                'Experiência em obras de grande porte',
                'Conhecimento em Projectos hidroelétricos',
                'Disponibilidade para trabalhar em Caculo Cabaça'
            ]
        },
        {
            id: 2,
            title: 'Técnico de Segurança do Trabalho',
            department: 'HSE',
            image: sustentability,
            location: 'Dumbo',
            type: 'Tempo Integral',
            category: 'technical',
            posted: '3 dias atrás',
            isOpen: false,
            description: 'Implementação de medidas de segurança em canteiro de obras.',
            requirements: [
                'Formação Técnica em Segurança do Trabalho',
                'Experiência em obras civis',
                'Conhecimento das normas de segurança',
                'Disponibilidade para turnos'
            ]
        },
        {
            id: 3,
            image: sustentability,
            title: 'Analista Administrativo',
            department: 'Administração',
            location: 'Luanda',
            type: 'Tempo Integral',
            category: 'administrative',
            posted: '5 dias atrás',
            isOpen: false,
            description: 'Suporte administrativo às operações da empresa.',
            requirements: [
                'Formação em Administração ou áreas afins',
                'Experiência em gestão administrativa',
                'Domínio do Pacote Office',
                'Habilidades organizacionais'
            ]
        },
        {
            id: 4,
            image: sustentability,
            title: 'Engenheiro Eletricista',
            department: 'Engenharia',
            location: 'Caculo Cabaça',
            type: 'Tempo Integral',
            category: 'engineering',
            posted: '1 semana atrás',
            isOpen: false,
            description: 'Projectos elétricos e supervisão de instalações.',
            requirements: [
                'Formação em Engenharia Elétrica',
                'Experiência em Projectos hidroelétricos',
                'Conhecimento de sistemas de alta tensão',
                'Disponibilidade para trabalho em campo'
            ]
        },
        {
            id: 5,
            image: sustentability,
            title: 'Técnico em Logística',
            department: 'Operações',
            location: 'Luanda',
            type: 'Tempo Integral',
            category: 'technical',
            posted: '1 semana atrás',
            isOpen: false,
            description: 'Gestão de operações logísticas e transporte.',
            requirements: [
                'Formação em Logística',
                'Experiência em gestão de frotas',
                'Conhecimento em supply chain',
                'Disponibilidade para viagens'
            ]
        },
        {
            id: 6,
            image: sustentability,
            title: 'Técnico de Suporte em TI',
            department: 'Tecnologia da Informação',
            location: 'Luanda',
            type: 'Tempo Integral',
            category: 'technical',
            posted: '3 dias atrás',
            isOpen: false,
            description: 'Responsável por prestar suporte técnico a usuários, manutenção de hardware e software, e garantir o bom funcionamento da infraestrutura de TI.',
            requirements: [
                'Formação em Informática, Redes ou áreas relacionadas',
                'Conhecimento em manutenção de computadores e redes',
                'Experiência com suporte a usuários',
                'Boa comunicação e habilidades interpessoais'
            ]
        }
    ];

    const filteredJobs = activeFilter === 'all'
        ? jobs
        : jobs.filter(job => job.category === activeFilter);

    const benefits = [
        {
            title: 'Plano de saúde',
            description: 'Assistência médica e odontológica para você e sua família.',
            icon: Heart
        },
        {
            title: 'Vale alimentação',
            description: 'Subsídio alimentar para garantir suas refeições diárias.',
            icon: HandHeart
        },
        {
            title: 'Vale transporte',
            description: 'Ajuda de custo para seu deslocamento diário.',
            icon: MapPin
        },
        {
            title: 'Plano de carreira',
            description: 'Oportunidades de crescimento profissional dentro da empresa.',
            icon: TrendingUp
        },
        {
            title: 'Capacitação contínua',
            description: 'Programas de desenvolvimento e aperfeiçoamento profissional.',
            icon: BookOpen
        },
        {
            title: 'Ambiente dinâmico',
            description: 'Cultura colaborativa e inovadora para você desenvolver seu potencial.',
            icon: Users
        }
    ];

    // Para controlar animação dos contadores
    const [statsRef, statsVisible] = useScrollAnimation(0.3);

    // Função para renderizar o skeleton loader durante o carregamento
    const renderSkeletons = (count) => {
        return Array(count).fill(0).map((_, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg animate-pulse">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                    <div className="h-4 bg-gray-300 rounded w-1/4 mb-4"></div>
                    <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded w-full mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6 mb-6"></div>
                </div>
            </div>
        ));
    };

    return (
        <div className="min-h-screen bg-gray-50 overflow-hidden">
            <style dangerouslySetInnerHTML={{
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
                `
            }} />

            {/* Hero Section - Com parallax */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0 parallax-bg">
                    <img
                        src={carrer}
                        alt="Carreiras CGC"
                        className="w-full h-[120%] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center z-10">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="max-w-3xl">
                            <AnimatedSection animation="slideDown" delay={0}>
                                <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                                    Trabalhe Conosco
                                </div>
                            </AnimatedSection>
                            
                            <AnimatedSection animation="fadeLeft" delay={200}>
                                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                    Carreiras na <span className="text-[#dc9859]">CGC</span>
                                </h1>
                            </AnimatedSection>
                            
                            <AnimatedSection animation="fadeUp" delay={400}>
                                <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                    Faça parte de uma empresa que está transformando o futuro de Angola através de projectos inovadores e desafiadores.
                                </p>
                            </AnimatedSection>
                            
                            <AnimatedSection animation="fadeUp" delay={600}>
                                <div className="flex flex-wrap gap-4">
                                    <button
                                        onClick={() => {
                                            const jobsSection = document.getElementById('jobs-section');
                                            jobsSection.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-all duration-300 flex items-center gap-2 group hover-lift"
                                    >
                                        <span>Ver Oportunidades</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button
                                        className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover-lift"
                                    >
                                        Sobre a Empresa
                                    </button>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>

                {/* Elementos flutuantes */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full floating hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full floating hidden md:block" style={{animationDelay: '2s'}}></div>
            </div>

            {/* Culture Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Nossos Princípios</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Cultura</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Conheça os valores que guiam nossa Equipa e fazem da CGC um excelente lugar para trabalhar
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {companyValues.map((value, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 100}
                                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-gray-100 hover-lift"
                            >
                                <div className="w-16 h-16 rounded-full bg-[#dc9859]/10 flex items-center justify-center text-[#dc9859] mb-6 group-hover:bg-[#dc9859]/20 transition-colors">
                                    <value.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-4 group-hover:text-[#dc9859] transition-colors">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </AnimatedCard>
                        ))}
                    </div>

                    {/* Estatísticas com contadores animados */}
                    <div ref={statsRef} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
                        <StatCard value="8+" label="Anos de Experiência" shouldStart={statsVisible} />
                        <StatCard value="150+" label="Profissionais" shouldStart={statsVisible} />
                        <StatCard value="10+" label="Projectos Concluídos" shouldStart={statsVisible} />
                        <StatCard value="3+" label="Escritórios" shouldStart={statsVisible} />
                    </div>
                </div>
            </section>

            {/* Jobs Section */}
            <section id="jobs-section" className="py-20 bg-gray-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}></div>
                <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
                <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                <h3 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">Vagas Abertas</h3>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Oportunidades</h2>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {jobCategories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => {
                                        setActiveFilter(category.id);
                                        setIsLoading(true);
                                        setTimeout(() => setIsLoading(false), 500);
                                    }}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 hover-lift
                                        ${activeFilter === category.id
                                            ? 'bg-[#dc9859] text-white shadow-md'
                                            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
                                >
                                    {category.icon}
                                    {category.name}
                                </button>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Aviso de vagas fechadas */}
                    <AnimatedSection className="mb-8">
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 max-w-2xl mx-auto text-center">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <X className="w-5 h-5 text-amber-600" />
                                <h3 className="text-lg font-semibold text-amber-800">Vagas Temporariamente Fechadas</h3>
                            </div>
                            <p className="text-amber-700">
                                Actualmente não temos vagas abertas. Fique atento às nossas redes sociais para futuras oportunidades.
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {isLoading ? (
                            renderSkeletons(3)
                        ) : (
                            filteredJobs.map((job, index) => (
                                <AnimatedCard
                                    key={index}
                                    delay={index * 100}
                                    className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-gray-100 hover-lift"
                                >
                                    <div className="relative h-36 overflow-hidden bg-gradient-to-r from-[#dc9859]/90 to-[#673d1d]/90">
                                        <div className="absolute inset-0 opacity-20">
                                            <img
                                                src={job.image}
                                                alt={job.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="relative h-full p-6 flex flex-col justify-between">
                                            <div className="flex items-center justify-between">
                                                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full inline-flex items-center gap-1">
                                                    {job.department}
                                                </span>
                                                {!job.isOpen && (
                                                    <span className="px-2 py-1 bg-red-500/90 text-white text-xs font-medium rounded-full">
                                                        Fechada
                                                    </span>
                                                )}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white mb-2">{job.title}</h3>
                                                <div className="flex flex-wrap gap-3">
                                                    <span className="flex items-center gap-1 text-white/90 text-sm">
                                                        <MapPin className="w-4 h-4" />
                                                        {job.location}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-white/90 text-sm">
                                                        <Clock className="w-4 h-4" />
                                                        {job.type}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="text-sm text-gray-500 mb-4 flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            <span>Publicada {job.posted}</span>
                                        </div>
                                        <h4 className="font-semibold mb-3">Requisitos:</h4>
                                        <ul className="space-y-2 mb-6">
                                            {job.requirements.map((req, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859] mt-2" />
                                                    {req}
                                                </li>
                                            ))}
                                        </ul>
                                        <button
                                            disabled={!job.isOpen}
                                            onClick={() => job.isOpen && navigate(`/JobApplication/${job.id}`)}
                                            className={`w-full px-4 py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group ${
                                                job.isOpen 
                                                    ? 'border border-[#dc9859] text-[#dc9859] hover:bg-[#dc9859] hover:text-white hover-lift' 
                                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            }`}
                                        >
                                            <span>{job.isOpen ? 'Candidatar-se' : 'Vaga Fechada'}</span>
                                            {job.isOpen && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                                        </button>
                                    </div>
                                </AnimatedCard>
                            ))
                        )}
                    </div>

                    {filteredJobs.length === 0 && !isLoading && (
                        <AnimatedSection className="text-center py-12 bg-white rounded-xl shadow-sm">
                            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Nenhuma vaga encontrada</h3>
                            <p className="text-gray-600 mb-6">Não encontramos vagas para esta categoria no momento.</p>
                            <button
                                onClick={() => setActiveFilter('all')}
                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors hover-lift"
                            >
                                Ver todas as vagas
                            </button>
                        </AnimatedSection>
                    )}

                    <AnimatedSection className="text-center mt-12">
                        <button
                            onClick={() => navigate("/JobListings")}
                            className="px-8 py-4 border-2 border-[#dc9859] text-[#dc9859] rounded-lg hover:bg-[#dc9859] hover:text-white transition-all duration-300 flex items-center gap-2 mx-auto group hover-lift"
                        >
                            <span>Ver Todas as Vagas</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </AnimatedSection>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">O Que Oferecemos</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Benefícios</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Oferecemos um pacote completo de benefícios para nossos colaboradores
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 100}
                                className="p-6 bg-gray-50 rounded-xl hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group border border-gray-100 hover-lift"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#dc9859]/10 flex items-center justify-center text-[#dc9859] flex-shrink-0 group-hover:bg-[#dc9859]/20 transition-colors">
                                        <benefit.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold mb-2 group-hover:text-[#dc9859] transition-colors">{benefit.title}</p>
                                        <p className="text-sm text-gray-600">{benefit.description}</p>
                                    </div>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>

                <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
                <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#dc9859]/5 -z-10"></div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-gray-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-20 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}></div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <AnimatedSection className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Depoimentos</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">O Que Dizem Nossos Colaboradores</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Conheça a experiência de quem já faz parte da nossa equipa
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Ana Silva",
                                role: "Engenheira de Projectos",
                                quote: "Trabalhar na COPIA Group é uma experiência enriquecedora. Tenho a oportunidade de participar de grandes projectos e crescer profissionalmente todos os dias.",
                                image: "https://images.unsplash.com/photo-1494790108755-2616b612b1dc?w=100&h=100&fit=crop&crop=face"
                            },
                            {
                                name: "João Santos",
                                role: "Técnico de Segurança",
                                quote: "O ambiente de trabalho é colaborativo e desafiador. A empresa valoriza a segurança e o bem-estar de todos os colaboradores.",
                                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                            },
                            {
                                name: "Maria Fernandes",
                                role: "Analista Administrativa",
                                quote: "Aqui encontrei um lugar onde posso desenvolver minhas habilidades e contribuir para o crescimento da empresa e do país.",
                                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
                            }
                        ].map((testimonial, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 200}
                                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 relative border border-gray-100 hover-lift"
                            >
                                <div className="mb-6">
                                    <div className="text-[#dc9859] text-2xl">"</div>
                                    <p className="text-gray-600 italic">{testimonial.quote}</p>
                                    <div className="text-[#dc9859] text-2xl text-right">"</div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden">
                                        <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={Banner} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30 parallax-bg" />
                </div>

                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <AnimatedSection className="max-w-3xl mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 floating">
                            <Briefcase className="w-8 h-8 text-[#dc9859]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Construa Sua Carreira Conosco
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            Junte-se à nossa Equipa e faça parte de Projectos que estão transformando Angola e construindo um futuro melhor para todos.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate("/JobListings")}
                                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 group hover-lift"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    Ver Todas as Vagas
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button
                                onClick={() => navigate("/contact")}
                                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover-lift"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    Envie seu currículo
                                </span>
                            </button>
                        </div>
                    </AnimatedSection>
                </div>

                <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full floating hidden md:block"></div>
                <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full floating hidden md:block" style={{animationDelay: '3s'}}></div>
            </section>
        </div>
    );
};

export default Careers;