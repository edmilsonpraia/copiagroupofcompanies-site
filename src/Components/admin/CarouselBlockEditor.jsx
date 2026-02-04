import React, { useRef } from 'react';
import { Images, Upload, X } from 'lucide-react';
import { fileToBase64, isValidImageType, isValidFileSize, compressImage } from '../../utils/mediaHelpers';
import { useLanguage } from '../../context/LanguageContext';

const CarouselBlockEditor = ({ content, onChange, errors, setErrors }) => {
  const { t } = useLanguage();
  const fileInputRef = useRef(null);
  const images = content.images || [];

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);

    for (const file of files) {
      if (!isValidImageType(file)) {
        setErrors && setErrors('Apenas imagens JPEG, PNG, GIF ou WebP são permitidas.');
        continue;
      }
      if (!isValidFileSize(file, 5)) {
        setErrors && setErrors('Cada imagem deve ter no máximo 5MB.');
        continue;
      }

      try {
        let base64 = await fileToBase64(file);
        if (file.size > 1024 * 1024) {
          base64 = await compressImage(base64, 1200, 0.8);
        }

        const newImage = {
          id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          data: base64,
          name: file.name,
          size: file.size
        };

        const currentImages = content.images || [];
        if (currentImages.length < 10) {
          onChange({ ...content, images: [...currentImages, newImage] });
        }
      } catch (error) {
        console.error('Error processing image:', error);
        setErrors && setErrors('Erro ao processar a imagem.');
      }
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (id) => {
    onChange({ ...content, images: images.filter(img => img.id !== id) });
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Images className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-600">
          {t.admin?.blockCarousel || 'Carrossel'}
        </span>
        <span className="text-xs text-gray-400">
          ({images.length}/10 {t.admin?.slides || 'slides'})
        </span>
      </div>

      {/* Upload zone */}
      {images.length < 10 && (
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-[#dc9859] transition-colors cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
          <p className="text-xs text-gray-600">
            {t.admin?.addCarouselImages || 'Adicione imagens ao carrossel'}
          </p>
          <p className="text-xs text-gray-400">
            {t.admin?.minSlides || 'Mínimo 2 imagens para o carrossel'}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      )}

      {/* Horizontal strip preview */}
      {images.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin' }}>
          {images.map((img, index) => (
            <div key={img.id} className="relative group flex-shrink-0">
              <img
                src={img.data}
                alt={img.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="absolute top-0 left-0 bg-black/50 text-white text-[10px] px-1 rounded-tl-lg rounded-br-lg">
                {index + 1}
              </div>
              <button
                type="button"
                onClick={() => removeImage(img.id)}
                className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && images.length < 2 && (
        <p className="text-xs text-amber-500 mt-1">
          {t.admin?.needMoreSlides || 'Adicione pelo menos mais 1 imagem para criar o carrossel'}
        </p>
      )}
    </div>
  );
};

export default CarouselBlockEditor;
