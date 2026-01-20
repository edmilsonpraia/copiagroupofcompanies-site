import React, { useState } from 'react';
import { 
    Search, 
    Filter, 
    MapPin, 
    Building2, 
    Clock, 
    ArrowRight, 
    ArrowLeft, 
    Send,
    CheckCircle,
    ChevronRight,
    Briefcase,
    Users,
    FileText
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import sustentability from '../assets/pen-4969580_1920.jpg';

const JobListings = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const jobsPerPage = 6;
    const navigate = useNavigate();

    const categories = [
        { id: 'all', name: 'Todas' },
        { id: 'engineering', name: 'Engenharia' },
        { id: 'technical', name: 'Técnico' },
        { id: 'administrative', name: 'Administrativo' }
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
                    description: 'Responsável por prestar suporte técnico a usuários, manutenção de hardware e software, e garantir o bom funcionamento da infraestrutura de TI.',
                    requirements: [
                        'Formação em Informática, Redes ou áreas relacionadas',
                        'Conhecimento em manutenção de computadores e redes',
                        'Experiência com suporte a usuários',
                        'Boa comunicação e habilidades interpessoais'
                    ]
                }
    ];

    // Search and filter logic
    const filteredJobs = jobs
        .filter(job => activeFilter === 'all' ? true : job.category === activeFilter)
        .filter(job => {
            if (!searchTerm) return true;
            const term = searchTerm.toLowerCase();
            return (
                job.title.toLowerCase().includes(term) ||
                job.department.toLowerCase().includes(term) ||
                job.location.toLowerCase().includes(term) ||
                job.description.toLowerCase().includes(term)
            );
        });

    // Pagination logic
    const indexOfLastJob = currentPage * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Function to handle job application navigation
    const handleApplyClick = (jobId) => {
        navigate(`/JobApplication/${jobId}`);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section - Enhanced with Contact styling */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={sustentability}
                        alt="Carreiras CGC"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="max-w-3xl">
                            <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                                Oportunidades de Carreira
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                Vagas <span className="text-[#dc9859]">Disponíveis</span>
                            </h1>
                            <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                Faça parte do nosso time e contribua para o desenvolvimento de Angola com seus talentos e habilidades
                            </p>
                            <div className="flex items-center gap-4">
                                <a 
                                    href="#job-listings" 
                                    className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2 group"
                                >
                                    <span>Ver Oportunidades</span>
                                    <Briefcase className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full animate-pulse hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full hidden md:block"></div>
            </div>

           

            {/* Filters Section - Improved */}
            <div className="bg-white shadow-md border-t border-b border-gray-100" id="job-listings">
                <div className="container mx-auto px-4 md:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="w-full md:w-auto">
                            <div className="text-lg font-medium text-gray-800 mb-3 flex items-center gap-2">
                                <Filter className="w-5 h-5 text-[#dc9859]" />
                                Filtrar por categoria
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => {
                                            setActiveFilter(category.id);
                                            setCurrentPage(1);
                                        }}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                                            ${activeFilter === category.id 
                                                ? 'bg-[#dc9859] text-white shadow-md' 
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                                    >
                                        {category.name}
                                        {activeFilter === category.id && (
                                            <span className="ml-2 w-2 h-2 inline-block bg-white rounded-full"></span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="relative w-full md:w-auto">
                            <div className="text-lg font-medium text-gray-800 mb-3 flex items-center gap-2">
                                <Search className="w-5 h-5 text-[#dc9859]" />
                                Buscar vagas
                            </div>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Buscar por título, departamento, local..."
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className="pl-10 pr-4 py-3 border rounded-lg w-full md:w-80 focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                />
                                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                                {searchTerm && (
                                    <button 
                                        onClick={() => setSearchTerm('')}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Jobs List - Enhanced */}
            <div className="container mx-auto px-4 md:px-8 py-12 relative">
                {/* Decorative elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5 z-0"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5 z-0"></div>
                
                <div className="relative z-10">
                    {filteredJobs.length > 0 ? (
                        <>
                            <div className="text-center mb-12">
                                <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                                    <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                                    <span className="text-sm font-medium text-[#dc9859]">
                                        {filteredJobs.length} {filteredJobs.length === 1 ? 'vaga encontrada' : 'vagas encontradas'}
                                    </span>
                                    <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                                </div>
                                <h2 className="text-3xl font-bold mb-4">Encontre a Vaga Ideal para Você</h2>
                                <p className="text-gray-600 max-w-2xl mx-auto">
                                    Explore nossas oportunidades de trabalho e dê o próximo passo em sua carreira profissional
                                </p>
                            </div>

                            <div className="space-y-8">
                                {currentJobs.map((job) => (
                                    <div 
                                        key={job.id} 
                                        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 group overflow-hidden"
                                    >
                                        <div className="p-6 md:p-8">
                                            <div className="flex flex-col md:flex-row justify-between gap-6">
                                                <div className="flex-1">
                                                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                                        <h3 className="text-xl font-bold group-hover:text-[#dc9859] transition-colors">
                                                            {job.title}
                                                        </h3>
                                                        <span className="px-3 py-1 bg-[#dc9859]/10 text-[#dc9859] text-sm rounded-full w-fit">
                                                            {job.posted}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                                                        <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                                                            <Building2 className="w-4 h-4 text-[#dc9859]" />
                                                            {job.department}
                                                        </span>
                                                        <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                                                            <MapPin className="w-4 h-4 text-[#dc9859]" />
                                                            {job.location}
                                                        </span>
                                                        <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-lg">
                                                            <Clock className="w-4 h-4 text-[#dc9859]" />
                                                            {job.type}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-700 mb-6 leading-relaxed">{job.description}</p>
                                                    <div className="space-y-3">
                                                        <h4 className="font-medium text-gray-800">Requisitos:</h4>
                                                        <div className="grid md:grid-cols-2 gap-3">
                                                            {job.requirements.map((req, index) => (
                                                                <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                                    <div className="w-4 h-4 rounded-full bg-[#dc9859]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859]"></div>
                                                                    </div>
                                                                    {req}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex flex-row md:flex-col justify-center items-center md:items-end gap-4">
                                                    {/* Updated with dynamic job ID */}
                                                    <Link 
                                                        to={`/JobApplication/${job.id}`}
                                                        className="px-6 py-3 bg-[#673d1d] text-white rounded-lg hover:bg-[#dc9859] transition-colors flex items-center gap-2 group/btn w-full md:w-auto text-center justify-center"
                                                    >
                                                        <span>Candidatar-se</span>
                                                        <Send className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                                    </Link>
                                                    
                                                    {/* Alternative using onClick with navigate function */}
                                                    {/* <button 
                                                        onClick={() => handleApplyClick(job.id)}
                                                        className="px-6 py-3 bg-[#673d1d] text-white rounded-lg hover:bg-[#dc9859] transition-colors flex items-center gap-2 group/btn w-full md:w-auto text-center justify-center"
                                                    >
                                                        <span>Candidatar-se</span>
                                                        <Send className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                                    </button> */}
                                                    
                                                    <Link 
                                                        to={`/careers/jobs/${job.id}`}
                                                        className="text-[#dc9859] font-medium hover:underline flex items-center gap-1 text-sm"
                                                    >
                                                        Ver detalhes
                                                        <ChevronRight className="w-4 h-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination - Enhanced */}
                            {totalPages > 1 && (
                                <div className="mt-12 flex justify-center items-center gap-4">
                                    <button
                                        onClick={() => paginate(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed shadow hover:shadow-md transition-all"
                                    >
                                        <ArrowLeft className="w-5 h-5" />
                                    </button>
                                    
                                    {[...Array(totalPages)].map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => paginate(index + 1)}
                                            className={`w-10 h-10 rounded-lg flex items-center justify-center font-medium transition-all
                                                ${currentPage === index + 1 
                                                    ? 'bg-[#673d1d] text-white shadow-md' 
                                                    : 'bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-700 shadow hover:shadow-md'}`}
                                        >
                                            {index + 1}
                                        </button>
                                    ))}
                                    
                                    <button
                                        onClick={() => paginate(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed shadow hover:shadow-md transition-all"
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-yellow-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Nenhuma vaga encontrada</h3>
                            <p className="text-gray-600 mb-6">Não encontramos vagas com os critérios selecionados. Tente ajustar seus filtros.</p>
                            <button 
                                onClick={() => {
                                    setActiveFilter('all');
                                    setSearchTerm('');
                                }}
                                className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors"
                            >
                                Limpar Filtros
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* CTA Section - Enhanced styling */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={sustentability} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
                </div>
                
                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                            <FileText className="w-8 h-8 text-[#dc9859]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Não encontrou a vaga ideal?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            Envie seu currículo para nosso banco de talentos e fique por dentro de novas oportunidades que surgirem
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button 
                                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    Cadastrar Currículo
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button 
                                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <Users className="w-4 h-4" />
                                    Sobre a empresa
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Decoração */}
                <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full hidden md:block"></div>
                <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full hidden md:block"></div>
            </section>
        </div>
    );
};

export default JobListings;