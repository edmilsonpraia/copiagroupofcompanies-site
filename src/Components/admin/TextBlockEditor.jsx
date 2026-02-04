import React from 'react';
import { Type } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TextBlockEditor = ({ content, onChange }) => {
  const { t } = useLanguage();

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Type className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-600">
          {t.admin?.blockText || 'Texto'}
        </span>
      </div>
      <textarea
        value={content.text || ''}
        onChange={(e) => onChange({ ...content, text: e.target.value })}
        rows={4}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none text-gray-800"
        placeholder={t.admin?.writeSomething || 'Escreva algo...'}
      />
      <p className="text-xs text-gray-400 mt-1">
        {t.admin?.formatHint || 'Use **negrito**, *itálico*, [texto](url) para formatar'}
      </p>
    </div>
  );
};

export default TextBlockEditor;
