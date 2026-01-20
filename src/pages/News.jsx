import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, ArrowRight, ArrowLeft, Clock, Tag, BellRing, Eye, MessageCircle, BookOpen, TrendingUp, ChevronRight, Newspaper, Play, Share2, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import Barragem from '../assets/Barragem/DJI_0212.jpg';
import MineaImg from "../assets/MINEA/CAPA 11º CONSELHO CONSULTIVO.jpg"                                                                                                                                                                                                                                                                                                                                                                                          
import sustentability from '../assets/pen-4969580_1920.jpg'

const News = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const newsPerPage = 6;

    // Função para simular navegação
    const handleNewsClick = (newsId) => {
        navigate(`/news/${newsId}`)
    };

    const handleNavigateToPage = (page) => {
        // console.log(`Navegando para ${page}`);
    };

    // Simulação de carregamento
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);                                                                                                                                   
    }, []);

    const categories = [
        { id: 'all', name: 'Todas', icon: <Eye className="w-4 h-4" />, color: 'from-gray-600 to-gray-800' },
        { id: 'projects', name: 'Projectos', icon: <BookOpen className="w-4 h-4" />, color: 'from-blue-600 to-blue-800' },
        { id: 'company', name: 'Empresa', icon: <BellRing className="w-4 h-4" />, color: 'from-green-600 to-green-800' },
        { id: 'events', name: 'Eventos', icon: <Calendar className="w-4 h-4" />, color: 'from-purple-600 to-purple-800' },
        { id: 'sustainability', name: 'Sustentabilidade', icon: <Tag className="w-4 h-4" />, color: 'from-emerald-600 to-emerald-800' }
    ];

    // Nova notícia em destaque
    const featuredNews = {
        id: 1,
        title: '11º CONSELHO CONSULTIVO DO MINEA',
        category: 'events',
        date: '25 Fev 2025',
        readTime: '6 min',
        image: MineaImg,
        excerpt: 'A COPIA Group of Companies participou do 11º Conselho Consultivo do Ministério de Energia e Águas (MINEA), realizado na cidade do Soyo, representando o sector privado angolano que contribui para o desenvolvimento do sector energético nacional.',
        author: 'COPIA Group',
        views: '2.1k',
        isBreaking: true
    };

    // Notícias populares
    const popularNews = [
        {
            id: 8,
            title: 'Consórcio AIBC lidera fiscalização de Caculo Cabaça',
            date: '18 Mar 2024',
            views: '1.2k',
            category: 'projects'
        },
        {
            id: 9,
            title: 'Visita Presidencial ao Projecto Caculo Cabaça',
            date: '10 Mar 2024',
            views: '857',
            category: 'events'
        },
        {
            id: 10,
            title: 'Controle de Qualidade em Campanhas Sísmicas',
            date: '5 Mar 2024',
            views: '723',
            category: 'projects'
        }
    ];

    const news = [
        {
            id: 2,
            title: 'Aproveitamento Hidroelétrico de Caculo Cabaça Avança com Sucesso',
            category: 'projects',
            date: '15 Mar 2024',
            readTime: '5 min',
            image: Barragem,
            excerpt: 'O Projecto Caculo Cabaça continua avançando com sucesso. A COPIA Group Companies lidera o consórcio AIBC de fiscalização desta que será uma das maiores centrais hidroelétricas de Angola, com 2.172 MW de capacidade instalada.',
            author: 'Equipa Técnica',
            views: '3.2k'
        },
        {
            id: 3,
            title: 'Pacto de Estabilidade para o Setor Energético',
            category: 'projects',
            date: '10 Mar 2024',
            readTime: '4 min',
            image: sustentability,
            excerpt: 'COPIA Group testemunhou com o Ministro das Energias e Águas a assinatura de acordo de pacto de estabilidade, fortalecendo o compromisso com o desenvolvimento do setor energético nacional.',
            author: 'Redação CGC',
            views: '1.8k'
        },
    ];

    // Filtering news
    const filteredNews = activeFilter === 'all'
        ? news.filter(item => 
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : news.filter(item => 
            item.category === activeFilter &&
            (item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
        );

    // Pagination logic
    const indexOfLastNews = currentPage * newsPerPage;
    const indexOfFirstNews = indexOfLastNews - newsPerPage;
    const currentNews = filteredNews.slice(indexOfFirstNews, indexOfLastNews);
    const totalPages = Math.ceil(filteredNews.length / newsPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 500);
    };

    // Skeleton loader
    const NewsCardSkeleton = () => (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
            <div className="h-56 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer bg-[length:400%_100%]"></div>
            <div className="p-6">
                <div className="flex gap-3 mb-4">
                    <div className="h-3 bg-gray-300 rounded-full w-20"></div>
                    <div className="h-3 bg-gray-300 rounded-full w-16"></div>
                </div>
                <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>
                <div className="space-y-2 mb-4">
                    <div className="h-4 bg-gray-300 rounded w-full"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                </div>
                <div className="h-4 bg-gray-300 rounded w-1/4"></div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src={Barragem} 
                        alt="Barragem Caculo Cabaça" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#673d1d]/70 via-[#8B5A2B]/60 to-[#dc9859]/70"></div>
                    <div className="absolute inset-0 bg-black/50"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-20 left-20 w-2 h-2 bg-[#dc9859] rounded-full animate-ping opacity-75"></div>
                <div className="absolute top-40 right-32 w-1 h-1 bg-white rounded-full animate-pulse"></div>
                <div className="absolute bottom-32 left-16 w-3 h-3 border border-[#dc9859]/50 rounded-full animate-spin"></div>

                {/* Content */}
                <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20">
                        <div className="w-2 h-2 bg-[#dc9859] rounded-full animate-pulse"></div>
                        Centro de Notícias COPIA
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none tracking-tight">
                        Notícias &
                        <span className="block text-transparent bg-gradient-to-r from-[#dc9859] via-[#f4c890] to-[#dc9859] bg-clip-text">
                            Atualizações
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
                        Mantenha-se informado sobre os projectos que estão transformando o futuro energético de Angola
                    </p>

                    
                </div>

               
            </section>

            {/* Navigation Filters */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => {
                                        setActiveFilter(category.id);
                                        setCurrentPage(1);
                                        setIsLoading(true);
                                        setTimeout(() => setIsLoading(false), 500);
                                    }}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                                        activeFilter === category.id
                                            ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
                                    }`}
                                >
                                    {category.icon}
                                    {category.name}
                                </button>
                            ))}
                        </div>
                        
                        <div className="hidden md:flex items-center gap-3 text-sm text-gray-500">
                            <Newspaper className="w-4 h-4" />
                            <span className="font-medium">{filteredNews.length} artigos</span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Content Area */}
                    <div className="lg:col-span-2 space-y-16">
                        {/* Featured Article */}
                        <article className="group cursor-pointer" onClick={() => handleNewsClick(featuredNews.id)}>
                            <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="relative">
                                    <div className="aspect-[16/9] overflow-hidden">
                                        <img
                                            src={featuredNews.image}
                                            alt={featuredNews.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    
                                    {/* Breaking Badge */}
                                    {featuredNews.isBreaking && (
                                        <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full text-sm font-bold">
                                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                            BREAKING
                                        </div>
                                    )}
                                    
                                    {/* Category */}
                                    <div className="absolute top-6 right-6 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800">
                                        {categories.find(cat => cat.id === featuredNews.category)?.name}
                                    </div>

                                    {/* Play Button for Video Content */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Play className="w-8 h-8 text-white ml-1" />
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 md:p-10">
                                    {/* Meta Info */}
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                                        <span className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            {featuredNews.date}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            {featuredNews.readTime} leitura
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Eye className="w-4 h-4" />
                                            {featuredNews.views} visualizações
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight group-hover:text-[#dc9859] transition-colors">
                                        {featuredNews.title}
                                    </h2>

                                    {/* Excerpt */}
                                    <p className="text-gray-600 text-lg leading-relaxed mb-6 line-clamp-3">
                                        {featuredNews.excerpt}
                                    </p>

                                    {/* CTA */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-[#dc9859] font-bold group-hover:gap-4 transition-all">
                                            Ler artigo completo
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                        
                                        <div className="flex items-center gap-3">
                                            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                                                <Share2 className="w-5 h-5 text-gray-400" />
                                            </button>
                                            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                                                <Bookmark className="w-5 h-5 text-gray-400" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>

                        {/* Articles Grid */}
                        <section>
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-2xl font-black text-gray-900">
                                        {activeFilter === 'all' ? 'Últimas Notícias' : `Categoria: ${categories.find(c => c.id === activeFilter)?.name}`}
                                    </h3>
                                    <p className="text-gray-600 mt-1">Descubra as novidades mais recentes</p>
                                </div>
                                
                                {searchQuery && (
                                    <div className="text-sm text-gray-500">
                                        Resultados para "<span className="font-semibold">{searchQuery}</span>"
                                    </div>
                                )}
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                {isLoading ? (
                                    Array(4).fill(0).map((_, index) => <NewsCardSkeleton key={index} />)
                                ) : currentNews.length > 0 ? (
                                    currentNews.map((article) => (
                                        <article
                                            key={article.id}
                                            className="group cursor-pointer"
                                            onClick={() => handleNewsClick(article.id)}
                                        >
                                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                                <div className="relative">
                                                    <div className="aspect-[16/10] overflow-hidden">
                                                        <img
                                                            src={article.image}
                                                            alt={article.title}
                                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                        />
                                                    </div>
                                                    
                                                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold">
                                                        {categories.find(cat => cat.id === article.category)?.name}
                                                    </div>
                                                </div>

                                                <div className="p-6">
                                                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" />
                                                            {article.date}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="w-3 h-3" />
                                                            {article.readTime} leitura
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Eye className="w-3 h-3" />
                                                            {article.views}
                                                        </span>
                                                    </div>

                                                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-[#dc9859] transition-colors line-clamp-2">
                                                        {article.title}
                                                    </h3>

                                                    <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                                                        {article.excerpt}
                                                    </p>

                                                    <div className="flex items-center gap-2 text-[#dc9859] font-semibold text-sm group-hover:gap-3 transition-all">
                                                        Continuar lendo
                                                        <ArrowRight className="w-4 h-4" />
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <div className="col-span-2 text-center py-16">
                                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Search className="w-8 h-8 text-gray-400" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhum resultado encontrado</h3>
                                        <p className="text-gray-600">Tente ajustar sua busca ou filtros</p>
                                    </div>
                                )}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && !isLoading && (
                                <div className="flex justify-center items-center gap-2 mt-12">
                                    <button
                                        onClick={() => paginate(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="p-3 rounded-xl bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        <ArrowLeft className="w-5 h-5" />
                                    </button>

                                    {[...Array(totalPages)].map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => paginate(index + 1)}
                                            className={`w-10 h-10 rounded-xl font-semibold transition-all ${
                                                currentPage === index + 1
                                                    ? 'bg-[#dc9859] text-white'
                                                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                                            }`}
                                        >
                                            {index + 1}
                                        </button>
                                    ))}

                                    <button
                                        onClick={() => paginate(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="p-3 rounded-xl bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        {/* Newsletter */}
                        <div className="bg-gradient-to-br from-[#673d1d] to-[#dc9859] rounded-2xl p-8 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                        <BellRing className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Newsletter</h4>
                                        <p className="text-white/80 text-sm">Receba actualizações</p>
                                    </div>
                                </div>
                                
                                <p className="text-white/90 text-sm mb-6 leading-relaxed">
                                    Mantenha-se informado com as últimas novidades da COPIA Group
                                </p>
                                
                                <div className="space-y-3">
                                    <input
                                        type="email"
                                        placeholder="seu@email.com"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                                    />
                                    <button className="w-full bg-white text-[#673d1d] font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors">
                                        Inscrever-se
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Popular Articles */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-[#dc9859]" />
                                Mais Populares
                            </h4>
                            
                            <div className="space-y-4">
                                {popularNews.map((article, index) => (
                                    <div
                                        key={article.id}
                                        className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group"
                                        onClick={() => handleNewsClick(article.id)}
                                    >
                                        <div className="w-8 h-8 bg-[#dc9859] text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1">
                                            <h5 className="font-semibold text-sm text-gray-900 group-hover:text-[#dc9859] transition-colors line-clamp-2 mb-1">
                                                {article.title}
                                            </h5>
                                            <div className="flex items-center gap-3 text-xs text-gray-500">
                                                <span>{article.date}</span>
                                                <span>{article.views} views</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h4 className="font-bold text-lg mb-6">Categorias</h4>
                            
                            <div className="space-y-2">
                                {categories.filter(cat => cat.id !== 'all').map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => {
                                            setActiveFilter(category.id);
                                            setCurrentPage(1);
                                        }}
                                        className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-left ${
                                            activeFilter === category.id
                                                ? 'bg-[#dc9859]/10 text-[#dc9859]'
                                                : 'hover:bg-gray-50 text-gray-700'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            {category.icon}
                                            <span className="font-medium">{category.name}</span>
                                        </div>
                                        <span className="text-sm bg-gray-100 px-2 py-1 rounded-lg">
                                            {news.filter(item => item.category === category.id).length}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Company Update */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-[#dc9859]/10 rounded-xl flex items-center justify-center">
                                    <MessageCircle className="w-6 h-6 text-[#dc9859]" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">COPIA Group</h4>
                                    <p className="text-sm text-gray-500">Empresa</p>
                                </div>
                            </div>
                            
                            <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                "Let's embrace the future together" - Comprometidos com o desenvolvimento sustentável através de projectos inovadores.
                            </p>
                            
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500">25 Fev 2025</span>
                                <button
                                    onClick={() => handleNavigateToPage("/about")}
                                    className="text-[#dc9859] font-medium hover:underline"
                                >
                                    Saiba mais
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-[#673d1d] to-[#dc9859] py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] bg-cover bg-center opacity-20"></div>
                <div className="absolute inset-0 bg-black/40"></div>
                
                <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Let's embrace the future together
                    </h2>
                    <p className="text-xl text-white/90 mb-10 leading-relaxed">
                        Acompanhe nossos projectos que estão transformando o cenário energético de Angola
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => handleNavigateToPage("/contact")}
                            className="px-8 py-4 bg-white text-[#673d1d] font-bold rounded-xl hover:bg-gray-100 transition-all hover:scale-105"
                        >
                            Entre em Contacto
                        </button>
                        <button
                            onClick={() => handleNavigateToPage("/projects")}
                            className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all hover:scale-105"
                        >
                            Nossos Projectos
                        </button>
                    </div>
                </div>
            </section>

            <style jsx>{`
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
                
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                
                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
                
                .animate-shimmer {
                    animation: shimmer 2s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default News;