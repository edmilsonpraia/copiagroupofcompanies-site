import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
    ArrowLeft, 
    MapPin, 
    Calendar, 
    ExternalLink, 
    CircleDot, 
    X, 
    ChevronLeft, 
    ChevronRight, 
    Building2, 
    Users, 
    Zap, 
    ChevronDown,
    Share2,
    Clock,
    Download,
    FileText,
    Check,
    Heart,
    ArrowRight,
    Eye,
    ZoomIn,
    Camera,
    Play,
    Pause,
    RotateCcw,
    Maximize2,
    Target,
    TrendingUp,
    Award,
    Bookmark,
    Copy,
    Facebook,
    Twitter,
    Linkedin,
    Mail,
    Phone,
    Globe,
    Layers,
    BarChart3,
    Settings,
    Wrench
} from 'lucide-react';

// Importações de imagens (substitua pelos caminhos reais)
import project1 from '../assets/pen-4969580_1920.jpg';
import Barragem from '../assets/Barragem/DJI_0212.jpg'
import Barragem1 from '../assets/Barragem/DJI_0078.jpg'
import Barragem2 from '../assets/Barragem/DJI_0260.jpg'
import Barragem3 from '../assets/Barragem/847A0910.jpg'
import Barragem4 from '../assets/Barragem/847A0008.jpg'
import AINBC from "../assets/CGC/AIBC CAPA.png"
import topografia from "../assets/CGC/766400652.jpg"
import onShore from '../assets/bg_base_dumbo.png'

import carousel1 from "../assets/Home/DJI_0212.jpg"
import carousel2 from "../assets/Home/DJI_0079.jpg"
import carousel3 from "../assets/Home/847A0007.jpg"
import carousel4 from "../assets/Home/847A1258.jpg"




// Modal de Imagem Melhorado
const ImageModal = ({ isOpen, image, onClose, onNext, onPrev, totalImages, currentIndex, images }) => {
    const [isImageLoading, setIsImageLoading] = useState(true);
    const [isZoomed, setIsZoomed] = useState(false);
    const [showThumbnails, setShowThumbnails] = useState(false);
    
    useEffect(() => {
        if (isOpen) {
            setIsImageLoading(true);
            setIsZoomed(false);
        }
    }, [image, isOpen]);
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
            {/* Header do Modal */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/50 to-transparent p-4">
                <div className="flex items-center justify-between">
                    <div className="text-white">
                        <h3 className="font-semibold">Galeria do Projecto</h3>
                        <p className="text-sm text-white/70">{currentIndex + 1} de {totalImages} imagens</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setShowThumbnails(!showThumbnails)}
                            className="p-2 text-white hover:text-gray-300 transition-colors bg-black/20 rounded-lg backdrop-blur-sm"
                            title="Mostrar thumbnails"
                        >
                            <Layers className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setIsZoomed(!isZoomed)}
                            className="p-2 text-white hover:text-gray-300 transition-colors bg-black/20 rounded-lg backdrop-blur-sm"
                            title={isZoomed ? "Reduzir" : "Ampliar"}
                        >
                            <Maximize2 className="w-5 h-5" />
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 text-white hover:text-gray-300 transition-colors bg-black/20 rounded-lg backdrop-blur-sm"
                            title="Fechar"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Thumbnails */}
            {showThumbnails && (
                <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {images.map((img, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    onNext(); // Ajustar para ir para a imagem específica
                                }}
                                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                                    index === currentIndex ? 'border-[#dc9859]' : 'border-white/20 hover:border-white/50'
                                }`}
                            >
                                <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Overlay para fechar */}
            <div 
                className="absolute inset-0 cursor-zoom-out" 
                onClick={onClose}
            />
            
            {/* Navegação: Anterior */}
            {totalImages > 1 && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onPrev();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors p-3 bg-black/20 rounded-full backdrop-blur-sm z-10 group"
                    title="Imagem anterior"
                >
                    <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </button>
            )}

            {/* Container da Imagem */}
            <div className="flex items-center justify-center h-full p-8">
                <div className={`relative max-w-full max-h-full transition-all duration-300 ${isZoomed ? 'scale-150' : 'scale-100'}`}>
                    {isImageLoading && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}
                    
                    <img
                        src={image}
                        alt="Visualização ampliada"
                        className={`max-w-full max-h-full object-contain transition-opacity duration-300 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
                        onLoad={() => setIsImageLoading(false)}
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            </div>

            {/* Navegação: Próximo */}
            {totalImages > 1 && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onNext();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors p-3 bg-black/20 rounded-full backdrop-blur-sm z-10 group"
                    title="Próxima imagem"
                >
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
            )}
        </div>
    );
};

// Componente para obter o ícone da categoria
const getCategoryIcon = (category) => {
    switch (category) {
        case 'energy':
            return <Zap className="w-5 h-5" />;
        case 'supervision':
            return <Eye className="w-5 h-5" />;
        case 'transport':
            return <MapPin className="w-5 h-5" />;
        case 'geosciences':
            return <Globe className="w-5 h-5" />;
        case 'seismic':
            return <BarChart3 className="w-5 h-5" />;
        case 'topography':
            return <Target className="w-5 h-5" />;
        default:
            return <CircleDot className="w-5 h-5" />;
    }
};

// Componente para obter o nome da categoria
const getCategoryName = (category, t) => {
    if (!t) return category;
    switch (category) {
        case 'energy':
            return t.projects.categoryEnergy;
        case 'supervision':
            return t.projects.categorySupervision;
        case 'transport':
            return t.projects.categoryTransport;
        case 'geosciences':
            return t.projects.categoryGeosciences;
        case 'seismic':
            return t.projects.categorySeismic;
        case 'topography':
            return t.projects.categoryTopography;
        default:
            return category;
    }
};

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [shareTooltip, setShareTooltip] = useState('');

    // Estado para o modal de imagem
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    // Simular carregamento
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, []);

    // Dados expandidos dos projectos baseados no PDF da COPIA Group
    const projects = {
        1: {
            id: 1,
            title: 'Aproveitamento Hidroelétrico de Caculo Cabaça',
            category: 'energy',
            location: 'Cuanza Norte e Cuanza Sul',
            year: '2027',
            status: 'Em Construção',
            client: 'Governo de Angola',
            duration: '84 meses',
            capacity: '2.172 MW',
            description: 'O terceiro escalão da cascata do troço médio do rio Kwanza, representando uma das maiores obras de infraestrutura energética de Angola.',
            longDescription: `O aproveitamento hidroelétrico de Caculo Cabaça com 2.172 MW de capacidade instalada é o terceiro escalão da cascata do troço médio do rio Kwanza, estando localizado 19KM a jusante de Laúca e 70KM a montante de Cambambe, e acerca de 260KM a sudeste da cidade de Luanda. A COPIA Group lidera o consórcio AIBC (Angostar, Intertechne, Baran Group e COPIA Group) responsável pela fiscalização desta obra histórica.`,
            highlights: ['Maior projectos em fiscalização', 'Consórcio AIBC', 'Impacto Nacional'],
            details: [
                '2.172 Megawatts de capacidade instalada',
                'Altura da barragem: 130 metros',
                '440 milhões de metros cúbicos de água',
                'Localizado 19km a jusante de Laúca',
                'Conclusão prevista para 2027'
            ],
            specifications: [
                { title: 'Capacidade', value: '2.172 MW' },
                { title: 'Altura da Barragem', value: '130 metros' },
                { title: 'Volume de Água', value: '440 milhões m³' },
                { title: 'Localização', value: '19km a jusante de Laúca' },
                { title: 'Conclusão Prevista', value: '2027' },
                { title: 'Tipo de Usina', value: 'Hidroelétrica' },
                { title: 'Rio', value: 'Kwanza' },
                { title: 'Distância de Luanda', value: '260 km' }
            ],
            technicalSpecs: {
                'Potência Instalada': '2.172 MW',
                'Tipo de Turbina': 'Francis',
                'Número de Unidades': '6 unidades',
                'Altura da Queda': '130 metros',
                'Vazão de Projecto': '1.800 m³/s',
                'Área do Reservatório': '47 km²',
                'Comprimento da Barragem': '410 metros',
                'Volume de Concreto': '1,2 milhões m³'
            },
            gallery: [carousel1, carousel2, Barragem2, Barragem3, Barragem4 ],
            team: [
                { name: 'Cláudio Barros', role: 'Administrador P/Consórcio AIBC' },
                { name: 'Grildo Francisco', role: 'Tec. Sénior de Novos Projectos e HSE' },
                { name: 'Adilson Nelumba', role: 'PCA' },
                { name: 'Jefferson Neto', role: 'Redator Institucional' }
            ],
            impact: [
                'Fornecimento de energia para mais de 2 milhões de pessoas',
                'Geração de mais de 5.000 empregos diretos e indiretos',
                'Contribuição de 20% para a matriz energética nacional',
                'Desenvolvimento socioeconômico das províncias do Cuanza Norte e Sul',
                'Redução significativa do deficit energético nacional',
                'Impulso ao desenvolvimento industrial de Angola'
            ],
            challenges: [
                'Coordenação de equipas multinacionais',
                'Padrões internacionais de qualidade e segurança',
                'Gestão ambiental rigorosa',
                'Logística complexa em região remota',
                'Integração com outras usinas da cascata do Kwanza',
                'Transferência de tecnologia e conhecimento'
            ],
            milestones: [
                { date: '2020', title: 'Início das obras', status: 'completed' },
                { date: '2022', title: 'Conclusão da barragem', status: 'completed' },
                { date: '2024', title: 'Instalação das turbinas', status: 'current' },
                { date: '2026', title: 'Testes e comissionamento', status: 'pending' },
                { date: '2027', title: 'Operação comercial', status: 'pending' }
            ],
            image: Barragem
        },
        2: {
            id: 2,
            title: 'Consórcio AIBC - Fiscalização Especializada',
            category: 'supervision',
            location: 'Caculo Cabaça',
            year: '2023',
            status: 'Ativo',
            client: 'AHCC',
            duration: 'Contínuo',
            description: 'Liderança no consórcio de fiscalização composto por quatro empresas especializadas supervisionando a maior obra de construção civil do país.',
            longDescription: `A COPIA Group lidera o consórcio AIBC (Angostar, Intertechne, Baran Group e COPIA Group) responsável pela fiscalização do Aproveitamento Hidroelétrico de Caculo Cabaça. Este consórcio internacional combina expertise de empresas do Brasil, Israel, Emirados Árabes Unidos e Angola, garantindo os mais altos padrões de qualidade e segurança.`,
            highlights: ['Parceria Internacional', 'Gestão de Qualidade', 'Supervisão Técnica'],
            details: [
                'Consórcio de 4 empresas internacionais',
                'Fiscalização de obras civis de grande porte',
                'Supervisão técnica 24/7',
                'Gestão integrada de qualidade e segurança',
                'Transferência de conhecimento técnico'
            ],
            specifications: [
                { title: 'Tipo de Serviço', value: 'Fiscalização e Supervisão' },
                { title: 'Empresas Parceiras', value: '4 empresas especializadas' },
                { title: 'Nacionalidades', value: 'Brasil, Israel, EAU, Angola' },
                { title: 'Equipa Técnica', value: 'Mais de 50 profissionais' },
                { title: 'Supervisão', value: '24 horas/dia, 7 dias/semana' },
                { title: 'Padrões', value: 'Internacionais (IEC, ICOLD)' }
            ],
            technicalSpecs: {
                'Metodologia': 'Supervisão técnica rigorosa',
                'Padrões de Qualidade': 'ISO 9001, ISO 14001',
                'Certificações': 'IEC, ICOLD, CIGRE',
                'Tecnologias': 'BIM, GIS, IoT, Drones',
                'Relatórios': 'Diários, semanais e mensais',
                'Auditorias': 'Internas e externas regulares',
                'Controle de Qualidade': 'Testes em laboratório certificado',
                'Gestão de Riscos': 'Análise contínua e mitigação'
            },
            gallery: [AINBC, project1, project1, project1],
            team: [
                { name: 'Cláudio Barros', role: 'Administrador P/Consórcio AIBC' },
                { name: 'Adilson Nelumba', role: 'PCA' },
                { name: 'Equipa Internacional', role: 'Especialistas em Hidroelétricas' },
                { name: 'Supervisores Locais', role: 'Gestão Operacional' }
            ],
            impact: [
                'Garantia de padrões internacionais de qualidade',
                'Transferência de conhecimento técnico avançado',
                'Capacitação de profissionais angolanos',
                'Implementação de melhores práticas internacionais',
                'Fortalecimento da engenharia nacional',
                'Criação de network internacional'
            ],
            challenges: [
                'Coordenação entre múltiplas empresas',
                'Harmonização de metodologias diferentes',
                'Gestão de cronogramas complexos',
                'Comunicação multilíngue eficiente',
                'Adaptação a regulamentações locais',
                'Supervisão contínua 24/7'
            ],
            milestones: [
                { date: '2020', title: 'Formação do consórcio', status: 'completed' },
                { date: '2021', title: 'Mobilização das equipas', status: 'completed' },
                { date: '2022', title: 'Implementação de sistemas', status: 'completed' },
                { date: '2024', title: 'Supervisão ativa', status: 'current' },
                { date: '2027', title: 'Conclusão da fiscalização', status: 'pending' }
            ],
            image: AINBC
        },
        3: {
            id: 3,
            title: 'Controle de Qualidade Sísmica Onshore',
            category: 'seismic',
            location: 'Angola',
            year: '2024',
            status: 'Ativo',
            client: 'Empresas Petrolíferas',
            duration: 'Contínuo',
            description: 'Supervisão de procedimentos técnicos, operacionais e de segurança em campanhas sísmicas terrestres, garantindo rigor técnico na aquisição de dados geofísicos.',
            longDescription: `A CGC executa supervisão especializada de procedimentos técnicos, operacionais e de segurança ao longo de toda a campanha sísmica onshore. Os serviços incluem planejamento pré-aquisição, controle diário de campo e análise pós-aquisição, garantindo a qualidade dos dados geofísicos coletados através de metodologias avançadas de QC.`,
            highlights: ['QC Especializado', 'Dados Geofísicos', 'Supervisão Técnica'],
            details: [
                'Planejamento pré-aquisição de dados',
                'Controle diário de campo',
                'Análise e relatórios técnicos',
                'Supervisão de equipamentos sísmicos',
                'Garantia de qualidade dos dados',
                'QC de dados brutos e processados'
            ],
            specifications: [
                { title: 'Tipo de Sísmica', value: 'Onshore (terrestre)' },
                { title: 'Metodologia', value: 'QC rigoroso de dados' },
                { title: 'Equipamentos', value: 'Vibradores e geofones' },
                { title: 'Análise', value: 'Dados geofísicos 2D/3D' },
                { title: 'Relatórios', value: 'Diários e semanais' },
                { title: 'Software', value: 'ProMAX, Petrel, OpendTect' }
            ],
            technicalSpecs: {
                'Fontes Sísmicas': 'Vibradores e explosivos',
                'Receptores': 'Geofones 1C, 3C',
                'Frequência': '8-120 Hz',
                'Resolução': 'Até 2ms',
                'Profundidade': 'Até 6.000m',
                'Precisão GPS': 'Centimétrica',
                'Processamento': 'Tempo real e offline',
                'Formato de Dados': 'SEG-Y, SEGD'
            },
            gallery: [onShore, onShore, onShore, onShore, onShore],
            team: [
                { name: 'Grildo Francisco', role: 'Tec. Sénior de Novos Projectos' },
                { name: 'Especialistas Geofísicos', role: 'Análise de Dados' },
                { name: 'Técnicos de Campo', role: 'Operação e QC' },
                { name: 'Supervisores HSE', role: 'Segurança e Meio Ambiente' }
            ],
            impact: [
                'Melhoria na qualidade de dados sísmicos',
                'Redução de custos operacionais',
                'Maior precisão na exploração de hidrocarbonetos',
                'Desenvolvimento de expertise local',
                'Padrões internacionais de QC',
                'Otimização de campanhas sísmicas'
            ],
            challenges: [
                'Precisão na aquisição de dados',
                'Condições de campo adversas',
                'Equipamentos de alta tecnologia',
                'Análise em tempo real',
                'Controle de ruído sísmico',
                'Georreferenciamento preciso'
            ],
            milestones: [
                { date: '2022', title: 'Certificação em QC sísmico', status: 'completed' },
                { date: '2023', title: 'Primeiros contratos', status: 'completed' },
                { date: '2024', title: 'Expansão de serviços', status: 'current' },
                { date: '2025', title: 'Sísmica 4D', status: 'pending' }
            ],
            image: onShore
        },
        4: {
            id: 4,
            title: 'Serviços de Topografia e Geociências GNSS',
            category: 'topography',
            location: 'Angola',
            year: '2024',
            status: 'Operacional',
            client: 'Múltiplos Setores',
            duration: 'Contínuo',
            description: 'Levantamentos topográficos, magnetometria e gravimetria para projectos de engenharia energética e geológica, com tecnologia GNSS de precisão.',
            longDescription: `Com tecnologia de precisão e análise geoespacial avançada, a CGC oferece serviços topográficos fundamentais para engenharia energética e geológica. Os serviços incluem levantamento topográfico, apoio à perfuração, construção de infraestruturas e monitoramento GNSS contínuo, utilizando sistemas GPS e GLONASS para posicionamento de alta precisão.`,
            highlights: ['Tecnologia Avançada', 'Precisão Centimétrica', 'Análise Geoespacial'],
            details: [
                'Levantamentos topográficos de precisão',
                'Magnetometria aérea e terrestre',
                'Gravimetria e análise geoespacial',
                'Apoio à perfuração de poços',
                'Monitoramento GNSS contínuo',
                'Mapeamento com drones e LiDAR'
            ],
            specifications: [
                { title: 'Tecnologia', value: 'GNSS RTK/PPK' },
                { title: 'Precisão', value: 'Centimétrica (±2cm)' },
                { title: 'Sistemas', value: 'GPS, GLONASS, Galileo, BeiDou' },
                { title: 'Equipamentos', value: 'Leica, Trimble, Topcon' },
                { title: 'Software', value: 'AutoCAD Civil 3D, ArcGIS' },
                { title: 'Drones', value: 'DJI Phantom 4 RTK, Matrice 300' }
            ],
            technicalSpecs: {
                'Precisão Horizontal': '±1-2 cm',
                'Precisão Vertical': '±2-3 cm',
                'Alcance RTK': 'Até 20 km',
                'Tempo de Inicialização': '<30 segundos',
                'Taxa de Atualização': '1-20 Hz',
                'Sistemas GNSS': 'Multi-constelação',
                'Processamento': 'Tempo real e pós-processado',
                'Formato de Dados': 'RINEX, ASCII, CAD'
            },
            gallery: [topografia, topografia, topografia, topografia],
            team: [
                { name: 'Topógrafos Seniores', role: 'Levantamentos de Campo' },
                { name: 'Analistas GIS', role: 'Processamento de Dados' },
                { name: 'Operadores de Drone', role: 'Aerolevantamentos' },
                { name: 'Engenheiros Cartógrafos', role: 'Coordenação Técnica' }
            ],
            impact: [
                'Precisão em projectos de engenharia',
                'Redução de erros e retrabalhos',
                'Otimização de cronogramas',
                'Mapeamento de áreas remotas',
                'Suporte a projectos de infraestrutura',
                'Desenvolvimento de cartografia nacional'
            ],
            challenges: [
                'Precisão centimétrica exigida',
                'Condições geográficas variadas',
                'Integração de múltiplas tecnologias',
                'Processamento de grandes volumes de dados',
                'Calibração de equipamentos',
                'Condições atmosféricas adversas'
            ],
            milestones: [
                { date: '2022', title: 'Aquisição de equipamentos RTK', status: 'completed' },
                { date: '2023', title: 'Certificação em topografia', status: 'completed' },
                { date: '2024', title: 'Serviços com drones', status: 'current' },
                { date: '2025', title: 'LiDAR aéreo', status: 'pending' }
            ],
            image: topografia
        },
        5: {
            id: 5,
            title: 'Magnetometria e Gravimetria Avançada',
            category: 'geosciences',
            location: 'Angola',
            year: '2024',
            status: 'Ativo',
            client: 'Empresas de Exploração',
            duration: 'Por Projecto',
            description: 'Soluções especializadas em magnetometria e gravimetria, contribuindo para a leitura estratégica do território e avanço das geociências em Angola.',
            longDescription: `A CGC amplia sua atuação com soluções especializadas em magnetometria e gravimetria, utilizando equipamentos de última geração para mapeamento geofísico. Os serviços incluem magnetometria aérea e terrestre, gravimetria de precisão, identificação de estruturas geológicas e suporte à exploração mineral e petrolífera.`,
            highlights: ['Geofísica Avançada', 'Mapeamento Geológico', 'Exploração Mineral'],
            details: [
                'Magnetometria aérea e terrestre',
                'Gravimetria de alta precisão',
                'Mapeamento de anomalias geofísicas',
                'Identificação de estruturas geológicas',
                'Suporte à exploração mineral',
                'Estudos tectônicos e vulcânicos'
            ],
            specifications: [
                { title: 'Magnetometria', value: 'Aérea e terrestre' },
                { title: 'Precisão Magnética', value: '±0.1 nT' },
                { title: 'Gravimetria', value: 'Precisão de ±0.01 mGal' },
                { title: 'Resolução Espacial', value: 'Até 1 metro' },
                { title: 'Processamento', value: 'Geosoft, Intrepid' },
                { title: 'Produtos', value: 'Mapas de anomalias, modelos 3D' }
            ],
            technicalSpecs: {
                'Magnetômetros': 'Scintrex CS-3, Geometrics G-858',
                'Gravímetros': 'Scintrex CG-5, LaCoste & Romberg',
                'Aeronave': 'Cessna 206 modificada',
                'Altura de Voo': '150-300 metros',
                'Espaçamento de Linhas': '50-250 metros',
                'Velocidade': '200-250 km/h',
                'Taxa de Aquisição': '10 Hz',
                'GPS Diferencial': 'Precisão <3 metros'
            },
            gallery: [project1, project1, project1, project1],
            team: [
                { name: 'Geofísicos Seniores', role: 'Processamento e Interpretação' },
                { name: 'Pilotos Especializados', role: 'Aerolevantamentos' },
                { name: 'Técnicos de Campo', role: 'Operação de Equipamentos' },
                { name: 'Analistas de Dados', role: 'Modelagem Geológica' }
            ],
            impact: [
                'Mapeamento detalhado do subsolo',
                'Descoberta de recursos minerais',
                'Suporte à exploração petrolífera',
                'Estudos de impacto ambiental',
                'Desenvolvimento científico nacional',
                'Transferência de tecnologia'
            ],
            challenges: [
                'Calibração precisa de equipamentos',
                'Correções atmosféricas complexas',
                'Processamento de grandes datasets',
                'Interpretação geológica avançada',
                'Voos em condições adversas',
                'Integração de múltiplos sensores'
            ],
            milestones: [
                { date: '2023', title: 'Aquisição de equipamentos', status: 'completed' },
                { date: '2024', title: 'Primeiros levantamentos', status: 'current' },
                { date: '2025', title: 'Expansão de serviços', status: 'pending' }
            ],
            image: project1
        },
        6: {
            id: 6,
            title: 'Participação no 11º Conselho Consultivo MINEA',
            category: 'supervision',
            location: 'Soyo, Zaire',
            year: '2025',
            status: 'Concluído',
            client: 'MINEA',
            duration: '3 dias',
            description: 'Participação estratégica no 11º Conselho Consultivo do Ministério da Energia e Águas, reafirmando o compromisso com as políticas energéticas nacionais.',
            longDescription: `A COPIA Group participou no 11º Conselho Consultivo do MINEA realizado na cidade do Soyo, província do Zaire. O evento reuniu altas entidades governamentais, técnicos e especialistas para analisar os principais desafios do setor energético, promovendo alinhamento institucional e discussões sobre sustentabilidade energética e transição para fontes renováveis.`,
            highlights: ['Participação Governamental', 'Política Energética', 'Desenvolvimento Sustentável'],
            details: [
                'Representação no conselho consultivo',
                'Discussões sobre política energética',
                'Alinhamento com objetivos do MINEA',
                'Contribuição para sustentabilidade',
                'Networking institucional',
                'Propostas de melhorias setoriais'
            ],
            specifications: [
                { title: 'Evento', value: '11º Conselho Consultivo MINEA' },
                { title: 'Local', value: 'Soyo, Província do Zaire' },
                { title: 'Participantes', value: 'Entidades governamentais e privadas' },
                { title: 'Tema Central', value: 'Água e Energia: Crescimento Econômico' },
                { title: 'Representação CGC', value: 'Direção Técnica e Administrativa' },
                { title: 'Resultado', value: 'Alinhamento estratégico setorial' }
            ],
            technicalSpecs: {
                'Temas Abordados': 'Sustentabilidade energética',
                'Foco Principal': 'Transição energética',
                'Participação': 'Ativa em discussões técnicas',
                'Propostas': 'Melhorias operacionais',
                'Networking': 'Parcerias estratégicas',
                'Compromissos': 'Excelência técnica e inovação',
                'Resultado': 'Fortalecimento institucional',
                'Próximos Passos': 'Implementação de diretrizes'
            },
            gallery: [project1, project1, project1],
            team: [
                { name: 'Direção Técnica', role: 'Representação Institucional' },
                { name: 'Direção Administrativa', role: 'Gestão Estratégica' },
                { name: 'João Baptista Borges', role: 'Ministro da Energia e Águas' }
            ],
            impact: [
                'Fortalecimento da posição da CGC no setor',
                'Alinhamento com políticas governamentais',
                'Criação de novas oportunidades de negócio',
                'Contribuição para o desenvolvimento energético',
                'Estabelecimento de parcerias estratégicas',
                'Reconhecimento institucional'
            ],
            challenges: [
                'Representação eficaz da empresa',
                'Contribuição técnica relevante',
                'Alinhamento com diretrizes governamentais',
                'Networking eficiente com stakeholders',
                'Proposição de soluções inovadoras'
            ],
            milestones: [
                { date: '2025-02', title: 'Convite para participação', status: 'completed' },
                { date: '2025-02', title: 'Preparação técnica', status: 'completed' },
                { date: '2025-02', title: 'Participação no evento', status: 'completed' },
                { date: '2025-03', title: 'Follow-up de compromissos', status: 'current' }
            ],
            image: project1
        }
    };

    const project = projects[id];

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <X className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{t.projects.projectNotFound}</h2>
                    <p className="text-gray-600 mb-6">{t.projects.projectNotFoundDesc}</p>
                    <Link to="/projects" className="inline-flex items-center gap-2 text-[#dc9859] font-medium">
                        <ArrowLeft className="w-5 h-5" />
                        {t.projects.backToProjects}
                    </Link>
                </div>
            </div>
        );
    }

    // Função para renderizar o skeleton loader
    const renderSkeleton = () => (
        <div className="animate-pulse">
            <div className="h-[600px] w-full bg-gray-300 mb-8"></div>
            <div className="container mx-auto px-4 md:px-8">
                <div className="h-8 bg-gray-300 w-1/4 mb-4 rounded"></div>
                <div className="h-12 bg-gray-300 w-3/4 mb-6 rounded"></div>
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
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

    // Funções para controlar o modal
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
    useEffect(() => {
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

    // Função para compartilhamento
    const handleShare = (platform) => {
        const url = window.location.href;
        const title = project.title;
        const text = project.description;
        
        switch (platform) {
            case 'copy':
                navigator.clipboard.writeText(url);
                setShareTooltip('Link copiado!');
                setTimeout(() => setShareTooltip(''), 2000);
                break;
            case 'facebook':
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
                break;
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`);
                break;
            case 'linkedin':
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
                break;
            default:
                break;
        }
    };

    // Projectos relacionados
    const relatedProjects = Object.values(projects)
        .filter(p => p.category === project.category && p.id !== project.id)
        .slice(0, 2);

    if (isLoading) {
        return renderSkeleton();
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Modal de Imagem */}
            <ImageModal
                isOpen={modalOpen}
                image={project.gallery[selectedImageIndex]}
                images={project.gallery}
                onClose={closeModal}
                onNext={nextImage}
                onPrev={prevImage}
                totalImages={project.gallery.length}
                currentIndex={selectedImageIndex}
            />

            {/* Hero Section Melhorada */}
            <div className="relative h-[800px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <Link
                            to="/projects"
                            className="inline-flex items-center text-white mb-6 hover:text-gray-200 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                            {t.projects.backToProjects}
                        </Link>
                        
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                                {getCategoryIcon(project.category)}
                                {getCategoryName(project.category, t)}
                            </div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                                <Clock className="w-4 h-4" />
                                {project.status}
                            </div>
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            {project.title}
                        </h1>

                        <p className="text-xl text-white/90 mb-8 max-w-3xl leading-relaxed">
                            {project.description}
                        </p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                                    <MapPin className="w-4 h-4" />
                                    {t.projects.location}
                                </div>
                                <div className="text-white font-semibold">{project.location}</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                                    <Calendar className="w-4 h-4" />
                                    {t.projects.year}
                                </div>
                                <div className="text-white font-semibold">{project.year}</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                                    <Users className="w-4 h-4" />
                                    {t.projects.client}
                                </div>
                                <div className="text-white font-semibold">{project.client}</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                                    <Clock className="w-4 h-4" />
                                    {t.projects.duration}
                                </div>
                                <div className="text-white font-semibold">{project.duration}</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Decoração */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full animate-pulse hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full hidden md:block"></div>
            </div>

            {/* Navigation Tabs Melhoradas */}
            <div className="sticky top-0 z-30 bg-white border-b shadow-sm">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex overflow-x-auto no-scrollbar">
                        {[
                            { id: 'overview', label: t.projects.overview, icon: FileText },
                            { id: 'gallery', label: t.projects.gallery, icon: Camera },
                            { id: 'specifications', label: t.projects.specifications, icon: Settings },
                            { id: 'impact', label: t.projects.impact, icon: TrendingUp },
                            { id: 'team', label: t.projects.teamTab, icon: Users },
                            { id: 'timeline', label: t.projects.timeline, icon: Clock }
                        ].map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button 
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)} 
                                    className={`flex items-center gap-2 px-4 py-4 font-medium border-b-2 transition-colors whitespace-nowrap ${
                                        activeTab === tab.id 
                                            ? 'border-[#dc9859] text-[#dc9859]' 
                                            : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Content Principal */}
            <div className="container mx-auto px-4 md:px-8 py-12">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Conteúdo Principal */}
                    <div className="lg:col-span-2">
                        {/* Overview */}
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                <section className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                            <h2 className="text-2xl font-bold">{t.projects.overview}</h2>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {project.highlights.map((highlight, index) => (
                                                <span 
                                                    key={index}
                                                    className="px-3 py-1 bg-[#dc9859]/10 text-[#dc9859] rounded-full text-sm font-medium"
                                                >
                                                    {highlight}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                                        {project.longDescription}
                                    </p>
                                    
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {project.specifications.slice(0, 6).map((spec, index) => (
                                            <div 
                                                key={index} 
                                                className="border border-gray-100 rounded-lg p-5 hover:shadow-md transition-all hover:border-[#dc9859]/30 group"
                                            >
                                                <h3 className="text-sm text-gray-500 mb-1 group-hover:text-[#dc9859] transition-colors">
                                                    {spec.title}
                                                </h3>
                                                <p className="font-semibold text-gray-800">{spec.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-4 mt-8">
                                        <button 
                                            onClick={() => setActiveTab('gallery')}
                                            className="px-6 py-3 bg-[#dc9859] text-white rounded-lg hover:bg-[#b37a47] transition-colors flex items-center gap-2 group"
                                        >
                                            <Camera className="w-5 h-5" />
                                            Ver Galeria
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <button 
                                            onClick={() => setActiveTab('specifications')}
                                            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                                        >
                                            <Settings className="w-5 h-5" />
                                            Ver Especificações
                                        </button>
                                        <Link 
                                            to="/contact"
                                            className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                                        >
                                            <Mail className="w-5 h-5" />
                                            Solicitar Informações
                                        </Link>
                                    </div>
                                </section>
                            </div>
                        )}

                        {/* Galeria Melhorada */}
                        {activeTab === 'gallery' && (
                            <section className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                        <h2 className="text-2xl font-bold">{t.projects.projectGallery}</h2>
                                    </div>
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                                        {project.gallery.length} imagens
                                    </span>
                                </div>

                                {/* Grid Principal da Galeria */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    {/* Imagem Principal */}
                                    <div 
                                        className="md:col-span-2 relative group cursor-pointer rounded-xl overflow-hidden shadow-md border border-gray-100"
                                        onClick={() => openModal(0)}
                                    >
                                        <img 
                                            src={project.gallery[0]}
                                            alt="Imagem principal do projectos"
                                            className="w-full h-80 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                            <div className="p-6 w-full">
                                                <span className="inline-flex items-center gap-2 text-white font-medium bg-black/30 rounded-lg px-4 py-2 backdrop-blur-sm">
                                                    <Eye className="w-5 h-5" />
                                                    Ver em tamanho completo
                                                </span>
                                            </div>
                                        </div>
                                        <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                            <ZoomIn className="w-5 h-5 text-gray-700" />
                                        </div>
                                    </div>

                                    {/* Grade de Thumbnails */}
                                    {project.gallery.slice(1, 5).map((image, index) => (
                                        <div 
                                            key={index + 1}
                                            className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md border border-gray-100 aspect-video"
                                            onClick={() => openModal(index + 1)}
                                        >
                                            <img 
                                                src={image}
                                                alt={`Imagem ${index + 2} do projectos`}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <span className="inline-flex items-center gap-2 text-white font-medium bg-black/50 px-3 py-2 rounded-lg backdrop-blur-sm text-sm">
                                                    <Camera className="w-4 h-4" />
                                                    Ver imagem
                                                </span>
                                            </div>
                                            <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                                                {index + 2}/{project.gallery.length}
                                            </div>
                                        </div>
                                    ))}

                                    {/* Botão Ver Mais */}
                                    {project.gallery.length > 5 && (
                                        <div 
                                            className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md border border-gray-100 aspect-video bg-gradient-to-br from-[#dc9859]/10 to-[#dc9859]/20 flex items-center justify-center"
                                            onClick={() => openModal(5)}
                                        >
                                            <div className="text-center">
                                                <div className="w-12 h-12 bg-[#dc9859]/20 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#dc9859]/30 transition-colors">
                                                    <Camera className="w-6 h-6 text-[#dc9859]" />
                                                </div>
                                                <span className="text-[#dc9859] font-semibold">
                                                    +{project.gallery.length - 5} imagens
                                                </span>
                                                <p className="text-sm text-gray-500 mt-1">Clique para ver todas</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Controles da Galeria */}
                                <div className="flex items-center justify-between pt-6 border-t">
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Camera className="w-4 h-4" />
                                        <span>Use as setas do teclado para navegar no modal</span>
                                    </div>
                                    <button 
                                        onClick={() => openModal(0)}
                                        className="px-4 py-2 bg-[#dc9859]/10 text-[#dc9859] rounded-lg hover:bg-[#dc9859]/20 transition-colors flex items-center gap-2"
                                    >
                                        <Eye className="w-4 h-4" />
                                        Visualizar Slideshow
                                    </button>
                                </div>
                            </section>
                        )}

                        {/* Especificações Técnicas */}
                        {activeTab === 'specifications' && (
                            <section className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-2xl font-bold">{t.projects.technicalSpecs}</h2>
                                </div>
                                
                                <div className="space-y-8">
                                    {/* Especificações Principais */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                            <Wrench className="w-5 h-5 text-[#dc9859]" />
                                            Especificações Gerais
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {project.specifications.map((spec, index) => (
                                                <div 
                                                    key={index} 
                                                    className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:shadow-md transition-all hover:border-[#dc9859]/30"
                                                >
                                                    <div className="text-sm text-gray-600 mb-1">{spec.title}</div>
                                                    <div className="font-semibold text-gray-900">{spec.value}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Especificações Técnicas Detalhadas */}
                                    {project.technicalSpecs && (
                                        <div>
                                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                                <Target className="w-5 h-5 text-[#dc9859]" />
                                                Detalhes Técnicos
                                            </h3>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {Object.entries(project.technicalSpecs).map(([key, value], index) => (
                                                    <div 
                                                        key={index} 
                                                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100 hover:shadow-md transition-all"
                                                    >
                                                        <div className="text-sm text-blue-600 mb-1 font-medium">{key}</div>
                                                        <div className="font-semibold text-gray-900">{value}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </section>
                        )}

                        {/* Impacto do Projecto */}
                        {activeTab === 'impact' && (
                            <section className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-2xl font-bold">{t.projects.impactAndBenefits}</h2>
                                </div>
                                
                                <p className="text-gray-600 mb-8 text-lg">
                                    Este projectos gera diversos benefícios econômicos, sociais e ambientais para Angola:
                                </p>

                                <div className="space-y-6">
                                    {/* Impactos Positivos */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5 text-green-600" />
                                            Impactos Positivos
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {project.impact.map((item, index) => (
                                                <div 
                                                    key={index} 
                                                    className="flex items-start gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border border-green-100"
                                                >
                                                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                        <Check className="w-5 h-5 text-green-600" />
                                                    </div>
                                                    <p className="text-gray-700">{item}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Desafios */}
                                    {project.challenges && (
                                        <div>
                                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                                <Target className="w-5 h-5 text-orange-600" />
                                                Desafios e Soluções
                                            </h3>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {project.challenges.map((challenge, index) => (
                                                    <div 
                                                        key={index} 
                                                        className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors border border-orange-100"
                                                    >
                                                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                            <span className="text-orange-600 text-sm font-bold">{index + 1}</span>
                                                        </div>
                                                        <p className="text-gray-700">{challenge}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </section>
                        )}

                        {/* Equipa */}
                        {activeTab === 'team' && (
                            <section className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-2xl font-bold">{t.projects.projectTeam}</h2>
                                </div>
                                
                                <p className="text-gray-600 mb-8 text-lg">
                                    Conheça os profissionais responsáveis pelo sucesso deste projectos:
                                </p>
                                
                                <div className="grid md:grid-cols-2 gap-6">
                                    {project.team.map((member, index) => (
                                        <div 
                                            key={index} 
                                            className="flex items-center gap-4 p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl border border-gray-100 hover:shadow-lg transition-all hover:border-[#dc9859]/30 group"
                                        >
                                            <div className="w-16 h-16 bg-[#dc9859]/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#dc9859]/20 transition-colors">
                                                <span className="text-[#dc9859] text-2xl font-bold">
                                                    {member.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg group-hover:text-[#dc9859] transition-colors">
                                                    {member.name}
                                                </h3>
                                                <p className="text-gray-600">{member.role}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Timeline/Cronograma */}
                        {activeTab === 'timeline' && project.milestones && (
                            <section className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-2xl font-bold">{t.projects.projectTimeline}</h2>
                                </div>
                                
                                <div className="space-y-6">
                                    {project.milestones.map((milestone, index) => (
                                        <div key={index} className="flex items-start gap-4">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                                milestone.status === 'completed' ? 'bg-green-100 text-green-600' :
                                                milestone.status === 'current' ? 'bg-[#dc9859] text-white' :
                                                'bg-gray-100 text-gray-400'
                                            }`}>
                                                {milestone.status === 'completed' ? 
                                                    <Check className="w-5 h-5" /> :
                                                    <span className="text-sm font-bold">{index + 1}</span>
                                                }
                                            </div>
                                            <div className="flex-1 pb-6">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3 className={`font-semibold ${
                                                        milestone.status === 'current' ? 'text-[#dc9859]' : 'text-gray-900'
                                                    }`}>
                                                        {milestone.title}
                                                    </h3>
                                                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                        {milestone.date}
                                                    </span>
                                                </div>
                                                {index < project.milestones.length - 1 && (
                                                    <div className={`w-px h-6 ml-4 ${
                                                        milestone.status === 'completed' ? 'bg-green-200' : 'bg-gray-200'
                                                    }`} />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Sidebar Melhorada */}
                    <div className="space-y-6">
                        <div className="sticky top-24 space-y-6">
                            {/* Ações Rápidas */}
                            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-[#dc9859]" />
                                    {t.projects.quickActions}
                                </h3>
                                <div className="space-y-3">
                                    <button 
                                        onClick={() => setIsBookmarked(!isBookmarked)}
                                        className={`flex items-center justify-between w-full p-3 rounded-lg transition-colors ${
                                            isBookmarked 
                                                ? 'bg-[#dc9859] text-white' 
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        <span className="font-medium">
                                            {isBookmarked ? t.projects.favorited : t.projects.favorite}
                                        </span>
                                        <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                                    </button>
                                    
                                    <div className="relative">
                                        <button 
                                            onClick={() => handleShare('copy')}
                                            className="flex items-center justify-between w-full p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                        >
                                            <span className="font-medium">{t.projects.share}</span>
                                            <Share2 className="w-5 h-5" />
                                        </button>
                                        {shareTooltip && (
                                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap">
                                                {shareTooltip}
                                            </div>
                                        )}
                                    </div>
                                    
                                    <Link 
                                        to="/contact"
                                        className="flex items-center justify-between w-full p-3 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
                                    >
                                        <span className="font-medium">{t.projects.talkToUs}</span>
                                        <Mail className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Compartilhamento Social */}
                            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <Share2 className="w-5 h-5 text-[#dc9859]" />
                                    {t.projects.shareProject}
                                </h3>
                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => handleShare('facebook')}
                                        className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors hover:-translate-y-1 duration-300"
                                    >
                                        <Facebook className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => handleShare('twitter')}
                                        className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors hover:-translate-y-1 duration-300"
                                    >
                                        <Twitter className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => handleShare('linkedin')}
                                        className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 text-white hover:bg-blue-800 transition-colors hover:-translate-y-1 duration-300"
                                    >
                                        <Linkedin className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => handleShare('copy')}
                                        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors hover:-translate-y-1 duration-300"
                                    >
                                        <Copy className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                            
                            {/* Informações do Projecto */}
                            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-[#dc9859]" />
                                    {t.projects.projectDetailsLabel}
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-gray-600">{t.projects.status}</span>
                                        <span className="font-medium text-[#dc9859]">{project.status}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-gray-600">{t.projects.client}</span>
                                        <span className="font-medium">{project.client}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-gray-600">{t.projects.duration}</span>
                                        <span className="font-medium">{project.duration}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2">
                                        <span className="text-gray-600">{t.common.category}</span>
                                        <span className="font-medium">{getCategoryName(project.category, t)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Projectos Relacionados */}
                            {relatedProjects.length > 0 && (
                                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <Building2 className="w-5 h-5 text-[#dc9859]" />
                                        {t.projects.relatedProjects}
                                    </h3>
                                    <div className="space-y-4">
                                        {relatedProjects.map((relatedProject) => (
                                            <Link 
                                                key={relatedProject.id} 
                                                to={`/projects/${relatedProject.id}`}
                                                className="block group"
                                            >
                                                <div className="flex gap-3 hover:bg-gray-50 p-3 rounded-lg transition-colors">
                                                    <img
                                                        src={relatedProject.image}
                                                        alt={relatedProject.title}
                                                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-semibold group-hover:text-[#dc9859] transition-colors line-clamp-2 text-sm">
                                                            {relatedProject.title}
                                                        </h4>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            {relatedProject.status} • {relatedProject.year}
                                                        </p>
                                                        <span className="text-[#dc9859] text-xs font-medium flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            Ver projectos
                                                            <ArrowRight className="w-3 h-3" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* CTA Card */}
                            <div className="bg-gradient-to-br from-[#673d1d] to-[#dc9859] rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Phone className="w-5 h-5" />
                                        <h2 className="text-lg font-bold">{t.projects.interested}</h2>
                                    </div>
                                    <p className="text-white/90 mb-6 text-sm">
                                        {t.projects.interestedDescription}
                                    </p>
                                    <Link
                                        to="/contact"
                                        className="w-full px-4 py-3 bg-white text-[#673d1d] rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group"
                                    >
                                        <span>{t.projects.contactUs}</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section Final */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={project.image} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
                </div>

                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <div className="max-w-4xl mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                            <Building2 className="w-8 h-8 text-[#dc9859]" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            {t.projects.ctaTitle}
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            {t.projects.ctaDescription}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/projects"
                                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    {t.projects.viewAllProjects}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                            <Link
                                to="/contact"
                                className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {t.projects.contactUs}
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
                
                {/* Decoração */}
                <div className="absolute bottom-10 left-10 w-40 h-40 border-4 border-white/10 rounded-full hidden md:block"></div>
                <div className="absolute top-10 right-10 w-20 h-20 border-2 border-white/10 rounded-full hidden md:block"></div>
            </section>

            {/* Custom Styles */}
            <style jsx>{`
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default ProjectDetail;