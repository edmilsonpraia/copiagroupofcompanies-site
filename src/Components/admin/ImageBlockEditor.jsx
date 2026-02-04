import React, { useRef } from 'react';
import { Image, Upload, X, LayoutGrid, Columns2, Square } from 'lucide-react';
import { fileToBase64, isValidImageType, isValidFileSize, compressImage } from '../../utils/mediaHelpers';
import { useLanguage } from '../../context/LanguageContext';

const ImageBlockEditor = ({ content, onChange, errors, setErrors }) => {
  const { t } = useLanguage();
  const fileInputRef = useRef(null);
  const layout = content.layout || 'single';
  const images = content.images || [];

  const layouts = [
    { value: 'single', icon: Square, label: t.admin?.layoutSingle || 'Única' },
    { value: 'side-by-side', icon: Columns2, label: t.admin?.layoutSideBySide || 'Lado a lado' },
    { value: 'grid', icon: LayoutGrid, label: t.admin?.layoutGrid || 'Grelha' },
  ];

  const maxImages = layout === 'single' ? 1 : layout === 'side-by-side' ? 2 : 10;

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
        if (currentImages.length < maxImages) {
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

  const changeLayout = (newLayout) => {
    const newMaxImages = newLayout === 'single' ? 1 : newLayout === 'side-by-side' ? 2 : 10;
    onChange({
      ...content,
      layout: newLayout,
      images: images.slice(0, newMaxImages)
    });
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Image className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-600">
          {t.admin?.blockImage || 'Imagem'}
        </span>
      </div>

      {/* Layout selector */}
      <div className="flex gap-2 mb-3">
        {layouts.map(({ value, icon: Icon, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => changeLayout(value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              layout === value
                ? 'bg-[#dc9859] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Upload zone */}
      {images.length < maxImages && (
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-[#dc9859] transition-colors cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
          <p className="text-xs text-gray-600">
            {t.admin?.addImages || 'Clique para adicionar imagens'}
          </p>
          <p className="text-xs text-gray-400">
            {images.length}/{maxImages} {t.admin?.imagesCount || 'imagens'}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple={maxImages > 1}
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
      )}

      {/* Image previews */}
      {images.length > 0 && (
        <div className={`mt-3 grid gap-2 ${
          layout === 'single' ? 'grid-cols-1' :
          layout === 'side-by-side' ? 'grid-cols-2' :
          'grid-cols-3'
        }`}>
          {images.map((img) => (
            <div key={img.id} className="relative group">
              <img
                src={img.data}
                alt={img.name}
                className="w-full h-24 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => removeImage(img.id)}
                className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageBlockEditor;
