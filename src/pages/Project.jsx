import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, MapPin, Calendar, ArrowRight, ArrowLeft, Clock, Zap, Eye, Building2, CheckCircle, Award } from 'lucide-react';
import banner from '../assets/projectos.jpg'
import project1 from '../assets/pen-4969580_1920.jpg'
import Barragem from '../assets/Barragem/DJI_0212.jpg'
import AINBC from "../assets/CGC/AIBC CAPA.png"
import sustentability2 from '../assets/bg_base_dumbo.png'
import topografia from "../assets/CGC/766400652.jpg"

import carousel1 from "../assets/Home/DJI_0212.jpg"
import carousel2 from "../assets/Home/DJI_0079.jpg"
import carousel3 from "../assets/Home/847A0007.jpg"
import carousel4 from "../assets/Home/847A1258.jpg"



import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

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

const Projects = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const projectsPerPage = 6;
    const navigate = useNavigate();
    const { t } = useLanguage();

    // Simulação de carregamento
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, []);

    const categories = [
        { id: 'all', name: t.projects.filterAll, icon: <Eye className="w-4 h-4" /> },
        { id: 'energy', name: t.projects.filterEnergy, icon: <Zap className="w-4 h-4" /> },
        { id: 'supervision', name: t.projects.filterSupervision, icon: <CheckCircle className="w-4 h-4" /> }
    ];

    // Map translated data with images
    const projects = t.projects.projectsData.map((project, index) => ({
        ...project,
        image: [carousel1, AINBC, sustentability2, topografia][index],
        featured: index < 2
    }));

    // Filtering projects
    const filteredProjects = projects.filter(project => {
        const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            project.location.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Pagination logic
    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Reset page when filter changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter, searchTerm]);

    // Função para renderizar o skeleton loader durante o carregamento
    const renderSkeletons = () => {
        return Array(6).fill(0).map((_, index) => (
            <AnimatedSection key={index} animation="scaleIn" delay={index * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg animate-pulse">
                    <div className="h-64 bg-gray-300"></div>
                    <div className="p-6">
                        <div className="h-4 bg-gray-300 rounded w-1/4 mb-4"></div>
                        <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-300 rounded w-full mb-4"></div>
                        <div className="h-4 bg-gray-300 rounded w-5/6 mb-6"></div>
                        <div className="space-y-2">
                            <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                            <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
        ));
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={banner}
                        alt={t.projects.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="max-w-3xl">
                            <AnimatedSection animation="fadeInUp" delay={0.2}>
                                <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                                    {t.projects.ourPortfolio}
                                </div>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInUp" delay={0.4}>
                                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                    {t.projects.transformAngola}
                                </h1>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInUp" delay={0.6}>
                                <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                    {t.projects.portfolioDescription}
                                </p>
                            </AnimatedSection>
                            <AnimatedSection animation="fadeInUp" delay={0.8}>
                                <div className="flex flex-wrap gap-4">
                                    <button 
                                        onClick={() => {
                                            const projectsSection = document.getElementById('projects-section');
                                            projectsSection.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="px-6 py-3 bg-[#dc9859] text-white font-semibold rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2 group"
                                    >
                                        <span>{t.projects.viewProjects}</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button onClick={() => navigate("/about")} className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                                        {t.projects.aboutUs}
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
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.projects.impactTitle}</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            {t.projects.impactSubtitle}
                        </p>
                    </AnimatedSection>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <AnimatedSection animation="scaleIn" delay={0.1} className="text-center p-6 hover:shadow-lg transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <Zap className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">2.172</h3>
                            <p className="text-gray-600">{t.projects.megawattsCapacity}</p>
                        </AnimatedSection>
                        
                        <AnimatedSection animation="scaleIn" delay={0.2} className="text-center p-6 hover:shadow-lg transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">4+</h3>
                            <p className="text-gray-600">{t.projects.specializedProjects}</p>
                        </AnimatedSection>
                        
                        <AnimatedSection animation="scaleIn" delay={0.3} className="text-center p-6 hover:shadow-lg transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <Building2 className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">130M</h3>
                            <p className="text-gray-600">{t.projects.damHeight}</p>
                        </AnimatedSection>
                        
                        <AnimatedSection animation="scaleIn" delay={0.4} className="text-center p-6 hover:shadow-lg transition-all rounded-xl group">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#dc9859]/10 text-[#dc9859] mb-4 group-hover:bg-[#dc9859]/20 transition-colors">
                                <Award className="h-8 w-8" />
                            </div>
                            <h3 className="text-4xl font-bold text-gray-900 mb-2">2027</h3>
                            <p className="text-gray-600">{t.projects.completionYear}</p>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Filters Section */}
            <div className="sticky top-0 z-10 bg-white border-b shadow-sm transition-all" id="projects-section">
                <div className="container mx-auto px-4 md:px-8 py-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => {
                                            setActiveFilter(category.id);
                                            setIsLoading(true);
                                            setTimeout(() => setIsLoading(false), 500);
                                        }}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 hover:scale-105
                                            ${activeFilter === category.id
                                                ? 'bg-[#dc9859] text-white shadow-md'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                                    >
                                        {category.icon}
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="relative w-full md:w-64">
                            <input
                                type="text"
                                placeholder={t.projects.searchPlaceholder}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#dc9859]/30 focus:border-[#dc9859] transition-all"
                            />
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="container mx-auto px-4 md:px-8 py-16">
                {/* Featured Project */}
                {!isLoading && activeFilter === 'all' && currentPage === 1 && searchTerm === '' && (
                    <AnimatedSection animation="fadeInUp" className="mb-16">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                            <h2 className="text-2xl font-bold text-gray-900">{t.projects.strategicProject}</h2>
                        </div>
                        
                        <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                            <div className="grid md:grid-cols-2 gap-0">
                                <div className="relative h-64 md:h-full overflow-hidden">
                                    <img
                                        src={carousel1}
                                        alt={t.projects.projectsData[0].title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-[#dc9859] text-white text-xs font-semibold rounded-full">
                                            {t.projects.featuredProject}
                                        </span>
                                    </div>
                                    <div className="absolute top-4 right-4">
                                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                                            {t.projects.underConstruction}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                <span>{projects[0].location}</span>
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" />
                                                <span>{projects[0].year}</span>
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-4 text-gray-900">{projects[0].title}</h3>
                                        <p className="text-gray-600 mb-6 leading-relaxed">
                                            {projects[0].description}
                                        </p>
                                        <ul className="space-y-3 mb-6">
                                            {projects[0].details.slice(0, 3).map((detail, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859] mt-2 flex-shrink-0" />
                                                    <span>{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {projects[0].highlights.map((highlight, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-[#dc9859]/10 text-[#dc9859] text-xs rounded-full font-medium">
                                                    {highlight}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <Link to="/projects/1" className="inline-flex items-center gap-2 text-[#dc9859] font-semibold hover:text-[#b37a47] transition-colors group">
                                        <span>{t.projects.viewFullDetails}</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                )}
                
                {/* Regular Projects Grid */}
                <AnimatedSection animation="fadeInUp" delay={0.2}>
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {activeFilter === 'all' ? t.projects.ourPortfolio :
                                 activeFilter === 'energy' ? `${t.projects.title} - ${t.projects.filterEnergy}` :
                                 activeFilter === 'supervision' ? `${t.projects.title} - ${t.projects.filterSupervision}` : t.projects.title}
                            </h2>
                        </div>
                        <div className="text-sm text-gray-500">
                            {filteredProjects.length} {t.projects.projectsFound}
                        </div>
                    </div>
                </AnimatedSection>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading ? (
                        renderSkeletons()
                    ) : currentProjects.length > 0 ? (
                        currentProjects.map((project, index) => (
                            <AnimatedSection key={project.id} animation="scaleIn" delay={index * 0.1}>
                                <Link to={`/projects/${project.id}`} className="block group">
                                    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col hover:-translate-y-2">
                                        <div className="relative h-64 overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                                                    <div className="flex items-center gap-2 text-white">
                                                        <MapPin className="w-4 h-4" />
                                                        <span className="text-sm">{project.location}</span>
                                                    </div>
                                                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs">
                                                        {project.category === 'energy' ? t.projects.filterEnergy :
                                                         project.category === 'supervision' ? t.projects.filterSupervision : ''}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1 bg-[#dc9859] text-white text-xs font-medium rounded-full">
                                                    {project.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-6 flex-grow flex flex-col">
                                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    {project.year}
                                                </span>
                                                {project.capacity && (
                                                    <span className="flex items-center gap-1">
                                                        <Zap className="w-4 h-4" />
                                                        {project.capacity}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 group-hover:text-[#dc9859] transition-colors line-clamp-2">
                                                {project.title}
                                            </h3>
                                            <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <ul className="space-y-2 mt-auto mb-4">
                                                {project.details.slice(0, 3).map((detail, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859] mt-2 flex-shrink-0" />
                                                        <span className="line-clamp-1">{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {project.highlights.slice(0, 2).map((highlight, idx) => (
                                                    <span key={idx} className="px-2 py-1 bg-[#dc9859]/10 text-[#dc9859] text-xs rounded-full">
                                                        {highlight}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="px-6 pb-6 pt-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[#dc9859] font-semibold text-sm group-hover:underline">
                                                    {t.projects.viewDetails}
                                                </span>
                                                <ArrowRight className="w-4 h-4 text-[#dc9859] group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </AnimatedSection>
                        ))
                    ) : (
                        <AnimatedSection animation="fadeInUp" className="col-span-full text-center py-12">
                            <div className="text-gray-400 mb-4">
                                <Search className="w-16 h-16 mx-auto mb-4" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-600 mb-2">{t.projects.noProjects}</h3>
                            <p className="text-gray-500">{t.projects.adjustFilters}</p>
                        </AnimatedSection>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <AnimatedSection animation="fadeInUp" delay={0.4} className="mt-16 flex justify-center items-center gap-2">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>

                        {[...Array(totalPages)].map((_, index) => (
                            <button
                                key={index}
                                onClick={() => paginate(index + 1)}
                                className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-all
                                    ${currentPage === index + 1
                                        ? 'bg-[#dc9859] text-white shadow-md scale-110'
                                        : 'bg-white border border-gray-200 hover:bg-gray-50 text-gray-700'}`}
                            >
                                {index + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </AnimatedSection>
                )}
            </div>

            {/* CTA Section */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={banner} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
                </div>
                
                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <AnimatedSection animation="fadeInUp" className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            {t.projects.ctaTitle}
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            {t.projects.ctaDescription}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate("/contact")}
                                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    {t.projects.contactUs}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button
                                onClick={() => navigate("/about")}
                                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                            >
                                {t.projects.discoverProjects}
                            </button>
                        </div>
                    </AnimatedSection>
                </div>
                
                {/* Decoração */}
                <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full hidden md:block"></div>
                <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full hidden md:block"></div>
            </section>

            <style jsx>{`
                /* Line clamp utilities */
                .line-clamp-1 {
                    display: -webkit-box;
                    -webkit-line-clamp: 1;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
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
                
                /* Custom scrollbar */
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    )
}

export default Projects;