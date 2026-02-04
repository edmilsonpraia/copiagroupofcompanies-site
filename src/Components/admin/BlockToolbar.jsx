import React from 'react';
import { Type, Image, Images, Video, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const BlockToolbar = ({ onAddBlock }) => {
  const { t } = useLanguage();

  const blockTypes = [
    { type: 'text', icon: Type, label: t.admin?.blockText || 'Texto' },
    { type: 'image', icon: Image, label: t.admin?.blockImage || 'Imagem' },
    { type: 'carousel', icon: Images, label: t.admin?.blockCarousel || 'Carrossel' },
    { type: 'video', icon: Video, label: t.admin?.blockVideo || 'Video' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <p className="text-sm font-medium text-gray-600 mb-3">
        {t.admin?.addBlock || 'Adicionar bloco'}
      </p>
      <div className="flex flex-wrap gap-2">
        {blockTypes.map(({ type, icon: Icon, label }) => (
          <button
            key={type}
            type="button"
            onClick={() => onAddBlock(type)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 hover:bg-[#dc9859]/10 border border-gray-200 hover:border-[#dc9859] rounded-lg text-sm font-medium text-gray-700 hover:text-[#dc9859] transition-all"
          >
            <Plus className="w-4 h-4" />
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BlockToolbar;
