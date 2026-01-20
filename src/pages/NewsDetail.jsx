import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Calendar, Clock, Tag, Share2, Facebook, Twitter, Linkedin, 
  ArrowRight, X, ChevronLeft, ChevronRight, Camera, User, MessageCircle,
  Heart, Bookmark, Copy, PenSquare, Mail, Bell, Eye, ArrowUpRight
} from 'lucide-react';

import MineaImg from "../assets/MINEA/CAPA 11º CONSELHO CONSULTIVO.jpg"    
import MineaImg2 from "../assets/MINEA/_MG_4408.jpg"   
import MineaImg3 from "../assets/MINEA/_MG_4929.jpg"   
import MineaImg4 from "../assets/MINEA/847A4572.jpg" 
import MineaImg5 from "../assets/MINEA/847A4660.jpg"    

import Barragem from '../assets/Barragem/DJI_0212.jpg';
import Barragem1 from '../assets/Barragem/DJI_0078.jpg';
import Barragem2 from '../assets/Barragem/DJI_0260.jpg';
import Barragem3 from '../assets/Barragem/847A0910.jpg';
import Barragem4 from '../assets/Barragem/847A0008.jpg';

import sustentability from '../assets/pen-4969580_1920.jpg';
import { useNavigate } from 'react-router-dom';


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

const NewsDetail = ({ newsId }) => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [shareTooltip, setShareTooltip] = useState(false);
    
    // Simula a obtenção do ID da URL se não for passado como prop
    const getCurrentNewsId = () => {
        if (newsId) return newsId;
        
        // Simula a extração do ID da URL atual
        const currentPath = window.location.pathname;
        const matches = currentPath.match(/\/news\/(\d+)/);
        return matches ? matches[1] : "1";
    };
    
    const currentNewsId = getCurrentNewsId();
    
    // Simulação de carregamento
    useEffect(() => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, [currentNewsId]);
    
    // Estado para o modal de galeria
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    // Funções de navegação simuladas
    const handleNavigation = (path) => {
        navigate(`${path}`);
    };

    // Dados das notícias atualizados com informações corretas da COPIA GROUP
    const newsData = {
        1: {
            title: '11º CONSELHO CONSULTIVO DO MINEA',
            category: 'Eventos',
            date: '25 Fev 2025',
            readTime: '6 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: MineaImg,
            gallery: [MineaImg2,MineaImg3,MineaImg4,MineaImg5],
            content: `
                <p>A COPIA Group of Companies, S.A., na qualidade de entidade ativa no setor da construção e fiscalização de infraestruturas energéticas, participou no 11º Conselho Consultivo do Ministério da Energia e Águas (MINEA), realizado na cidade do Soyo, província do Zaire.</p>
                
                <h2>Participação Estratégica no Setor Energético</h2>
                <p>A presença da empresa reafirma o seu compromisso com as políticas públicas de desenvolvimento do setor energético nacional. O evento reuniu altas entidades governamentais, técnicos, especialistas e operadores estratégicos, com o objetivo de analisar os principais desafios e perspectivas do setor.</p>

                <h2>Papel da COPIA Group no Desenvolvimento Energético</h2>
                <p>A participação da CGC neste fórum reflete o reconhecimento do seu papel como parceira ativa em projectos estruturantes e como interveniente direto na fiscalização de grandes empreitadas. Representada por membros da sua Direção Técnica e Administrativa, a empresa contribuiu para as discussões em torno da sustentabilidade energética, transição para fontes renováveis e eficiência na execução de obras públicas.</p>

                <h2>Compromissos e Objetivos</h2>
                <p>A COPIA Group of Companies reitera o seu compromisso com os objetivos traçados pelo MINEA, reforçando a sua aposta na excelência técnica, na inovação e na cooperação institucional, colocando-se ao serviço de um setor energético mais forte, moderno e sustentável.</p>
            `,
            tags: ['MINEA', 'Energia', 'Desenvolvimento', 'Conselho Consultivo', 'Soyo'],
            relatedNews: [
                {
                    id: 2,
                    title: 'Aproveitamento Hidroelétrico de Caculo Cabaça - Projecto Estratégico',
                    date: '15 Mar 2024',
                    image: '/api/placeholder/600/400'
                },
            ]
        },
        2: {
            title: 'Aproveitamento Hidroelétrico de Caculo Cabaça - Projecto Estratégico',
            category: 'Projectos',
            date: '15 Mar 2024',
            readTime: '5 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: Barragem,
            gallery: [Barragem1,Barragem2,Barragem3,Barragem4],
            content: `
                <p>O aproveitamento hidroelétrico de Caculo Cabaça com 2.172 MW de capacidade instalada é o terceiro escalão da cascata do troço médio do rio Kwanza, estando localizado 19 KM a jusante de Laúca e 70 KM a montante de Cambambe, e acerca de 260 KM a sudeste da cidade de Luanda.</p>
                
                <h2>Consórcio AIBC - Liderança em Fiscalização</h2>
                <p>Entre os marcos mais relevantes do nosso percurso, destaca-se o facto de a COPIA Group of Companies, S.A. liderar, com brio, mestria e orgulho, um Consórcio de Fiscalização de Obras Civis, composto por quatro (4) empresas, denominado AIBC (Angostar, Intertechne, Baran Group e COPIA Group of Companies, S.A).</p>

                <h2>Responsabilidade e Impacto</h2>
                <p>Este consórcio tem a responsabilidade de fiscalizar a maior obra de construção civil em curso no país. O trabalho desenvolvido visa garantir que cada etapa da construção decorra em estrita conformidade com os requisitos técnicos, legais e contratuais exigidos, assegurando a qualidade e segurança da infraestrutura.</p>

                <h2>Especificações Técnicas</h2>
                <p>Com altura da barragem de 130 metros e capacidade de armazenamento de 440 milhões de metros cúbicos de água, este projectos representa um marco significativo para a matriz energética de Angola, com previsão de conclusão em 2027.</p>
            `,
            tags: ['Energia', 'Hidroelétrica', 'AIBC', 'Infraestrutura', 'Kwanza'],
            relatedNews: [
                {
                    id: 1,
                    title: '11º CONSELHO CONSULTIVO DO MINEA',
                    date: '25 Fev 2025',
                    image: '/api/placeholder/600/400'
                },
            ]
        },
        3: {
            title: 'Consórcio AIBC: Fiscalização Especializada em Grandes Projectos',
            category: 'Empresa',
            date: '10 Mar 2024',
            readTime: '4 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: sustentability,
            gallery: [sustentability, sustentability],
            content: `
                <p>A COPIA Group of Companies atende, com igual dedicação e profissionalismo, os setores público e privado, com destaque para parcerias com entidades governamentais, empresas de médio e grande porte, e também o público em geral.</p>
                
                <h2>Equipa Técnica Qualificada</h2>
                <p>Estamos disponíveis para colaborar em futuros projectos, colocando à disposição dos nossos clientes uma equipa técnica qualificada, composta por profissionais nacionais e expatriados, com vasta experiência no acompanhamento e fiscalização de obras civis de grande dimensão.</p>

                <h2>Histórico de Excelência</h2>
                <p>A CGC conta, ainda, com um histórico sólido de participação ativa na fiscalização de obras públicas estruturantes, desempenhando um papel fundamental na elevação dos padrões de engenharia e fiscalização em Angola.</p>
            `,
            tags: ['Fiscalização', 'Consórcio', 'Qualidade', 'Obras Civis'],
            relatedNews: [
                {
                    id: 1,
                    title: '11º CONSELHO CONSULTIVO DO MINEA',
                    date: '25 Fev 2025',
                    image: '/api/placeholder/600/400'
                },
                {
                    id: 2,
                    title: 'Aproveitamento Hidroelétrico de Caculo Cabaça - Projecto Estratégico',
                    date: '15 Mar 2024',
                    image: '/api/placeholder/600/400'
                }
            ]
        },
        4: {
            title: 'Controle de Qualidade em Aquisição Sísmica Onshore',
            category: 'Serviços',
            date: '5 Mar 2024',
            readTime: '4 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: '/api/placeholder/800/500',
            gallery: ['/api/placeholder/800/500', '/api/placeholder/600/400', '/api/placeholder/700/450'],
            content: `
                <p>A CGC, S.A faz a supervisão de procedimentos técnicos, operacionais e de segurança ao longo de toda a campanha sísmica, garantindo rigor técnico na aquisição de dados geofísicos.</p>
                
                <h2>Planejamento Pré-Aquisição</h2>
                <p>Nossos serviços incluem revisão de projectos com análise do plano de aquisição (disposição do levantamento, parâmetros de aquisição, área de estudo), verificação de equipamentos através da inspeção de fontes (vibradores, explosivos), receptores (geofones), sistemas de gravação e GPS.</p>

                <h2>Controle Diário de Campo</h2>
                <p>Realizamos verificação da geometria com correção da posição dos receptores e fontes segundo o planejamento, análise da qualidade do sinal através da relação sinal-ruído, coerência entre traços e forma de onda, e monitoramento do desempenho da fonte.</p>

                <h2>Pós-Aquisição e Relatórios</h2>
                <p>Executamos QC de dados brutos com detecção de gaps, spikes, ruído incoerente, offsets perdidos, além de georreferenciamento e validação das coordenadas GPS de fontes e receptores, garantindo a comunicação eficiente com a equipa de processamento.</p>
            `,
            tags: ['Sísmica', 'Geofísica', 'QC', 'Onshore', 'Dados'],
            relatedNews: [
                {
                    id: 5,
                    title: 'Serviços de Topografia e Geociências com Tecnologia GNSS',
                    date: '1 Mar 2024',
                    image: '/api/placeholder/600/400'
                },
                {
                    id: 6,
                    title: 'Magnetometria e Gravimetria: Avanços em Geociências',
                    date: '25 Fev 2024',
                    image: '/api/placeholder/600/400'
                }
            ]
        },
        5: {
            title: 'Serviços de Topografia e Geociências com Tecnologia GNSS',
            category: 'Serviços',
            date: '1 Mar 2024',
            readTime: '5 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: '/api/placeholder/800/500',
            gallery: ['/api/placeholder/800/500', '/api/placeholder/600/400'],
            content: `
                <p>Com tecnologia de precisão e análise geoespacial avançada, a CGC assegura serviços topográficos fundamentais para a engenharia energética e geológica.</p>
                
                <h2>Levantamento Topográfico</h2>
                <p>Medimos a posição e a altitude de pontos no terreno, para o planejamento da localização de sondas, estradas, oleodutos e bases operacionais. Garantimos que os poços sejam perfurados nos locais corretos, segundo dados sísmicos e geológicos.</p>

                <h2>Construção de Infraestruturas</h2>
                <p>A topografia auxilia no nivelamento e alinhamento de plataformas petrolíferas, bases logísticas, refinarias, linhas de transmissão e oleodutos, assegurando precisão técnica em cada projectos.</p>

                <h2>Monitoramento por GNSS</h2>
                <p>Utilizamos sistemas como GPS, GLONASS para posicionamento de alta precisão, com monitoramento contínuo de estruturas para detectar deformações ou deslocamentos, garantindo a segurança e integridade das instalações.</p>
            `,
            tags: ['Topografia', 'GNSS', 'Geociências', 'Precisão', 'Monitoramento'],
            relatedNews: [
                {
                    id: 4,
                    title: 'Controle de Qualidade em Aquisição Sísmica Onshore',
                    date: '5 Mar 2024',
                    image: '/api/placeholder/600/400'
                },
                {
                    id: 6,
                    title: 'Magnetometria e Gravimetria: Avanços em Geociências',
                    date: '25 Fev 2024',
                    image: '/api/placeholder/600/400'
                }
            ]
        },
        6: {
            title: 'Magnetometria e Gravimetria: Avanços em Geociências',
            category: 'Serviços',
            date: '25 Fev 2024',
            readTime: '5 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: '/api/placeholder/800/500',
            gallery: ['/api/placeholder/800/500', '/api/placeholder/700/450', '/api/placeholder/600/400'],
            content: `
                <p>A CGC, S.A. amplia a sua atuação com soluções especializadas em Magnetometria e Gravimetria, contribuindo para a leitura estratégica do território e o avanço das geociências em Angola.</p>
                
                <h2>Magnetometria Avançada</h2>
                <p>Apresentamos os dados em mapas de anomalias magnéticas, oferecendo suporte no mapeamento de falhas e intrusões, arqueologia com identificação de estruturas enterradas, e estudos tectônicos e vulcânicos. Realizamos verificação de calibração diária dos magnetômetros e registos de ruído ambiental.</p>

                <h2>Gravimetria de Precisão</h2>
                <p>Nossos resultados são apresentados em mapas de anomalias gravimétricas, identificação de bacias sedimentares para exploração de petróleo, estudo de estruturas profundas (falhas, dobras, intrusões), e investigação de cavidades subterrâneas e pesquisa hidrogeológica.</p>

                <h2>Controle de Qualidade</h2>
                <p>Executamos testes regulares com linhas base e travessias repetidas para assegurar estabilidade dos valores de gravidade e gravidade de gradiente, com verificação de correções GPS e compensações de movimento, mantendo filtros e decimações adequadas.</p>
            `,
            tags: ['Magnetometria', 'Gravimetria', 'Geociências', 'Mapeamento', 'Qualidade'],
            relatedNews: [
                {
                    id: 4,
                    title: 'Controle de Qualidade em Aquisição Sísmica Onshore',
                    date: '5 Mar 2024',
                    image: '/api/placeholder/600/400'
                },
                {
                    id: 5,
                    title: 'Serviços de Topografia e Geociências com Tecnologia GNSS',
                    date: '1 Mar 2024',
                    image: '/api/placeholder/600/400'
                }
            ]
        },
        7: {
            title: 'Projecto Bereshit: Inovação em Turismo Sustentável',
            category: 'Projectos',
            date: '20 Fev 2024',
            readTime: '6 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: '/api/placeholder/800/500',
            gallery: ['/api/placeholder/800/500', '/api/placeholder/700/450', '/api/placeholder/600/400'],
            content: `
                <p>Bereshit é mais que um conjunto turístico — é o início de uma nova forma de viver o descanso. Inserido num cenário natural deslumbrante, oferece conforto, exclusividade e uma ligação profunda com o que há de mais essencial: a tranquilidade, natureza, saúde e bem-estar.</p>
                
                <h2>Conceito e Visão</h2>
                <p>Um conjunto turístico batizado de "Bereshit" encapsula a essência da experiência que o local oferece, focando na origem da experiência, prometendo algo fundamental — o início de uma nova jornada ou de memórias inesquecíveis para os hóspedes.</p>

                <h2>Conexão com a Natureza</h2>
                <p>Se o local tem paisagens naturais intocadas, "Bereshit" pode remeter à beleza primordial e à harmonia da criação, sugerindo que o empreendimento foi construído sobre princípios sólidos, oferecendo uma experiência genuína e autêntica.</p>

                <h2>Arquitetura e Sustentabilidade</h2>
                <p>O projectos utiliza materiais naturais, orgânicos e sustentáveis que remetem à terra e à natureza. Linhas que se integram à paisagem, oferecendo experiências como caminhadas e trilhas, gastronomia com ingredientes locais, e atividades de bem-estar que promovem a reconexão consigo mesmo e com a natureza.</p>
            `,
            tags: ['Turismo', 'Sustentabilidade', 'Bereshit', 'Natureza', 'Bem-estar'],
            relatedNews: [
                {
                    id: 8,
                    title: 'Paisagismo e Arranjos Exteriores Sustentáveis',
                    date: '15 Fev 2024',
                    image: '/api/placeholder/600/400'
                },
                {
                    id: 1,
                    title: '11º CONSELHO CONSULTIVO DO MINEA',
                    date: '25 Fev 2025',
                    image: '/api/placeholder/600/400'
                }
            ]
        },
        8: {
            title: 'Paisagismo e Arranjos Exteriores Sustentáveis',
            category: 'Serviços',
            date: '15 Fev 2024',
            readTime: '4 min',
            author: 'Jefferson Neto',
            authorRole: 'Redator Institucional',
            image: '/api/placeholder/800/500',
            gallery: ['/api/placeholder/800/500', '/api/placeholder/600/400'],
            content: `
                <p>A criação de um paisagismo e de arranjos exteriores bem planeados transforma qualquer área ao ar livre num espaço funcional e esteticamente agradável. Em Angola, onde o clima permite uma grande variedade de plantas, as possibilidades são vastas.</p>
                
                <h2>Elementos Essenciais</h2>
                <p>Para um projectos de paisagismo bem-sucedido, consideramos a vegetação com escolha de espécies nativas ou bem adaptadas ao clima local, elementos estruturais incluindo caminhos, decks, pérgulas, muros e cercas, e mobiliário exterior resistente às intempéries.</p>

                <h2>Iluminação e Pontos de Água</h2>
                <p>A iluminação noturna não só realça a beleza do jardim, como também aumenta a segurança. Pontos de água como fontes, lagos ornamentais ou cascatas adicionam um elemento relaxante e podem atrair fauna local, como pássaros.</p>

                <h2>Sustentabilidade e Impacto</h2>
                <p>Nossos projectos priorizam o uso de espécies nativas, sistemas de irrigação eficientes e materiais sustentáveis, contribuindo para a preservação do meio ambiente local e criando espaços que harmonizam com o ecossistema natural.</p>
            `,
            tags: ['Paisagismo', 'Sustentabilidade', 'Natureza', 'Arranjos', 'Ambiente'],
            relatedNews: [
                {
                    id: 7,
                    title: 'Projecto Bereshit: Inovação em Turismo Sustentável',
                    date: '20 Fev 2024',
                    image: '/api/placeholder/600/400'
                },
                {
                    id: 1,
                    title: '11º CONSELHO CONSULTIVO DO MINEA',
                    date: '25 Fev 2025',
                    image: '/api/placeholder/600/400'
                }
            ]
        }
    };

    const news = newsData[currentNewsId];

    if (!news) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <X className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Notícia não encontrada</h2>
                    <p className="text-gray-600 mb-6">A notícia que você está procurando não existe ou foi removida.</p>
                    <p className="text-sm text-gray-500 mb-4">ID solicitado: {currentNewsId}</p>
                    <button 
                        onClick={() => handleNavigation('/news')}
                        className="inline-flex items-center gap-2 text-[#dc9859] font-medium"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Voltar para a lista de notícias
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
            prevIndex === news.gallery.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevImage = () => {
        setSelectedImageIndex((prevIndex) => 
            prevIndex === 0 ? news.gallery.length - 1 : prevIndex - 1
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
            <div className="fixed bottom-4 left-4 z-40 bg-white rounded-lg shadow-lg p-3 border border-gray-200">
                <p className="text-xs font-medium text-gray-600 mb-2">Teste das Notícias:</p>
                <div className="flex gap-2">
                    {Object.keys(newsData).map((id) => (
                        <button
                            key={id}
                            onClick={() => {
                                window.history.pushState({}, '', `/news/${id}`);
                                window.location.reload();
                            }}
                            className={`px-2 py-1 text-xs rounded ${
                                currentNewsId === id 
                                    ? 'bg-[#dc9859] text-white' 
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            {id}
                        </button>
                    ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">ID atual: {currentNewsId}</p>
            </div>

            {/* Modal de Galeria */}
            <ImageModal 
                isOpen={modalOpen}
                image={news.gallery[selectedImageIndex]}
                onClose={closeModal}
                onNext={nextImage}
                onPrev={prevImage}
                totalImages={news.gallery.length}
                currentIndex={selectedImageIndex}
            />

            {/* Hero Section */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <button 
                            onClick={() => handleNavigation('/news')}
                            className="inline-flex items-center text-white mb-6 hover:text-gray-200 transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Voltar para Notícias
                        </button>
                        
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-4 backdrop-blur-sm">
                            <Tag className="w-4 h-4" />
                            {news.category}
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            {news.title}
                        </h1>
                        
                        <div className="flex flex-wrap items-center gap-6 text-white/90">
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Calendar className="w-4 h-4" />
                                {news.date}
                            </span>
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Clock className="w-4 h-4" />
                                {news.readTime} leitura
                            </span>
                            <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                <User className="w-4 h-4" />
                                {news.author}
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

                                {/* Author Info */}
                                <div className="flex items-center gap-4 mb-8 pb-8 border-b">
                                    <div className="w-16 h-16 bg-[#dc9859]/10 rounded-full flex items-center justify-center">
                                        <User className="w-8 h-8 text-[#dc9859]" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg">{news.author}</p>
                                        <p className="text-sm text-gray-500">{news.authorRole}</p>
                                    </div>
                                </div>

                                {/* Galeria de Imagens */}
                                {news.gallery && news.gallery.length > 0 && (
                                    <div className="mb-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                            <h3 className="text-lg font-bold">Galeria de Imagens</h3>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {news.gallery.map((image, index) => (
                                                <div 
                                                    key={index}
                                                    className="relative aspect-square cursor-pointer overflow-hidden rounded-xl group border border-gray-100"
                                                    onClick={() => openModal(index)}
                                                >
                                                    <img 
                                                        src={image}
                                                        alt={`Imagem ${index + 1}`}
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

                                {/* News Content */}
                                <div className="prose prose-lg max-w-none" 
                                    dangerouslySetInnerHTML={{ __html: news.content }}>
                                </div>

                                {/* Tags */}
                                <div className="mt-8 pt-8 border-t">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Tag className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold">Tags</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {news.tags.map((tag, index) => (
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
                                <div className="mt-8 pt-8 border-t">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Share2 className="w-5 h-5 text-[#dc9859]" />
                                        <h3 className="font-bold">Compartilhe esta notícia</h3>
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
                                    placeholder="Compartilhe seu pensamento sobre esta notícia..."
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
                       

                            {/* Recent News */}
                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                                    <h2 className="text-lg font-bold">Notícias Recentes</h2>
                                </div>
                                <div className="space-y-4">
                                    {Object.entries(newsData)
                                        .filter(([key]) => key !== currentNewsId)
                                        .slice(0, 3)
                                        .map(([key, item]) => (
                                            <button 
                                                key={key} 
                                                onClick={() => handleNavigation(`/news/${key}`)}
                                                className="block group w-full text-left"
                                            >
                                                <div className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                                    <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                                                    <div>
                                                        <h3 className="font-medium text-sm group-hover:text-[#dc9859] transition-colors line-clamp-1">
                                                            {item.title}
                                                        </h3>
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
                                        <h2 className="text-lg font-bold">Newsletter</h2>
                                    </div>
                                    <p className="text-white/90 mb-6 text-sm">
                                        Receba as últimas notícias e actualizações da COPIA Group diretamente no seu email.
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

            {/* More News Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex items-center gap-2 mb-12">
                        <div className="w-8 h-1 bg-[#dc9859] rounded-full"></div>
                        <h2 className="text-2xl font-bold">Mais Notícias</h2>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        {Object.entries(newsData)
                            .filter(([key]) => key !== currentNewsId)
                            .slice(0, 3)
                            .map(([key, item]) => (
                                <button 
                                    key={key} 
                                    onClick={() => handleNavigation(`/news/${key}`)}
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
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                            <Calendar className="w-4 h-4" />
                                            {item.date}
                                        </div>
                                        <h3 className="font-bold mb-2 text-lg group-hover:text-[#dc9859] transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                                            {item.content.replace(/<[^>]*>/g, '').slice(0, 100)}...
                                        </p>
                                        <div className="flex justify-end">
                                            <span className="inline-flex items-center gap-1 text-[#dc9859] font-medium text-sm group-hover:gap-2 transition-all">
                                                Ler mais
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
                            onClick={() => handleNavigation('/news')}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#dc9859]/10 text-[#dc9859] rounded-lg hover:bg-[#dc9859]/20 transition-colors font-medium"
                        >
                            Ver Todas as Notícias
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-24 relative">
                <div className="absolute inset-0 bg-[#673d1d] z-0">
                    <div className="absolute inset-0 bg-black/50 z-0"></div>
                    <img src={news.image} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
                </div>
                
                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                            <PenSquare className="w-8 h-8 text-[#dc9859]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Let's embrace the future together
                        </h2>
                        <p className="text-xl text-white/90 mb-10 leading-relaxed">
                            Acompanhe todas as novidades da COPIA Group of Companies e mantenha-se informado sobre nossos projectos e iniciativas.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => handleNavigation('/news')}
                                className="px-8 py-4 bg-white text-[#673d1d] font-semibold rounded-lg hover:bg-gray-100 transition-colors group"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    Ver Todas as Notícias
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
            `}</style>
        </div>
    );
};

export default NewsDetail;