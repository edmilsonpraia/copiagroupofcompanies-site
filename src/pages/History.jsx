import React from 'react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import project1 from '../assets/pen-4969580_1920.jpg';

const CGCStory = () => {
    const { t } = useLanguage();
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
                                    {t.history.coverTitle}
                                </h2>
                                <p className="text-lg">
                                    {t.history.coverSubtitle}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12">
                        <div className="max-w-3xl mx-auto">
                            <div className="prose prose-lg">
                                <p className="text-xl font-medium text-gray-900 mb-6">
                                    {t.history.introParagraph}
                                </p>

                                <div className="my-8 border-l-4 border-blue-600 pl-6 py-4">
                                    <Quote className="w-8 h-8 text-blue-600 mb-4" />
                                    <p className="text-xl italic text-gray-700">
                                        {t.history.founderQuote}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-2">{t.history.founderAttribution}</p>
                                </div>

                                <h3 className="text-2xl font-bold mt-8 mb-4">{t.history.birthOfDreamTitle}</h3>
                                <p>
                                    {t.history.birthOfDreamText}
                                </p>

                                <h3 className="text-2xl font-bold mt-8 mb-4">{t.history.originOfNameTitle}</h3>
                                <p>
                                    {t.history.copiaNameStory}
                                </p>

                                {/* Project Highlight */}
                                <div className="bg-gray-50 p-8 rounded-xl my-12">
                                    <h3 className="text-2xl font-bold mb-6">{t.history.caculoTitle}</h3>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <p className="text-gray-700">
                                                {t.history.caculoDescription}
                                            </p>
                                            <ul className="mt-4 space-y-2">
                                                <li className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                                    <span>{t.history.caculoCapacity}</span>
                                                </li>
                                                <li className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                                    <span>{t.history.caculoLocation}</span>
                                                </li>
                                                <li className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                                    <span>{t.history.caculoCompletion}</span>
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

                                <h3 className="text-2xl font-bold mt-8 mb-4">{t.history.expansionTitle}</h3>
                                <p>
                                    {t.history.expansionText}
                                </p>

                                {/* Leadership Section */}


                                {/* Values Section */}
                                <div className="bg-blue-50 p-8 rounded-xl my-12">
                                    <h3 className="text-2xl font-bold mb-6">{t.history.valuesTitle}</h3>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        {[
                                            { title: t.history.values.professionalism, desc: t.history.values.professionalismDesc },
                                            { title: t.history.values.leadership, desc: t.history.values.leadershipDesc },
                                            { title: t.history.values.humanism, desc: t.history.values.humanismDesc }
                                        ].map((value, index) => (
                                            <div key={index} className="text-center">
                                                <h4 className="font-semibold mb-2">{value.title}</h4>
                                                <p className="text-sm text-gray-600">{value.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Future Vision */}
                                <h3 className="text-2xl font-bold mt-8 mb-4">{t.history.futureVisionTitle}</h3>
                                <p>
                                    {t.history.futureVisionText}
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
