import React from 'react';
import { Quote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import project1 from '../assets/pen-4969580_1920.jpg';

const CGCStory = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Magazine Header */}

            {/* Main Content */}
            <main className=" w-full">
                {/* Cover Story */}
                <article className="bg-white  shadow-sm overflow-hidden mb-12">
                    <div className="aspect-video h-screen max-h-[800px]  w-full relative">
                        <img
                            src={project1}
                            alt="CGC Cover"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                            <div className="absolute bottom-8 left-8 right-8 text-white">
                                <h2 className="text-4xl font-bold mb-4">
                                    Da Sonangol para o Mundo
                                </h2>
                                <p className="text-lg">
                                    A jornada de Adilson Nelumba e a criação da COPIA Group Companies
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12">
                        <div className="max-w-3xl mx-auto">
                            <div className="prose prose-lg">
                                <p className="text-xl font-medium text-gray-900 mb-6">
                                    Em 2015, quando Angola necessitava de novos empreendedores, nasceu a COPIA Group 
                                    Companies, fruto da visão e determinação de um jovem engenheiro que ousou sonhar grande.
                                </p>

                                <div className="my-8 border-l-4 border-blue-600 pl-6 py-4">
                                    <Quote className="w-8 h-8 text-blue-600 mb-4" />
                                    <p className="text-xl italic text-gray-700">
                                        "Deixei a Sonangol para empreender naquilo que era o meu sonho e hoje sou um empresário."
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">— Adilson Nelumba, Fundador</p>
                                </div>

                                <h3 className="text-2xl font-bold mt-8 mb-4">O Nascimento de um Sonho</h3>
                                <p>
                                    Nascido em 6 de Março de 1983, no bairro Nelito Soares distrito do Rangel, em Luanda, 
                                    Adilson Nelumba desde cedo alimentava o sonho de ser um empreendedor de sucesso. Após 
                                    concluir sua formação em Engenharia de Petróleos na Universidade Jean Piaget, ele 
                                    decidiu transformar seu sonho em realidade.
                                </p>

                                <h3 className="text-2xl font-bold mt-8 mb-4">A Origem do Nome</h3>
                                <p>
                                    O nome COPIA tem uma história especial, inspirado na deusa romana Cornucopia - símbolo 
                                    de abundância. Esta escolha reflete os valores fundamentais da empresa: prosperidade, 
                                    respeito, dedicação e entrega.
                                </p>

                                {/* Project Highlight */}
                                <div className="bg-gray-50 p-8 rounded-xl my-12">
                                    <h3 className="text-2xl font-bold mb-6">Caculo Cabaça: Um Marco na História</h3>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <p className="text-gray-700">
                                                O aproveitamento hidroelétrico de Caculo Cabaça representa um dos maiores 
                                                Projectos da COPIA Group. Com 2.172 MW de capacidade instalada, é o terceiro 
                                                escalão da cascata do troço médio do rio Kwanza.
                                            </p>
                                            <ul className="mt-4 space-y-2">
                                                <li className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                                    <span>2.170 Megawatts de capacidade</span>
                                                </li>
                                                <li className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                                    <span>19KM a jusante do Laúca</span>
                                                </li>
                                                <li className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                                    <span>Conclusão prevista para 2027</span>
                                                </li>
                                            </ul>
                                        </div>
                                        <img
                                            src="/api/placeholder/600/400"
                                            alt="Caculo Cabaça"
                                            className="rounded-lg"
                                        />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mt-8 mb-4">Expansão e Diversificação</h3>
                                <p>
                                    A CGC está presente em diversos sectores estratégicos, incluindo a gestão de uma frota 
                                    de táxis particulares, distribuição de bebidas e venda de gás. O grande destaque, no 
                                    entanto, vai para o aproveitamento hidroelétrico de Caculo Cabaça, onde a empresa 
                                    lidera o consórcio de fiscalização junto a empresas internacionais.
                                </p>

                                {/* Leadership Section */}
                               

                                {/* Values Section */}
                                <div className="bg-blue-50 p-8 rounded-xl my-12">
                                    <h3 className="text-2xl font-bold mb-6">Valores Fundamentais</h3>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        {[
                                            { title: 'Profissionalismo', desc: 'Competências e ética profissional' },
                                            { title: 'Liderança', desc: 'Influência positiva e comando' },
                                            { title: 'Humanismo', desc: 'Valores morais e ações humanas' }
                                        ].map((value, index) => (
                                            <div key={index} className="text-center">
                                                <h4 className="font-semibold mb-2">{value.title}</h4>
                                                <p className="text-sm text-gray-600">{value.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Future Vision */}
                                <h3 className="text-2xl font-bold mt-8 mb-4">Visão de Futuro</h3>
                                <p>
                                    Com a conclusão prevista do Projecto Caculo Cabaça para 2027, a COPIA Group Companies 
                                    continua sua missão de contribuir para o desenvolvimento de Angola. A empresa mantém 
                                    seu compromisso com a inovação, sustentabilidade e excelência em todos os seus 
                                    empreendimentos.
                                </p>
                            </div>
                        </div>
                    </div>
                </article>
            </main>
        </div>
    );
};

export default CGCStory;