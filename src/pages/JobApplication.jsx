import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Upload,
    Building2,
    MapPin,
    Clock,
    ChevronRight,
    User,
    FileText,
    Send,
    CheckCircle,
    Briefcase,
    GraduationCap,
    Calendar,
    Download
} from 'lucide-react';

// Import your image - you'll need to replace this with the actual import
import sustentability from '../assets/pen-4969580_1920.jpg';

const JobApplication = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        // Informações Pessoais
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',

        // Formação
        education: '',
        institution: '',
        graduationYear: '',
        additionalCourses: '',

        // Experiência
        currentCompany: '',
        currentPosition: '',
        experienceYears: '',
        keyAchievements: '',

        // Documentos
        resume: null,
        coverLetter: '',
        certificates: null,

        // Informações Adicionais
        availability: '',
        expectedSalary: '',
        additionalInfo: ''
    });

    // Dados simulados da vaga
    const jobsData = [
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

    // Find the job that matches the ID from the URL parameter
    const jobData = jobsData.find(job => job.id === parseInt(id)) || {
        id: 0,
        title: "Vaga não encontrada",
        department: "N/A",
        location: "N/A",
        type: "N/A",
        category: "N/A",
        image: sustentability,
        posted: "N/A",
        description: "Esta vaga não foi encontrada ou não está mais disponível.",
        requirements: ["N/A"],
        responsibilities: []
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files && files.length > 0) {
            setFormData(prev => ({
                ...prev,
                [name]: files[0]
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simular envio do formulário
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setIsSubmitted(true);
            setIsLoading(false);
        }, 1500);
    };

    const steps = [
        { id: 1, name: 'Informações Pessoais', icon: User },
        { id: 2, name: 'Qualificações', icon: GraduationCap },
        { id: 3, name: 'Documentos', icon: FileText },
        { id: 4, name: 'Finalizar', icon: CheckCircle }
    ];

    // If no job found, display an error message
    if (jobData.id === 0 && !isSubmitted) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
                    <div className="w-16 h-16 mx-auto mb-4 text-red-500">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold mb-4">Vaga não encontrada</h2>
                    <p className="text-gray-600 mb-6">
                        Esta vaga não está disponível ou não existe. Por favor, verifique o link e tente novamente.
                    </p>
                    <Link
                        to="/JobListings"
                        className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#673d1d] transition-colors inline-flex items-center gap-2"
                    >
                        <span>Ver todas as vagas</span>
                        <Briefcase className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section - Enhanced */}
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
                                Oportunidade de Carreira
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                Inscrição para <span className="text-[#dc9859]">Vaga</span>
                            </h1>
                            <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                Faça parte do nosso time e contribua para o desenvolvimento de Angola
                            </p>
                        </div>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full animate-pulse hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full hidden md:block"></div>
            </div>

            {/* Job Info & Progress Steps - Enhanced */}
            <div className="bg-white shadow-md border-b border-gray-100 relative z-10">
                <div className="container mx-auto px-4 md:px-8 py-8">
                    <Link
                        to="/JobListings"
                        className="inline-flex items-center text-gray-600 hover:text-[#dc9859] transition-colors mb-6 group"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Voltar para Vagas
                    </Link>

                    {isSubmitted ? (
                        <div className="flex flex-col justify-center items-center text-center my-6">
                            <h1 className="text-3xl font-bold mb-4">Candidatura Enviada</h1>
                            <div className="text-gray-600 max-w-2xl">
                                Sua candidatura para a vaga de <span className="font-medium text-[#673d1d]">{jobData.title}</span> foi enviada com sucesso.
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex flex-col justify-center items-center text-center mb-8">
                                <div className="mb-4">
                                    <span className="inline-block px-3 py-1 bg-[#dc9859]/10 text-[#dc9859] text-sm rounded-full">
                                        {jobData.posted}
                                    </span>
                                </div>
                                <h1 className="text-3xl font-bold mb-4">Candidatura para {jobData.title}</h1>
                                <div className="flex flex-wrap justify-center gap-4 text-gray-600">
                                    <span className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg">
                                        <Building2 className="w-4 h-4 text-[#dc9859]" />
                                        {jobData.department}
                                    </span>
                                    <span className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg">
                                        <MapPin className="w-4 h-4 text-[#dc9859]" />
                                        {jobData.location}
                                    </span>
                                    <span className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg">
                                        <Clock className="w-4 h-4 text-[#dc9859]" />
                                        {jobData.type}
                                    </span>
                                </div>
                            </div>

                            {/* Progress Steps - Enhanced */}
                            <div className="mt-12 mb-4 relative">
                                <div className="overflow-hidden mb-8">
                                    <div className="flex justify-between max-w-3xl mx-auto relative">
                                        {/* Progress bar background */}
                                        <div className="absolute top-5 h-1 w-full bg-gray-200 z-0"></div>

                                        {/* Active progress bar */}
                                        <div
                                            className="absolute top-5 h-1 bg-[#dc9859] z-0 transition-all duration-300"
                                            style={{ width: `${(step - 1) / (steps.length - 1) * 100}%` }}
                                        ></div>

                                        {/* Step markers */}
                                        {steps.map((s, index) => (
                                            <div key={s.id} className="relative flex flex-col items-center z-10">
                                                <div
                                                    className={`w-11 h-11 rounded-full flex items-center justify-center ${step > s.id
                                                            ? 'bg-[#dc9859] text-white shadow-md shadow-[#dc9859]/30'
                                                            : step === s.id
                                                                ? 'bg-[#673d1d] text-white shadow-md'
                                                                : 'bg-white text-gray-400 border-2 border-gray-200'
                                                        } transition-all duration-300`}
                                                >
                                                    {step > s.id ? (
                                                        <CheckCircle className="w-6 h-6" />
                                                    ) : (
                                                        <s.icon className="w-5 h-5" />
                                                    )}
                                                </div>
                                                <span className={`mt-2 text-sm font-medium ${step >= s.id ? 'text-gray-800' : 'text-gray-400'
                                                    }`}>
                                                    {s.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Form Content - Enhanced */}
            <div className="container mx-auto px-4 md:px-8 py-12 relative">
                {/* Decorative elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5 z-0"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5 z-0"></div>

                <div className="max-w-3xl mx-auto relative z-10">
                    {isSubmitted ? (
                        <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-100">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Candidatura Enviada com Sucesso!</h2>
                            <p className="text-gray-600 mb-8">
                                Obrigado por se candidatar à vaga de {jobData.title}. Nossa equipa de recrutamento analisará seu perfil e entrará em contacto em breve.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/JobListings"
                                    className="px-6 py-3 bg-[#673d1d] text-white rounded-lg hover:bg-[#dc9859] transition-colors flex items-center justify-center gap-2 group"
                                >
                                    <span>Ver outras vagas</span>
                                    <Briefcase className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                </Link>
                                <button
                                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                                >
                                    <span>Imprimir comprovante</span>
                                    <Download className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Step 1: Informações Pessoais */}
                            {step === 1 && (
                                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-bold">Informações Pessoais</h2>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Nome <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                placeholder="Seu nome"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Sobrenome <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                placeholder="Seu sobrenome"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                placeholder="seu.email@exemplo.com"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Telefone <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                placeholder="+244 XXX XXX XXX"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Endereço <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                placeholder="Rua, número, bairro"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Cidade <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                placeholder="Sua cidade"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Qualificações */}
                            {step === 2 && (
                                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center text-white shadow-md">
                                            <GraduationCap className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-bold">Formação e Experiência</h2>
                                    </div>

                                    <div className="space-y-8">
                                        <div>
                                            <h3 className="text-lg font-semibold mb-4 text-gray-800">Formação Acadêmica</h3>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Nível de Educação <span className="text-red-500">*</span>
                                                    </label>
                                                    <select
                                                        name="education"
                                                        value={formData.education}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                        required
                                                    >
                                                        <option value="">Selecione...</option>
                                                        <option value="ensino_medio">Ensino Médio</option>
                                                        <option value="tecnico">Técnico</option>
                                                        <option value="graduacao">Graduação</option>
                                                        <option value="pos_graduacao">Pós-Graduação</option>
                                                        <option value="mestrado">Mestrado</option>
                                                        <option value="doutorado">Doutorado</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Instituição <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="institution"
                                                        value={formData.institution}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                        placeholder="Nome da instituição"
                                                        required
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Ano de Graduação <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        type="number"
                                                        name="graduationYear"
                                                        value={formData.graduationYear}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                        placeholder="Ex: 2020"
                                                        min="1970"
                                                        max="2025"
                                                        required
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Cursos Adicionais
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="additionalCourses"
                                                        value={formData.additionalCourses}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                        placeholder="Cursos relevantes para a vaga"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-semibold mb-4 text-gray-800">Experiência Profissional</h3>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Empresa Atual/Anterior
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="currentCompany"
                                                        value={formData.currentCompany}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                        placeholder="Nome da empresa"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Cargo
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="currentPosition"
                                                        value={formData.currentPosition}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                        placeholder="Seu cargo"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Anos de Experiência
                                                    </label>
                                                    <select
                                                        name="experienceYears"
                                                        value={formData.experienceYears}
                                                        onChange={handleInputChange}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                    >
                                                        <option value="">Selecione...</option>
                                                        <option value="0-1">Menos de 1 ano</option>
                                                        <option value="1-3">1-3 anos</option>
                                                        <option value="3-5">3-5 anos</option>
                                                        <option value="5-10">5-10 anos</option>
                                                        <option value="10+">Mais de 10 anos</option>
                                                    </select>
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                                        Principais Realizações
                                                    </label>
                                                    <textarea
                                                        name="keyAchievements"
                                                        value={formData.keyAchievements}
                                                        onChange={handleInputChange}
                                                        rows={3}
                                                        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none"
                                                        placeholder="Descreva suas principais realizações profissionais relevantes para esta vaga"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Documentos */}
                            {step === 3 && (
                                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-md">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-bold">Documentos</h2>
                                    </div>

                                    <div className="space-y-8">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Currículo (PDF) <span className="text-red-500">*</span>
                                            </label>
                                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#dc9859]/50 transition-colors bg-gray-50">
                                                <div className="space-y-2 text-center">
                                                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                                    <div className="flex text-sm text-gray-600">
                                                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#dc9859] hover:text-[#673d1d] transition-colors focus-within:outline-none">
                                                            <span>Upload do arquivo</span>
                                                            <input
                                                                type="file"
                                                                name="resume"
                                                                onChange={handleFileChange}
                                                                className="sr-only"
                                                                accept=".pdf,.doc,.docx"
                                                                required={!formData.resume}
                                                            />
                                                        </label>
                                                        <p className="pl-1">ou arraste e solte aqui</p>
                                                    </div>
                                                    <p className="text-xs text-gray-500">PDF, DOC até 10MB</p>
                                                    {formData.resume && (
                                                        <div className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                                            {formData.resume.name}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Carta de Apresentação
                                            </label>
                                            <textarea
                                                name="coverLetter"
                                                value={formData.coverLetter}
                                                onChange={handleInputChange}
                                                rows={5}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none"
                                                placeholder="Conte-nos por que você seria ideal para esta posição..."
                                            />
                                            <p className="text-xs text-gray-500 mt-1">
                                                Uma boa carta de apresentação destaca suas habilidades mais relevantes e explica por que você está interessado nesta vaga específica.
                                            </p>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Certificados (Opcional)
                                            </label>
                                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#dc9859]/50 transition-colors bg-gray-50">
                                                <div className="space-y-2 text-center">
                                                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                                    <div className="flex text-sm text-gray-600">
                                                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#dc9859] hover:text-[#673d1d] transition-colors focus-within:outline-none">
                                                            <span>Upload dos arquivos</span>
                                                            <input
                                                                type="file"
                                                                name="certificates"
                                                                onChange={handleFileChange}
                                                                className="sr-only"
                                                                multiple
                                                                accept=".pdf,.doc,.docx,.jpg,.png"
                                                            />
                                                        </label>
                                                        <p className="pl-1">ou arraste e solte aqui</p>
                                                    </div>
                                                    <p className="text-xs text-gray-500">PDF, DOC, JPG até 10MB cada</p>
                                                    {formData.certificates && (
                                                        <div className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                                            {formData.certificates.name}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Informações Adicionais */}
                            {step === 4 && (
                                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white shadow-md">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-2xl font-bold">Informações Finais</h2>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Disponibilidade para início
                                                </label>
                                                <select
                                                    name="availability"
                                                    value={formData.availability}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                >
                                                    <option value="">Selecione...</option>
                                                    <option value="imediato">Imediato</option>
                                                    <option value="15dias">15 dias</option>
                                                    <option value="30dias">30 dias</option>
                                                    <option value="60dias">60 dias ou mais</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Pretensão salarial
                                                </label>
                                                <input
                                                    type="text"
                                                    name="expectedSalary"
                                                    value={formData.expectedSalary}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                                                    placeholder="Ex: 250.000 AKZ"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Informações Adicionais
                                            </label>
                                            <textarea
                                                name="additionalInfo"
                                                value={formData.additionalInfo}
                                                onChange={handleInputChange}
                                                rows={4}
                                                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none"
                                                placeholder="Compartilhe informações adicionais que considere relevantes para sua candidatura..."
                                            />
                                        </div>

                                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                            <h3 className="text-md font-semibold text-blue-800 mb-2 flex items-center gap-2">
                                                <Calendar className="w-5 h-5" />
                                                Próximos Passos
                                            </h3>
                                            <p className="text-blue-700 text-sm">
                                                Após o envio da sua candidatura, nossa equipa de recrutamento analisará seu perfil e entrará em contacto por e-mail ou telefone em até 15 dias úteis para informar sobre as próximas etapas do processo seletivo.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Job Info Summary - New section */}
                            {step >= 2 && step <= 4 && (
                                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold">Detalhes da Vaga</h3>
                                        <Link
                                            to={`/JobListings`}
                                            className="text-[#dc9859] hover:text-[#673d1d] transition-colors text-sm flex items-center gap-1"
                                        >
                                            Ver vaga completa
                                            <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-500 mb-2">Requisitos</h4>
                                            <ul className="space-y-2">
                                                {jobData.requirements.slice(0, 3).map((req, index) => (
                                                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                                        <div className="w-4 h-4 rounded-full bg-[#dc9859]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859]"></div>
                                                        </div>
                                                        {req}
                                                    </li>
                                                ))}
                                                {jobData.requirements.length > 3 && (
                                                    <li className="text-sm text-[#dc9859]">+ {jobData.requirements.length - 3} outros requisitos</li>
                                                )}
                                            </ul>
                                        </div>

                                        {jobData.responsibilities && jobData.responsibilities.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-500 mb-2">Responsabilidades</h4>
                                                <ul className="space-y-2">
                                                    {jobData.responsibilities.slice(0, 2).map((resp, index) => (
                                                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                                                            <div className="w-4 h-4 rounded-full bg-[#dc9859]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                                <div className="w-1.5 h-1.5 rounded-full bg-[#dc9859]"></div>
                                                            </div>
                                                            {resp}
                                                        </li>
                                                    ))}
                                                    {jobData.responsibilities.length > 2 && (
                                                        <li className="text-sm text-[#dc9859]">+ {jobData.responsibilities.length - 2} outras responsabilidades</li>
                                                    )}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Navigation Buttons */}
                            <div className="flex justify-between items-center">
                                <button
                                    type="button"
                                    onClick={() => setStep(step - 1)}
                                    className={`px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 ${step === 1 ? 'invisible' : ''
                                        }`}
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                    Anterior
                                </button>

                                {step < 4 ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(step + 1)}
                                        className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2 group"
                                    >
                                        Próximo
                                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="px-8 py-3 bg-[#673d1d] text-white rounded-lg hover:bg-[#dc9859] transition-colors flex items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="animate-pulse">Enviando...</span>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            </>
                                        ) : (
                                            <>
                                                Enviar Candidatura
                                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* Requirements Section - Enhanced */}
            {!isSubmitted && (
                <div className="container mx-auto px-4 md:px-8 py-12">
                    <div className="max-w-3xl mx-auto bg-[#673d1d] rounded-xl overflow-hidden shadow-xl relative">
                        <div className="absolute inset-0 bg-black/50 z-0"></div>
                        <img src={sustentability} alt="Background" className="w-full h-full object-cover absolute inset-0 mix-blend-overlay opacity-40" />

                        <div className="p-8 relative z-10">
                            <h2 className="text-2xl font-bold mb-6 text-white">Por que trabalhar conosco?</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                        <h3 className="text-lg font-medium text-white mb-2">Crescimento Profissional</h3>
                                        <p className="text-white/90 text-sm">
                                            Oportunidades de desenvolvimento e crescimento na carreira em projectos desafiadores.
                                        </p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                        <h3 className="text-lg font-medium text-white mb-2">Projectos Inovadores</h3>
                                        <p className="text-white/90 text-sm">
                                            Participação em grandes projectos que contribuem para o desenvolvimento de Angola.
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                        <h3 className="text-lg font-medium text-white mb-2">Ambiente Colaborativo</h3>
                                        <p className="text-white/90 text-sm">
                                            Cultura de trabalho em equipa e colaboração entre profissionais de diversas áreas.
                                        </p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                        <h3 className="text-lg font-medium text-white mb-2">Reconhecimento</h3>
                                        <p className="text-white/90 text-sm">
                                            Valorizamos nossos colaboradores e reconhecemos suas contribuições para o sucesso da empresa.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobApplication;