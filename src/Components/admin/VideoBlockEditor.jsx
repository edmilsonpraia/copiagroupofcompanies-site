import React from 'react';
import { Video, Link as LinkIcon, CheckCircle } from 'lucide-react';
import { getVideoEmbedUrl } from '../../utils/mediaHelpers';
import { useLanguage } from '../../context/LanguageContext';

const VideoBlockEditor = ({ content, onChange }) => {
  const { t } = useLanguage();
  const url = content.url || '';
  const embedUrl = url ? getVideoEmbedUrl(url) : '';

  const handleUrlChange = (newUrl) => {
    const embed = getVideoEmbedUrl(newUrl);
    onChange({
      ...content,
      url: newUrl,
      embedUrl: embed || ''
    });
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Video className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-600">
          {t.admin?.blockVideo || 'Video'}
        </span>
      </div>
      <div className="relative">
        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="url"
          value={url}
          onChange={(e) => handleUrlChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all text-sm"
          placeholder="https://youtube.com/watch?v=..."
        />
      </div>
      {url && embedUrl && (
        <p className="text-green-600 text-xs mt-1.5 flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5" />
          {t.admin?.validUrl || 'URL válida'}
        </p>
      )}
      {url && !embedUrl && (
        <p className="text-red-500 text-xs mt-1.5">
          {t.admin?.invalidVideoUrl || 'URL inválida. Use links do YouTube ou Vimeo.'}
        </p>
      )}
    </div>
  );
};

export default VideoBlockEditor;
