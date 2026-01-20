import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Calendar, Clock, Tag, Share2, Facebook, Twitter, Linkedin, 
  ArrowRight, X, ChevronLeft, ChevronRight, Camera, User, MessageCircle,
  Heart, Bookmark, Copy, PenSquare, Mail, Bell, Eye, ArrowUpRight, Users,
  MapPin, Target, Award, Building, Gift, HandHeart, Home, Shirt
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

// Imagens do projectos (você deve importar as imagens reais)
import project1Main from '../assets/Joshua/NOVA CAPA JOSHUA.jpg';
import project1Gallery1 from '../assets/Joshua/847A0477.jpg';
import project1Gallery2 from '../assets/Joshua/847A0396.jpg';

import project2Main from '../assets/Joshua/JoshuaRoupas.jpg';




// Componente do Modal de Imagem para a Galeria
const ImageModal = ({ isOpen, image, onClose, onNext, onPrev, totalImages, currentIndex }) => {
  const [isImageLoading, setIsImageLoading] = useState(true);
    
  useEffect(() => {
    if (isOpen) {
      setIsImageLoading(true);
    }
  }, [image, isOpen]);
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      {/* Overlay para fechar ao clicar fora da imagem */}
      <div 
        className="absolute inset-0 cursor-zoom-out" 
        onClick={onClose}
        aria-label="Fechar"
      ></div>
      
      {/* Botão de fechar */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10 bg-black/20 p-2 rounded-full backdrop-blur-sm"
        aria-label="Fechar"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navegação: Anterior */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 text-white hover:text-gray-300 transition-colors p-3 bg-black/20 rounded-full backdrop-blur-sm z-10 group"
        aria-label="Imagem anterior"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Container da Imagem */}
      <div className="w-full max-w-5xl max-h-full z-10 select-none relative">
        {isImageLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        <img
          src={image}
          alt="Visualização ampliada"
          className={`w-full h-auto max-h-[85vh] object-contain mx-auto transition-opacity duration-300 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setIsImageLoading(false)}
        />

        {/* Contador de imagens */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-sm text-sm font-medium">
          {currentIndex + 1} / {totalImages}
        </div>
      </div>

      {/* Navegação: Próximo */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 text-white hover:text-gray-300 transition-colors p-3 bg-black/20 rounded-full backdrop-blur-sm z-10 group"
        aria-label="Próxima imagem"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

const JoshuaDetail = ({ projectId }) => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [shareTooltip, setShareTooltip] = useState(false);
    
    // Simula a obtenção do ID da URL se não for passado como prop
    const getCurrentProjectId = () => {
        if (projectId) return projectId;
        
        // Simula a extração do ID da URL atual
        const currentPath = window.location.pathname;
        const matches = currentPath.match(/\/joshua\/(\d+)/);
        return matches ? matches[1] : "1";
    };
    
    const currentProjectId = getCurrentProjectId();
    
    // Simulação de carregamento
    useEffect(() => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, [currentProjectId]);
    
    // Estado para o modal de galeria
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    // Funções de navegação simuladas
    const handleNavigation = (path) => {
        navigate(`${path}`);
    };

    // Dados dos projectos sociais
    const projectsData = {
        1: {
            title: 'Lar Asca - Casa de Acolhimento',
            category: 'Responsabilidade Social',
            date: '15 Mar 2023',
            duration: '8 meses',
            coordinator: 'Dra. Maria Santos',
            coordinatorRole: 'Coordenadora de Projectos Sociais',
            location: 'Luanda, Angola',
            beneficiaries: '50 crianças',
            budget: 'USD 250.000',
            image: project1Main,
            gallery: [project1Gallery1, project1Gallery2],
            icon: <Home className="w-6 h-6" />,
            content: `
                <p>O projectos Lar Asca representa um marco significativo no compromisso da COPIA Group of Companies com a responsabilidade social e o bem-estar das crianças em situação de vulnerabilidade em Angola. Esta iniciativa transformadora visa proporcionar um ambiente seguro, acolhedor e educativo para 50 crianças.</p>
                
                <h2>Visão Geral do Projecto</h2>
                <p>O Lar Asca foi concebido como uma casa de acolhimento multifuncional, equipada com todas as facilidades necessárias para o desenvolvimento integral das crianças. O projectos engloba não apenas a construção física da infraestrutura, mas também o desenvolvimento de programas educacionais, recreativos e de apoio psicossocial.</p>

                <h2>Infraestrutura e Facilidades</h2>
                <p>A construção foi planeada com base nos mais altos padrões de qualidade e segurança. O complexo inclui dormitórios confortáveis, salas de aula equipadas, biblioteca, refeitório, cozinha industrial, lavandaria, enfermaria, áreas de recreação interior e exterior, e espaços dedicados ao apoio psicológico e social.</p>

                <h2>Programas Educacionais</h2>
                <p>Desenvolvemos um currículo abrangente que inclui educação formal, atividades extracurriculares, formação profissional básica e programas de desenvolvimento de competências sociais. Parcerias com instituições educacionais locais garantem que as crianças tenham acesso a uma educação de qualidade.</p>

                <h2>Apoio Psicossocial</h2>
                <p>Reconhecendo que muitas das crianças acolhidas enfrentaram traumas e desafios significativos, implementamos um programa robusto de apoio psicológico e social. Equipas especializadas trabalham individualmente com cada criança para garantir seu bem-estar emocional e desenvolvimento saudável.</p>

                <h2>Sustentabilidade e Autofinanciamento</h2>
                <p>O projectos inclui iniciativas de sustentabilidade ambiental e económica. Hortas orgânicas, sistemas de energia solar e programas de reciclagem não apenas reduzem os custos operacionais, mas também educam as crianças sobre responsabilidade ambiental.</p>

                <h2>Impacto na Comunidade</h2>
                <p>Além de servir as crianças residentes, o Lar Asca funciona como centro comunitário, oferecendo programas de apoio familiar, workshops educacionais para pais e cuidadores, e atividades que fortalecem os laços entre a instituição e a comunidade local.</p>

                <h2>Parcerias Estratégicas</h2>
                <p>O sucesso do projectos é resultado de parcerias estratégicas com organizações não governamentais, instituições governamentais, empresas privadas e organizações internacionais. Estas colaborações garantem recursos diversificados e expertise especializada.</p>
            `,
            objectives: [
                'Proporcionar abrigo seguro para 50 crianças vulneráveis',
                'Oferecer educação de qualidade e formação profissional',
                'Garantir apoio psicológico e desenvolvimento emocional',
                'Promover integração comunitária e familiar',
                'Desenvolver programas de sustentabilidade'
            ],
            achievements: [
                '50 crianças acolhidas com sucesso',
                '100% de frequência escolar mantida',
                '25 crianças reintegradas com famílias',
                '15 adolescentes em programas de formação profissional',
                '98% de aprovação escolar entre os residentes'
            ],
            challenges: [
                'Financiamento contínuo para operações',
                'Recrutamento de pessoal especializado',
                'Integração com serviços sociais governamentais',
                'Manutenção de infraestruturas em longo prazo'
            ],
            nextSteps: [
                'Expansão para acolher mais 25 crianças',
                'Desenvolvimento de programa de mentoria',
                'Criação de centro de formação profissional',
                'Estabelecimento de fundo permanente de sustentabilidade'
            ],
            tags: ['Responsabilidade Social', 'Crianças', 'Educação', 'Acolhimento', 'Comunidade'],
            relatedProjects: [
                {
                    id: 2,
                    title: 'Campanha Vestir com Dignidade',
                    date: '10 Dez 2023',
                    image: '/api/placeholder/600/400'
                }
            ]
        },
        2: {
            title: 'Campanha Vestir com Dignidade',
            category: 'Ação Social',
            date: '10 Dez 2023',
            duration: '3 meses',
            coordinator: 'Sr. João Silva',
            coordinatorRole: 'Diretor de Responsabilidade Social',
            location: 'Luanda, Benguela, Huíla',
            beneficiaries: '500 pessoas',
            budget: 'USD 75.000',
            image: project2Main,
            gallery: [],
            icon: <Shirt className="w-6 h-6" />,
            content: `
                <p>A Campanha "Vestir com Dignidade" representa uma iniciativa humanitária abrangente da COPIA Group of Companies, focada em restaurar a dignidade e melhorar a qualidade de vida de pessoas em situação de vulnerabilidade social em Angola.</p>
                
                <h2>Contexto e Necessidade</h2>
                <p>Identificando a necessidade urgente de apoio a comunidades carenciadas, especialmente durante os meses mais frios do ano, desenvolvemos esta campanha para fornecer não apenas vestuário, mas também itens essenciais de higiene pessoal e dignidade humana.</p>

                <h2>Âmbito da Campanha</h2>
                <p>A campanha abrangeu três províncias principais - Luanda, Benguela e Huíla - chegando a comunidades urbanas e rurais. Focamo-nos particularmente em famílias deslocadas, idosos em situação de abandono, crianças em situação de rua e famílias monoparentais em dificuldades económicas.</p>

                <h2>Itens Distribuídos</h2>
                <p>Cada pacote de dignidade incluía: roupas novas e semi-novas para todas as idades, calçados adequados ao clima, produtos de higiene pessoal (sabonetes, champôs, pastas de dentes, fraldas para bebés), mantas e cobertores para proteção contra o frio, e kits de primeira necessidade para recém-nascidos.</p>

                <h2>Metodologia de Distribuição</h2>
                <p>Estabelecemos pontos de distribuição estratégicos em cada província, trabalhando em coordenação com autoridades locais, líderes comunitários e organizações da sociedade civil. Cada beneficiário foi registado para garantir distribuição equitativa e evitar duplicações.</p>

                <h2>Mobilização Comunitária</h2>
                <p>A campanha envolveu ativamente funcionários da COPIA Group, suas famílias e parceiros comerciais. Organizamos drives de recolha de doações, eventos de sensibilização e atividades de voluntariado que fortaleceram o espírito de solidariedade empresarial.</p>

                <h2>Componente Educacional</h2>
                <p>Além da distribuição de bens materiais, incluimos sessões educativas sobre higiene pessoal, cuidados de saúde básicos, e informações sobre serviços sociais disponíveis na comunidade.</p>

                <h2>Parcerias e Colaborações</h2>
                <p>Estabelecemos parcerias com fornecedores locais para aquisição de produtos, organizações não governamentais para identificação de beneficiários, e meios de comunicação social para amplificar o impacto e inspirar outras organizações.</p>

                <h2>Monitorização e Avaliação</h2>
                <p>Implementamos um sistema de monitorização para avaliar o impacto real da campanha, incluindo feedback direto dos beneficiários e acompanhamento das condições das famílias assistidas.</p>
            `,
            objectives: [
                'Fornecer vestuário digno para 500 pessoas vulneráveis',
                'Distribuir produtos de higiene pessoal essenciais',
                'Promover consciência social entre funcionários',
                'Estabelecer parcerias comunitárias duradouras',
                'Sensibilizar sociedade para questões sociais'
            ],
            achievements: [
                '500+ pessoas diretamente beneficiadas',
                '1.200 peças de roupa distribuídas',
                '500 kits de higiene pessoal entregues',
                '150 pares de calçados fornecidos',
                '200 mantas distribuídas para famílias',
                '50 kits para recém-nascidos entregues'
            ],
            challenges: [
                'Logística de distribuição em áreas remotas',
                'Identificação precisa de beneficiários',
                'Garantir qualidade dos produtos doados',
                'Coordenação com múltiplas partes interessadas'
            ],
            nextSteps: [
                'Expansão para mais duas províncias',
                'Campanha trimestral permanente',
                'Desenvolvimento de centro de distribuição',
                'Programa de microcrédito para beneficiários'
            ],
            tags: ['Ação Social', 'Vestuário', 'Dignidade', 'Comunidade', 'Solidariedade'],
            relatedProjects: [
                {
                    id: 1,
                    title: 'Lar Asca - Casa de Acolhimento',
                    date: '15 Mar 2023',
                    image: '/api/placeholder/600/400'
                }
            ]
        }
    };

    const project = projectsData[currentProjectId];

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <X className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Projecto não encontrado</h2>
                    <p className="text-gray-600 mb-6">O projectos que você está procurando não existe ou foi removido.</p>
                    <p className="text-sm text-gray-500 mb-4">ID solicitado: {currentProjectId}</p>
                    <button 
                        onClick={() => handleNavigation('/joshua')}
                        className="inline-flex items-center gap-2 text-[#dc9859] font-medium"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Voltar para Responsabilidade Social
                    </button>
                </div>
            </div>
        );
    }

    // Função para renderizar o skeleton loader durante o carregamento
    const renderSkeleton = () => (
        <div className="animate-pulse">
            <div className="h-[500px] w-full bg-gray-300 mb-8"></div>
            <div className="container mx-auto px-4 md:px-8">
                <div className="h-8 bg-gray-300 w-1/4 mb-4 rounded"></div>
                <div className="h-12 bg-gray-300 w-3/4 mb-6 rounded"></div>
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
                        <div className="bg-gray-200 rounded-xl p-8 h-96"></div>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-gray-200 rounded-xl p-6 h-60"></div>
                        <div className="bg-gray-200 rounded-xl p-6 h-60"></div>
                    </div>
                </div>
            </div>
        </div>
    );

    // Funções para controlar o modal de galeria
    const openModal = (index) => {
        setSelectedImageIndex(index);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
    };

    const nextImage = () => {
        setSelectedImageIndex((prevIndex) => 
            prevIndex === project.gallery.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevImage = () => {
        setSelectedImageIndex((prevIndex) => 
            prevIndex === 0 ? project.gallery.length - 1 : prevIndex - 1
        );
    };
    
    // Manipulador de teclas para navegação
    React.useEffect(() => {
        const handleKeyDown = (e) => {
            if (!modalOpen) return;
            
            switch (e.key) {
                case 'ArrowRight':
                    nextImage();
                    break;
                case 'ArrowLeft':
                    prevImage();
                    break;
                case 'Escape':
                    closeModal();
                    break;
                default:
                    break;
            }
        };
        
        window.addEventListener('keydown', handleKeyDown);
        
        // Desabilitar o scroll quando o modal estiver aberto
        if (modalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [modalOpen]);

    // Função para simular cópia do link
    const copyLink = () => {
        setShareTooltip(true);
        setTimeout(() => setShareTooltip(false), 2000);
    };

    if (isLoading) {
        return renderSkeleton();
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Botões de teste para demonstração - Remove em produção */}
           

            {/* Modal de Galeria */}
            <ImageModal 
                isOpen={modalOpen}
                image={project.gallery[selectedImageIndex]}
                onClose={closeModal}
                onNext={nextImage}
                onPrev={prevImage}
                totalImages={project.gallery.length}
                currentIndex={selectedImageIndex}
            />

            {/* Hero Section */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <button 
                            onClick={() => handleNavigation('/joshua')}
                            className="inline-flex items-center text-white mb-6 hover:text-gray-200 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Voltar para Responsabilidade Social
                        </button>
                        
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-4 backdrop-blur-sm">
                            {project.icon}
                            {project.category}
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            {project.title}
                        </h1>
                        
                        <div className="flex flex-wrap items-center gap-6 text-white/90">
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Calendar className="w-4 h-4" />
                                {project.date}
                            </span>
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Clock className="w-4 h-4" />
                                {project.duration}
                            </span>
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Users className="w-4 h-4" />
                                {project.beneficiaries}
                            </span>
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <MapPin className="w-4 h-4" />
                                {project.location}
                            </span>
                        </div>
                    </div>
                </div>
                
                {/* Decoração */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full animate-pulse hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full hidden md:block"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 md:px-8 py-12">
                <div className="grid md:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-2">
                        <article className="bg-white rounded-xl shadow-lg border border-gray-100">
                            <div className="p-8">
                                {/* Actions Bar */}
                                <div className="flex items-center justify-end gap-2 mb-6">
                                    <button 
                                        onClick={() => setIsBookmarked(!isBookmarked)}
                                        className={`p-2 rounded-full transition-colors ${isBookmarked ? 'bg-[#dc9859]/10 text-[#dc9859]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                        aria-label={isBookmarked ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                                        title={isBookmarked ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                                    >
                                        <Bookmark className="w-5 h-5" fill={isBookmarked ? "#dc9859" : "none"} />
                                    </button>
                                    
                                    <div className="relative">
                                        <button 
                                            onClick={copyLink} 
                                            className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
                                            aria-label="Copiar link"
                                            title="Copiar link"
                                        >
                                            <Copy className="w-5 h-5" />
                                        </button>
                                        {shareTooltip && (
                                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap">
                                                Link copiado!
                                            </div>
                                        )}
                                    </div>
                                    
                                    <button 
                                        className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors"
                                        aria-label="Compartilhar"
                                        title="Compartilhar"
                                    >
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Project Coordinator Info */}
                                <div className="flex items-center gap-4 mb-8 pb-8 border-b">
                                    <div className="w-16 h-16 bg-[#dc9859]/10 rounded-full flex items-center justify-center">
                                        <User className="w-8 h-8 text-[#dc9859]" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg">{project.coordinator}</p>
                                        <p className="text-sm text-gray-500">{project.coordinatorRole}</p>
                                    </div>
                                </div>

                                {/* Project Stats */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 p-6 bg-gray-50 rounded-xl">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-[#dc9859] mb-1">{project.beneficiaries}</div>
                                        <div className="text-sm text-gray-600">Beneficiários</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-[#dc9859] mb-1">{project.duration}</div>
                                        <div className="text-sm text-gray-600">Duração</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-[#dc9859] mb-1">{project.budget}</div>
                                        <div className="text-sm text-gray-600">Investimento</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-[#dc9859] mb-1">{project.location}</div>
                                        <div className="text-sm text-gray-600">Localização</div>
                                    </div>
                                </div>

                                {/* Project Gallery */}
                                {project.gallery && project.gallery.length > 0 && (
                                    <div className="mb-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                            <h3 className="text-lg font-bold">Galeria do Projecto</h3>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {project.gallery.map((image, index) => (
                                                <div 
                                                    key={index}
                                                    className="relative aspect-square cursor-pointer overflow-hidden rounded-xl group border border-gray-100"
                                                    onClick={() => openModal(index)}
                                                >
                                                    <img 
                                                        src={image}
                                                        alt={`Imagem ${index + 1} do projectos`}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                                                        <div className="p-3 w-full">
                                                            <span className="inline-flex items-center gap-2 text-white text-sm font-medium bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
                                                                <Eye className="w-4 h-4" />
                                                                Ver imagem
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Project Content */}
                                <div className="prose prose-lg max-w-none mb-8" 
                                    dangerouslySetInnerHTML={{ __html: project.content }}>
                                </div>

                                {/* Project Objectives */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Target className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold text-lg">Objetivos do Projecto</h3>
                                    </div>
                                    <div className="bg-blue-50 rounded-xl p-6">
                                        <ul className="space-y-3">
                                            {project.objectives.map((objective, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                                                    <span className="text-gray-700">{objective}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Project Achievements */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Award className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold text-lg">Resultados Alcançados</h3>
                                    </div>
                                    <div className="bg-green-50 rounded-xl p-6">
                                        <ul className="space-y-3">
                                            {project.achievements.map((achievement, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                                                    <span className="text-gray-700">{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Challenges */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Building className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold text-lg">Desafios Enfrentados</h3>
                                    </div>
                                    <div className="bg-orange-50 rounded-xl p-6">
                                        <ul className="space-y-3">
                                            {project.challenges.map((challenge, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0"></div>
                                                    <span className="text-gray-700">{challenge}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Next Steps */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-2 mb-4">
                                        <ArrowRight className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold text-lg">Próximos Passos</h3>
                                    </div>
                                    <div className="bg-purple-50 rounded-xl p-6">
                                        <ul className="space-y-3">
                                            {project.nextSteps.map((step, index) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0"></div>
                                                    <span className="text-gray-700">{step}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="mb-8 pt-8 border-t">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Tag className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold">Tags</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag, index) => (
                                            <span 
                                                key={index} 
                                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Share */}
                                <div className="pt-8 border-t">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Share2 className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold">Compartilhe este projectos</h3>
                                    </div>
                                    <div className="flex gap-3">
                                        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors hover:-translate-y-1 duration-300">
                                            <Facebook className="w-5 h-5" />
                                        </button>
                                        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors hover:-translate-y-1 duration-300">
                                            <Twitter className="w-5 h-5" />
                                        </button>
                                        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 text-white hover:bg-blue-800 transition-colors hover:-translate-y-1 duration-300">
                                            <Linkedin className="w-5 h-5" />
                                        </button>
                                        <button 
                                            onClick={copyLink}
                                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors hover:-translate-y-1 duration-300"
                                        >
                                            <Copy className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                        
                        {/* Comentários */}
                        <div className="mt-8 bg-white rounded-xl shadow-lg border border-gray-100 p-8">
                            <div className="flex items-center gap-2 mb-6">
                                <MessageCircle className="w-5 h-5 text-[#dc9859]" />
                                <h3 className="font-bold">Deixe seu comentário</h3>
                            </div>
                            <div className="mb-4">
                                <textarea 
                                    placeholder="Compartilhe sua opinião sobre este projectos social..."
                                    className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] outline-none transition-all h-32 resize-none"
                                ></textarea>
                            </div>
                            <div className="flex justify-end">
                                <button className="px-6 py-2 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2">
                                    <span>Enviar</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="sticky top-8 space-y-8">
                            {/* Project Summary Card */}
                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-lg font-bold">Resumo do Projecto</h2>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-600">Data: {project.date}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-600">Duração: {project.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Users className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-600">Beneficiários: {project.beneficiaries}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-600">Local: {project.location}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Projects */}
                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-lg font-bold">Outros Projectos</h2>
                                </div>
                                <div className="space-y-4">
                                    {Object.entries(projectsData)
                                        .filter(([key]) => key !== currentProjectId)
                                        .slice(0, 3)
                                        .map(([key, item]) => (
                                            <button 
                                                key={key} 
                                                onClick={() => handleNavigation(`/projects/${key}`)}
                                                className="block group w-full text-left"
                                            >
                                                <div className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                                    <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                                                    <div className="flex-1">
                                                        <h3 className="font-medium text-sm group-hover:text-[#dc9859] transition-colors line-clamp-1">
                                                            {item.title}
                                                        </h3>
                                                        <p className="text-xs text-gray-500">{item.date}</p>
                                                    </div>
                                                </div>
                                            </button>
                                        ))
                                    }
                                </div>
                            </div>

                            {/* Newsletter */}
                            <div className="bg-gradient-to-br from-[#673d1d] to-[#dc9859] rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Bell className="w-5 h-5" />
                                        <h2 className="text-lg font-bold">Acompanhe nossos projectos</h2>
                                    </div>
                                    <p className="text-white/90 mb-6 text-sm">
                                        Receba actualizações sobre nossos projectos de responsabilidade social e como você pode participar.
                                    </p>
                                    <div className="space-y-3">
                                        <input
                                            type="email"
                                            placeholder="Seu e-mail"
                                            className="w-full px-4 py-3 rounded-lg text-gray-900"
                                        />
                                        <button className="w-full px-4 py-3 bg-white text-[#673d1d] rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group">
                                            <span>Inscrever</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* More Projects Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex items-center gap-2 mb-12">
                        <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                        <h2 className="text-2xl font-bold">Mais Projectos Sociais</h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                        {Object.entries(projectsData)
                            .filter(([key]) => key !== currentProjectId)
                            .map(([key, item]) => (
                                <button 
                                    key={key} 
                                    onClick={() => handleNavigation(`/projects/${key}`)}
                                    className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 text-left"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-3 right-3">
                                            <span className="px-3 py-1 bg-white/80 backdrop-blur-sm text-gray-700 text-xs font-medium rounded-full">
                                                {item.category}
                                            </span>
                                        </div>
                                        <div className="absolute top-3 left-3">
                                            <div className="w-8 h-8 bg-[#dc9859] rounded-full flex items-center justify-center text-white">
                                                {item.icon}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                            <Calendar className="w-4 h-4" />
                                            {item.date}
                                        </div>
                                        <h3 className="font-bold mb-2 text-lg group-hover:text-[#dc9859] transition-colors">
                                            {item.title}
                                        </h3>
                                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                            <span className="flex items-center gap-1">
                                                <Users className="w-3 h-3" />
                                                {item.beneficiaries}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                {item.location}
                                            </span>
                                        </div>
                                        <div className="flex justify-end">
                                            <span className="inline-flex items-center gap-1 text-[#dc9859] font-medium text-sm group-hover:gap-2 transition-all">
                                                Ver projectos
                                                <ArrowRight className="w-4 h-4" />
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            ))
                        }
                    </div>
                    
                    <div className="text-center mt-12">
                        <button 
                            onClick={() => handleNavigation('/joshua')}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#dc9859]/10 text-[#dc9859] rounded-lg hover:bg-[#dc9859]/20 transition-colors font-medium"
                        >
                            Ver Todos os Projectos
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={project.image} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
                </div>
                
                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                            <HandHeart className="w-8 h-8 text-[#dc9859]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Juntos, construímos um futuro melhor
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            A responsabilidade social é parte fundamental da nossa missão. Conheça como pode participar dos nossos projectos e fazer a diferença na comunidade.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => handleNavigation('/joshua')}
                                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    Ver Todos os Projectos
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button
                                onClick={() => handleNavigation('/contact')}
                                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    Entre em Contacto
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Decoração */}
                <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full hidden md:block"></div>
                <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full hidden md:block"></div>
            </section>

            <style jsx>{`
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

                .prose h2 {
                    color: #dc9859;
                    font-size: 1.5rem;
                    font-weight: bold;
                    margin-top: 2rem;
                    margin-bottom: 1rem;
                }

                .prose p {
                    color: #374151;
                    line-height: 1.7;
                    margin-bottom: 1.5rem;
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default JoshuaDetail;