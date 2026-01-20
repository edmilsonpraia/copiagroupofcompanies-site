import React, { useState, useEffect, useRef } from 'react';
import {
    ArrowRight,
    CheckCircle,
    Building2,
    Users,
    Shield,
    ArrowUpRight,
    MapPin,
    Calendar,
    Star,
    Clock,
    ChevronRight,
    ClipboardCheck,
    Zap,
    Award,
    Heart,
    Crown,
    Target,
    Eye,
    Compass,
    Lightbulb,
    TrendingUp,
    ChevronLeft,
    Play,
    Pause
} from 'lucide-react';

import carousel1 from "../assets/Home/DJI_0212.jpg"
import carousel2 from "../assets/Home/DJI_0079.jpg"
import carousel3 from "../assets/Home/847A0007.jpg"
import carousel4 from "../assets/Home/847A1258.jpg"

import sobre from "../assets/sobreNos.jpg"
import video from "../assets/video/SpotdeApresentação-AIBC2023.mp4"
import AINBC from "../assets/CGC/AIBC CAPA.png"
import BaseDumbo from "../assets/bg_base_dumbo.png"
import { useNavigate } from 'react-router-dom';
import PostFeed from '../Components/feed/PostFeed';
import { useLanguage } from '../context/LanguageContext';

// Placeholder images - substituir pelas reais
const project1 = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop';
const image1 = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=800&fit=crop';
const about = sobre;
const sustentability = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop';
const sustentability2 = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop';
const Barragem = carousel1;

const HeroSection = ""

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

// Componente para estatísticas SEM animação de contadores
const StatCard = ({ number, text, icon, description, delay = 0 }) => {
    return (
        <div 
            className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover-lift"
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#dc9859] to-[#b37a47] flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {icon}
            </div>
            <p className="text-4xl font-bold text-[#dc9859] mb-2 group-hover:scale-110 transition-transform">
                {parseInt(number).toLocaleString()}
            </p>
            <h3 className="text-lg font-semibold mb-3 text-gray-800">{text}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
};

const Home = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoplay, setIsAutoplay] = useState(true);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    
    // Para controlar animações de scroll
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Slides para o hero section baseados no conteúdo do PDF
    const heroSlides = [
        {
            image: carousel2,
            title: "Let's embrace the future together",
            subtitle: "COPIA GROUP OF COMPANIES, S.A",
            description: "Grupo empresarial de direito angolano, fundado em 2015, consolidado como referência nacional em fiscalização de obras civis e tecnologias de construção."
        },
        {
            image: carousel1,
            title: "Aproveitamento Hidroelétrico de Caculo Cabaça",
            subtitle: "2.172 MW DE CAPACIDADE INSTALADA",
            description: "Liderando o consórcio de fiscalização da maior obra de construção civil em curso no país, garantindo qualidade e conformidade técnica."
        },
        {
            image: carousel4,
            title: "Excelência em Fiscalização",
            subtitle: "AIBC CONSORTIUM",
            description: "Consórcio composto por quatro empresas especializadas, supervisionando obras de grande dimensão com rigor técnico e segurança."
        }
    ];

    // Auto-play do hero slider
    useEffect(() => {
        if (isAutoplay) {
            const interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [isAutoplay, heroSlides.length]);

    // Simulação de carregamento
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 0);
    }, []);

    // Dados estratégicos baseados no PDF
    const highlights = [
        {
            number: '2172',
            text: t.home.highlights.megawatts.text,
            icon: <Zap className="w-8 h-8" />,
            description: t.home.highlights.megawatts.description
        },
        {
            number: '2027',
            text: t.home.highlights.completionYear.text,
            icon: <Calendar className="w-8 h-8" />,
            description: t.home.highlights.completionYear.description
        },
        {
            number: '2015',
            text: t.home.highlights.foundingYear.text,
            icon: <Building2 className="w-8 h-8" />,
            description: t.home.highlights.foundingYear.description
        },
        {
            number: '130',
            text: t.home.highlights.damHeight.text,
            icon: <TrendingUp className="w-8 h-8" />,
            description: t.home.highlights.damHeight.description
        }
    ];

    const values = [
        {
            title: t.home.values.resilience.title,
            description: t.home.values.resilience.description,
            icon: <Shield className="w-6 h-6" />
        },
        {
            title: t.home.values.innovation.title,
            description: t.home.values.innovation.description,
            icon: <Lightbulb className="w-6 h-6" />
        },
        {
            title: t.home.values.excellence.title,
            description: t.home.values.excellence.description,
            icon: <Award className="w-6 h-6" />
        },
        {
            title: t.home.values.transparency.title,
            description: t.home.values.transparency.description,
            icon: <Eye className="w-6 h-6" />
        },
        {
            title: t.home.values.sustainability.title,
            description: t.home.values.sustainability.description,
            icon: <Compass className="w-6 h-6" />
        },
        {
            title: t.home.values.youngTalents.title,
            description: t.home.values.youngTalents.description,
            icon: <Users className="w-6 h-6" />
        }
    ];

    // Áreas de atuação baseadas no PDF
    const services = [
        {
            title: t.home.services.supervision.title,
            description: t.home.services.supervision.description,
            icon: ClipboardCheck,
            features: t.home.services.supervision.features
        },
        {
            title: t.home.services.topography.title,
            description: t.home.services.topography.description,
            icon: Target,
            features: t.home.services.topography.features
        },
        {
            title: t.home.services.seismic.title,
            description: t.home.services.seismic.description,
            icon: TrendingUp,
            features: t.home.services.seismic.features
        }
    ];

    // Projectos em destaque baseados no PDF
    const featuredProjects = [
        {
            id: 1,
            title: t.home.featuredProjects.caculo.title,
            category: t.home.featuredProjects.caculo.category,
            location: 'Cuanza Norte e Cuanza Sul',
            year: '2027',
            capacity: '2.172 MW',
            description: t.home.featuredProjects.caculo.description,
            image: Barragem,
            status: t.home.featuredProjects.caculo.status,
            highlights: t.home.featuredProjects.caculo.highlights
        },
        {
            id: 2,
            title: t.home.featuredProjects.aibc.title,
            category: t.home.featuredProjects.aibc.category,
            location: 'Angola',
            year: '2023',
            description: t.home.featuredProjects.aibc.description,
            image: AINBC,
            status: t.home.featuredProjects.aibc.status,
            highlights: t.home.featuredProjects.aibc.highlights
        },
        {
            id: 3,
            title: t.home.featuredProjects.dumbo.title,
            category: t.home.featuredProjects.dumbo.category,
            location: 'Cambambe, Cuanza Norte',
            year: '2023',
            description: t.home.featuredProjects.dumbo.description,
            image: BaseDumbo,
            status: t.home.featuredProjects.dumbo.status,
            highlights: t.home.featuredProjects.dumbo.highlights
        }
    ];

    // Funções do slider
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    const toggleAutoplay = () => {
        setIsAutoplay(!isAutoplay);
    };

    const handlePlayVideo = () => {
        setIsVideoPlaying(true);
    };

    const HandleNavigate = (path) => {
        // Mock navigation function - replace with actual router navigation
        navigate(`${path}`);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#dc9859] to-[#b37a47]">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-white text-lg font-medium">{t.common.loading}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen overflow-hidden">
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
                `
            }} />

            {/* Hero Section com Slider */}
            <div className="relative h-screen w-full overflow-hidden">
                {/* Slides */}
                <div className="relative h-full">
                    {heroSlides.map((slide, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                                index === currentSlide 
                                    ? 'opacity-100 scale-100' 
                                    : 'opacity-0 scale-105'
                            }`}
                        >
                            <div className="absolute inset-0 parallax-bg">
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="w-full h-[120%] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
                            </div>

                            <div className="relative h-full flex items-center z-10">
                                <div className="container mx-auto px-4 md:px-8">
                                    <div className={`max-w-4xl transition-all duration-1000 delay-300 ${
                                        index === currentSlide 
                                            ? 'translate-y-0 opacity-100'
                                            : 'translate-y-10 opacity-0'
                                    }`}>
                                        <div className="inline-block px-6 py-3 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-6 backdrop-blur-sm">
                                            {slide.subtitle}
                                        </div>
                                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                                            {slide.title.split(' ').map((word, i) => 
                                                word === 'future' ? (
                                                    <span key={i} className="text-[#dc9859]">{word} </span>
                                                ) : (
                                                    <span key={i}>{word} </span>
                                                )
                                            )}
                                        </h1>
                                        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl leading-relaxed">
                                            {slide.description}
                                        </p>
                                        <div className="flex flex-wrap gap-4">
                                            <button
                                                onClick={() => HandleNavigate("/projects")}
                                                className="group px-8 py-4 bg-[#dc9859] hover:bg-[#b37a47] text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-3 hover:shadow-2xl hover:shadow-[#dc9859]/25 transform hover:-translate-y-1 hover-lift"
                                            >
                                                <span>{t.home.heroButton}</span>
                                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                            </button>

                                            <button
                                                onClick={() => HandleNavigate("/about")}
                                                className="px-8 py-4 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-lg transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40 hover-lift"
                                            >
                                                {t.nav.about}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Controles do Slider */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4">
                    <button
                        onClick={prevSlide}
                        className="p-3 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 hover-lift"
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </button>
                    
                    <div className="flex gap-2">
                        {heroSlides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    index === currentSlide 
                                        ? 'bg-[#dc9859] scale-125' 
                                        : 'bg-white/50 hover:bg-white/70'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="p-3 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 hover-lift"
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </button>

                    <button
                        onClick={toggleAutoplay}
                        className="p-3 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 hover-lift ml-2"
                    >
                        {isAutoplay ? (
                            <Pause className="w-4 h-4 text-white" />
                        ) : (
                            <Play className="w-4 h-4 text-white" />
                        )}
                    </button>
                </div>

                {/* Elementos flutuantes */}
                <div className="absolute bottom-20 right-20 w-32 h-32 border-4 border-[#dc9859]/30 rounded-full floating hidden lg:block"></div>
                <div className="absolute top-32 right-32 w-16 h-16 border-2 border-white/20 rounded-full floating hidden lg:block" style={{animationDelay: '2s'}}></div>
            </div>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{t.home.statsTitle}</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            {t.home.statsSubtitle}
                        </p>
                    </AnimatedSection>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {highlights.map((item, index) => (
                            <StatCard
                                key={index}
                                number={item.number}
                                text={item.text}
                                icon={item.icon}
                                description={item.description}
                                delay={index * 200}
                            />
                        ))}
                    </div>
                </div>

                {/* Background decorations */}
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#dc9859]/5"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>
            </section>

            {/* Posts Feed Section */}
            <PostFeed maxPosts={6} />

            {/* About Section */}
            <section className="py-24 bg-gray-50 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection animation="fadeLeft" className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-2 bg-[#dc9859] rounded-full"></div>
                                <h2 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">{t.home.aboutSubtitle}</h2>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                                {t.home.aboutTitle} <span className="text-[#dc9859]">COPIA Group</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                {t.home.aboutDescription}
                            </p>

                            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8 hover-lift">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#dc9859]/10 flex items-center justify-center flex-shrink-0">
                                        <Target className="w-6 h-6 text-[#dc9859]" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.home.strategicProject}</h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {t.home.strategicDescription}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate("/about")}
                                className="group inline-flex items-center gap-3 text-[#dc9859] font-semibold hover:text-[#b37a47] transition-colors text-lg"
                            >
                                <span>{t.home.knowHistory}</span>
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </AnimatedSection>

                        <AnimatedSection animation="fadeRight" className="relative">
                            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative group hover-lift">
                                {!isVideoPlaying ? (
                                    <>
                                        <img
                                            src={about}
                                            alt="COPIA Group"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                                        
                                        {/* Play button overlay */}
                                        <div 
                                            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                                            onClick={handlePlayVideo}
                                        >
                                            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                                                <Play className="w-8 h-8 text-white ml-1" />
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <iframe
                                        className="w-full h-full rounded-2xl"
                                        src={video}
                                        title="COPIA Group Video"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                )}
                            </div>
                            
                            {/* Floating cards */}
                            {!isVideoPlaying && (
                                <>
                                    <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 floating">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">Certificado</p>
                                                <p className="text-sm text-gray-600">ISO 9001:2015</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 floating" style={{animationDelay: '1s'}}>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-[#dc9859]/10 rounded-full flex items-center justify-center">
                                                <Award className="w-5 h-5 text-[#dc9859]" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">Excelência</p>
                                                <p className="text-sm text-gray-600">Reconhecida</p>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </AnimatedSection>
                    </div>
                </div>

                <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-[#dc9859]/10 rounded-full mb-6">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Expertise</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">{t.home.servicesTitle}</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                            {t.home.servicesSubtitle}
                        </p>
                    </AnimatedSection>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <AnimatedCard
                                key={index}
                                delay={index * 200}
                                className="group bg-gradient-to-b from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 relative overflow-hidden hover-lift"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-[#dc9859]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                <div className="relative z-10">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#dc9859] to-[#b37a47] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                        <service.icon className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 group-hover:text-[#dc9859] transition-colors text-gray-900">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                                    
                                    <div className="space-y-2 mb-6">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4 text-[#dc9859]" />
                                                <span className="text-sm text-gray-600">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => navigate("/services")}
                                        className="group/btn inline-flex items-center gap-2 text-[#dc9859] font-semibold hover:text-[#b37a47] transition-all text-sm"
                                    >
                                        <span>{t.common.learnMore}</span>
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects Section */}
            <section className="py-24 bg-gray-50 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8">
                    <AnimatedSection className="flex flex-col lg:flex-row justify-between items-end mb-16">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-2 bg-[#dc9859] rounded-full"></div>
                                <h2 className="text-sm font-semibold text-[#dc9859] uppercase tracking-wider">{t.nav.projects}</h2>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                {t.home.projectsTitle}
                            </h2>
                            <p className="text-gray-600 max-w-2xl text-lg">
                                {t.home.projectsSubtitle}
                            </p>
                        </div>
                        <button
                            onClick={() => navigate("/projects")}
                            className="group inline-flex items-center gap-3 text-[#dc9859] font-semibold hover:text-[#b37a47] transition-colors text-lg mt-6 lg:mt-0"
                        >
                            <span>{t.common.viewAll}</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </AnimatedSection>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {featuredProjects.map((project, index) => (
                            <AnimatedCard
                                key={project.id}
                                delay={index * 200}
                                className="group block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white hover-lift cursor-pointer"
                                onClick={() => navigate(`/projects/${project.id}`)}
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                                    
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-[#dc9859] text-white text-xs font-medium rounded-full">
                                            {project.status}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="flex items-center gap-2 text-white text-sm mb-2">
                                            <MapPin className="w-4 h-4" />
                                            <span>{project.location}</span>
                                        </div>
                                        {project.capacity && (
                                            <div className="flex items-center gap-2 text-white text-sm">
                                                <Zap className="w-4 h-4" />
                                                <span>{project.capacity}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {project.year}
                                        </span>
                                        <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                                            {project.category}
                                        </span>
                                    </div>
                                    
                                    <h3 className="text-xl font-bold mb-3 group-hover:text-[#dc9859] transition-colors line-clamp-2 text-gray-900">
                                        {project.title}
                                    </h3>
                                    
                                    <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.highlights.slice(0, 2).map((highlight, idx) => (
                                            <span key={idx} className="px-2 py-1 bg-[#dc9859]/10 text-[#dc9859] text-xs rounded-full">
                                                {highlight}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <span className="text-[#dc9859] font-semibold text-sm group-hover:underline">
                                            {t.common.details}
                                        </span>
                                        <ArrowUpRight className="w-4 h-4 text-[#dc9859] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </div>
                                </div>
                            </AnimatedCard>
                        ))}
                    </div>
                </div>

                <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>
                <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#dc9859]/5"></div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 parallax-bg">
                    <img src={image1} alt="Background" className="w-full h-[120%] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60"></div>
                </div>

                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <AnimatedSection className="max-w-4xl mx-auto">
                        <div className="inline-block px-6 py-3 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-8 backdrop-blur-sm">
                            {t.home.ctaTitle}
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold text-black mb-8 leading-tight">
                            {t.home.ctaSubtitle}
                        </h2>
                        <p className="text-xl text-black mb-12 leading-relaxed max-w-3xl mx-auto">
                            {t.about.historyDescription}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <button
                                onClick={() => navigate("/contact")}
                                className="group px-10 py-5 bg-[#dc9859] hover:bg-[#b37a47] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#dc9859]/25 transform hover:-translate-y-1 hover-lift"
                            >
                                <span className="flex items-center justify-center gap-3">
                                    {t.home.ctaButton}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                </span>
                            </button>
                            <button
                                onClick={() => navigate("/about")}
                                className="px-10 py-5 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-xl transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40 hover-lift"
                            >
                                {t.about.historyTitle}
                            </button>
                        </div>
                    </AnimatedSection>
                </div>

                {/* Elementos flutuantes */}
                <div className="absolute bottom-20 left-20 w-32 h-32 border-4 border-white/20 rounded-full floating hidden lg:block"></div>
                <div className="absolute top-20 right-20 w-16 h-16 border-2 border-[#dc9859]/40 rounded-full floating hidden lg:block" style={{animationDelay: '2s'}}></div>
                <div className="absolute bottom-40 right-40 w-6 h-6 bg-[#dc9859]/60 rounded-full floating hidden lg:block" style={{animationDelay: '4s'}}></div>
            </section>
        </div>
    );
};

export default Home;