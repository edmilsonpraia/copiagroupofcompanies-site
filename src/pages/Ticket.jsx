import React, { useState, useRef } from 'react';
import { 
    TicketIcon, 
    Upload, 
    Clock, 
    CheckCircle, 
    XCircle, 
    AlertTriangle, 
    Calendar, 
    FileText, 
    Image as ImageIcon,
    Send,
    Phone,
    Briefcase
} from 'lucide-react';
import sustentability from '../assets/contacto.jpg';

const Ticket = () => {
    const [formData, setFormData] = useState({
        title: '',
        project: '',
        description: '',
        priority: 'media', // baixa, media, alta
        date: new Date().toISOString().split('T')[0]
    });
    
    const [imagePreview, setImagePreview] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const fileInputRef = useRef(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when field is edited
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: null
            }));
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if (!validTypes.includes(file.type)) {
            setErrors(prev => ({
                ...prev,
                image: 'Por favor, selecione uma imagem válida (JPEG, PNG, GIF).'
            }));
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setErrors(prev => ({
                ...prev,
                image: 'A imagem deve ter menos de 5MB.'
            }));
            return;
        }

        setImageFile(file);
        setErrors(prev => ({
            ...prev,
            image: null
        }));

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        setImagePreview(null);
        setImageFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = null;
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.title.trim()) {
            newErrors.title = 'O título é obrigatório';
        } else if (formData.title.length < 5) {
            newErrors.title = 'O título deve ter pelo menos 5 caracteres';
        }
        
        if (!formData.project) {
            newErrors.project = 'Por favor, selecione um projecto';
        }
        
        if (!formData.description.trim()) {
            newErrors.description = 'A descrição é obrigatória';
        } else if (formData.description.length < 20) {
            newErrors.description = 'A descrição deve ter pelo menos 20 caracteres';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setIsLoading(true);
        
        // Simulate API call
        setTimeout(() => {
            console.log('Form submitted:', formData);
            console.log('Image:', imageFile);
            setIsSubmitted(true);
            setIsLoading(false);
        }, 1500);
    };

    const formatDate = (dateString) => {
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('pt-AO', options);
    };

    // For priority badge styling
    const priorityStyles = {
        alta: {
            bg: 'bg-red-100',
            text: 'text-red-800',
            icon: AlertTriangle,
            label: 'Alta'
        },
        media: {
            bg: 'bg-yellow-100',
            text: 'text-yellow-800',
            icon: Clock,
            label: 'Média'
        },
        baixa: {
            bg: 'bg-green-100',
            text: 'text-green-800',
            icon: CheckCircle,
            label: 'Baixa'
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative h-[700px] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={sustentability}
                        alt="Suporte"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
                </div>

                <div className="relative h-full flex items-center">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="max-w-3xl">
                            <div className="inline-block px-4 py-2 bg-[#dc9859]/90 text-white text-sm font-medium rounded-full mb-3 backdrop-blur-sm">
                                Centro de Suporte
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                Abrir <span className="text-[#dc9859]">Ticket</span>
                            </h1>
                            <p className="text-lg text-gray-200 max-w-2xl mb-6">
                                Preencha o formulário abaixo para reportar um problema ou solicitar assistência. Nossa equipa responderá o mais breve possível.
                            </p>
                        </div>
                    </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute bottom-6 right-10 w-24 h-24 border-4 border-[#dc9859]/30 rounded-full animate-pulse hidden md:block"></div>
                <div className="absolute top-16 right-16 w-12 h-12 border-2 border-white/20 rounded-full hidden md:block"></div>
            </div>

            {/* Ticket Form Section */}
            <div className="container mx-auto px-4 md:px-8 py-12 relative">
                {/* Decorative elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#dc9859]/5 z-0"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#dc9859]/5 z-0"></div>
                
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12 relative z-10">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Suporte Técnico</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Como Podemos Ajudar?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Forneça detalhes sobre seu problema para que possamos resolvê-lo mais rapidamente
                        </p>
                    </div>
                    
                    {isSubmitted ? (
                        <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-100 relative z-10">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Ticket Enviado com Sucesso!</h2>
                            <p className="text-gray-600 mb-4">
                                Seu ticket foi registrado em nosso sistema com o número <span className="font-semibold text-[#dc9859]">#{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</span>
                            </p>
                            <p className="text-gray-600 mb-8">
                                Nossa equipa irá analisar sua solicitação e retornaremos em breve pelo seu email. Obrigado pelo contacto!
                            </p>
                            <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md mx-auto">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-sm text-gray-500">Detalhes do Ticket</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityStyles[formData.priority].bg} ${priorityStyles[formData.priority].text}`}>
                                        {priorityStyles[formData.priority].label}
                                    </span>
                                </div>
                                <h3 className="text-lg font-medium text-gray-800 mb-2">{formData.title}</h3>
                                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{formData.description}</p>
                                <div className="flex items-center text-sm text-gray-500">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {formatDate(formData.date)}
                                </div>
                            </div>
                            <div className="flex justify-center">
                                <button 
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setFormData({
                                            title: '',
                                            description: '',
                                            priority: 'media',
                                            date: new Date().toISOString().split('T')[0]
                                        });
                                        setImagePreview(null);
                                        setImageFile(null);
                                    }}
                                    className="px-6 py-3 bg-[#673d1d] text-white rounded-lg hover:bg-[#dc9859] transition-colors flex items-center justify-center gap-2"
                                >
                                    <TicketIcon className="w-5 h-5" />
                                    Abrir Novo Ticket
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 relative z-10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                                    <TicketIcon className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold">Detalhes do Ticket</h2>
                            </div>
                            
                            <div className="space-y-6">
                                {/* Título */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Título <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all ${
                                            errors.title ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Descreva brevemente o assunto"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <XCircle className="h-4 w-4" />
                                            {errors.title}
                                        </p>
                                    )}
                                </div>
                                
                                {/* Seleção de Projecto */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Projecto <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Briefcase className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <select
                                            name="project"
                                            value={formData.project}
                                            onChange={handleInputChange}
                                            className={`w-full pl-10 pr-4 py-3 border rounded-lg appearance-none bg-white focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all ${
                                                errors.project ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        >
                                            <option value="">Selecione um projecto</option>
                                            <option value="caculo-cabaca">Caculo Cabaça</option>
                                            <option value="base-operacoes-dumbo">Base de Operações Dumbo</option>
                                            <option value="consorcio-fiscalizacao">Consórcio de Fiscalização</option>
                                            <option value="expansao-energetica">Expansão Energética</option>
                                            <option value="logistica-integrada">Logística Integrada</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    </div>
                                    {errors.project && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <XCircle className="h-4 w-4" />
                                            {errors.project}
                                        </p>
                                    )}
                                </div>
                                
                                {/* Descrição */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Descrição <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows={5}
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none ${
                                            errors.description ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                        placeholder="Descreva detalhadamente o problema ou solicitação..."
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <XCircle className="h-4 w-4" />
                                            {errors.description}
                                        </p>
                                    )}
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-6">
                                    {/* Data de Abertura */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Data de Abertura
                                        </label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Calendar className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleInputChange}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all bg-gray-50"
                                                readOnly
                                            />
                                        </div>
                                        <p className="mt-1 text-xs text-gray-500">Data preenchida automaticamente</p>
                                    </div>
                                    
                                    {/* Prioridade */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Prioridade
                                        </label>
                                        <div className="flex gap-4">
                                            {Object.entries(priorityStyles).map(([value, style]) => {
                                                const Icon = style.icon;
                                                return (
                                                    <label 
                                                        key={value}
                                                        className={`flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border ${
                                                            formData.priority === value
                                                                ? `${style.bg} ${style.text} border-transparent ring-2 ring-offset-1 ring-${style.text}`
                                                                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                                                        } cursor-pointer transition-all`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="priority"
                                                            value={value}
                                                            checked={formData.priority === value}
                                                            onChange={handleInputChange}
                                                            className="sr-only"
                                                        />
                                                        <Icon className="h-4 w-4" />
                                                        {style.label}
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Upload de Imagem */}
                                <div className="mt-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Upload de Imagem (opcional)
                                    </label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-[#dc9859]/50 transition-colors bg-gray-50">
                                        {imagePreview ? (
                                            <div className="space-y-2 text-center">
                                                <div className="overflow-hidden rounded-lg w-full max-w-xs mx-auto">
                                                    <img 
                                                        src={imagePreview} 
                                                        alt="Preview" 
                                                        className="h-auto w-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={removeImage}
                                                        className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition-colors"
                                                    >
                                                        Remover Imagem
                                                    </button>
                                                </div>
                                                <p className="text-xs text-gray-500">
                                                    {imageFile?.name} ({(imageFile?.size / 1024 / 1024).toFixed(2)} MB)
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="space-y-2 text-center">
                                                <div className="mx-auto h-12 w-12 text-gray-400">
                                                    <ImageIcon className="mx-auto h-12 w-12" />
                                                </div>
                                                <div className="flex text-sm text-gray-600 justify-center">
                                                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-[#dc9859] hover:text-[#673d1d] focus-within:outline-none">
                                                        <span>Upload de imagem</span>
                                                        <input
                                                            type="file"
                                                            ref={fileInputRef}
                                                            className="sr-only"
                                                            accept="image/*"
                                                            onChange={handleImageUpload}
                                                        />
                                                    </label>
                                                    <p className="pl-1">ou arraste e solte</p>
                                                </div>
                                                <p className="text-xs text-gray-500">
                                                    PNG, JPG, GIF até 5MB
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                    {errors.image && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            <XCircle className="h-4 w-4" />
                                            {errors.image}
                                        </p>
                                    )}
                                </div>
                                
                                {/* Submit Button */}
                                <div className="mt-8 flex justify-end">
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
                                                Enviar Ticket
                                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* FAQ Section */}
            <section className="py-16 bg-gray-50 relative">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-1 bg-[#dc9859]/10 rounded-full mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                            <span className="text-sm font-medium text-[#dc9859]">Perguntas Frequentes</span>
                            <div className="w-2 h-2 rounded-full bg-[#dc9859]"></div>
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Dúvidas Comuns</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Confira algumas respostas para as perguntas mais frequentes sobre nosso sistema de tickets
                        </p>
                    </div>
                    
                    <div className="max-w-3xl mx-auto space-y-6">
                        {[
                            {
                                question: 'Quanto tempo leva para responderem meu ticket?',
                                answer: 'Normalmente respondemos tickets em até 24 horas úteis. Tickets com prioridade alta são atendidos mais rapidamente, geralmente em até 4 horas durante o horário comercial.'
                            },
                            {
                                question: 'Posso anexar mais de uma imagem ao ticket?',
                                answer: 'No momento, nosso sistema permite anexar apenas uma imagem por ticket. Se precisar enviar mais documentos, você pode responder ao ticket após sua abertura com os anexos adicionais.'
                            },
                            {
                                question: 'Como acompanho o status do meu ticket?',
                                answer: 'Você receberá actualizações por email sobre o status do seu ticket. Além disso, pode acessar a seção "Meus Tickets" em sua conta para visualizar todas as suas solicitações e o histórico de atendimento.'
                            },
                            {
                                question: 'O que significa cada nível de prioridade?',
                                answer: 'Prioridade Baixa: problemas que não afetam operações principais. Prioridade Média: problemas que causam inconvenientes mas têm soluções alternativas. Prioridade Alta: problemas críticos que impedem operações importantes ou causam perdas significativas.'
                            }
                        ].map((faq, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:border-[#dc9859]/50 hover:shadow-md transition-all">
                                <h3 className="text-lg font-semibold text-gray-800 mb-3">{faq.question}</h3>
                                <p className="text-gray-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-[#673d1d] text-white relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-6">Precisa de ajuda imediata?</h2>
                        <p className="text-white/80 mb-8">
                            Para problemas urgentes, nossa equipa está disponível para atendimento telefônico durante o horário comercial
                        </p>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 inline-flex items-center justify-center gap-4">
                            <Phone className="h-8 w-8 text-[#dc9859]" />
                            <div className="text-left">
                                <div className="text-sm text-white/70">Suporte Técnico</div>
                                <div className="text-2xl font-bold">+244 942 051 114</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-1/2 translate-y-1/2"></div>
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
            </section>
        </div>
    );
};

export default Ticket;