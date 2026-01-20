import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Image,
  Video,
  X,
  Upload,
  Link as LinkIcon,
  Eye,
  Send,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { createPost } from '../../utils/postsStorage';
import {
  fileToBase64,
  isValidImageType,
  isValidFileSize,
  getVideoEmbedUrl,
  compressImage,
  formatFileSize
} from '../../utils/mediaHelpers';
import { useLanguage } from '../../context/LanguageContext';

const CreatePost = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [text, setText] = useState('');
  const [images, setImages] = useState([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoType, setVideoType] = useState('url'); // 'url' or 'upload'
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Handle image upload
  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    setErrors({ ...errors, images: null });

    for (const file of files) {
      // Validate file type
      if (!isValidImageType(file)) {
        setErrors(prev => ({
          ...prev,
          images: 'Apenas imagens JPEG, PNG, GIF ou WebP são permitidas.'
        }));
        continue;
      }

      // Validate file size (5MB)
      if (!isValidFileSize(file, 5)) {
        setErrors(prev => ({
          ...prev,
          images: 'Cada imagem deve ter no máximo 5MB.'
        }));
        continue;
      }

      try {
        // Convert to base64
        let base64 = await fileToBase64(file);

        // Compress if larger than 1MB
        if (file.size > 1024 * 1024) {
          base64 = await compressImage(base64, 1200, 0.8);
        }

        setImages(prev => [...prev, {
          id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          data: base64,
          name: file.name,
          size: file.size
        }]);
      } catch (error) {
        console.error('Error processing image:', error);
        setErrors(prev => ({
          ...prev,
          images: 'Erro ao processar a imagem.'
        }));
      }
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Remove image
  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  // Handle video URL change
  const handleVideoUrlChange = (url) => {
    setVideoUrl(url);
    setErrors({ ...errors, video: null });

    if (url && !getVideoEmbedUrl(url)) {
      setErrors(prev => ({
        ...prev,
        video: 'URL de vídeo inválida. Use links do YouTube ou Vimeo.'
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Must have text or media
    if (!text.trim() && images.length === 0 && !videoUrl) {
      newErrors.general = 'Adicione texto, imagens ou um vídeo.';
    }

    // Validate video URL if provided
    if (videoUrl && !getVideoEmbedUrl(videoUrl)) {
      newErrors.video = 'URL de vídeo inválida.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const postData = {
        text: text.trim(),
        images: images,
        video: videoUrl ? {
          type: 'external',
          url: videoUrl,
          embedUrl: getVideoEmbedUrl(videoUrl)
        } : null
      };

      createPost(postData);
      setSuccess(true);

      // Redirect after success
      setTimeout(() => {
        navigate('/cgc-admin/dashboard/posts');
      }, 1500);
    } catch (error) {
      setErrors({ general: error.message || 'Erro ao criar post.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Preview component
  const PostPreview = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#dc9859] rounded-full flex items-center justify-center">
            <span className="text-white font-bold">CGC</span>
          </div>
          <div>
            <p className="font-semibold text-gray-900">{t.admin.copiaGroupCompanies}</p>
            <p className="text-xs text-gray-500">{t.feed.justNow}</p>
          </div>
        </div>
      </div>

      {text && (
        <div className="px-4 py-3">
          <p className="text-gray-800 whitespace-pre-wrap">{text}</p>
        </div>
      )}

      {images.length > 0 && (
        <div className={`grid gap-1 ${images.length === 1 ? 'grid-cols-1' : images.length === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
          {images.slice(0, 4).map((img, index) => (
            <div key={img.id} className={`relative ${images.length === 3 && index === 0 ? 'col-span-2' : ''}`}>
              <img
                src={img.data}
                alt=""
                className="w-full h-48 object-cover"
              />
              {images.length > 4 && index === 3 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">+{images.length - 4}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {videoUrl && getVideoEmbedUrl(videoUrl) && (
        <div className="aspect-video">
          <iframe
            src={getVideoEmbedUrl(videoUrl)}
            className="w-full h-full"
            allowFullScreen
            title="Video preview"
          />
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t.admin.newPost}</h1>
        <p className="text-gray-500 mt-1">{t.admin.newPostDesc}</p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span>{t.admin.postCreated}</span>
        </div>
      )}

      {/* Error Message */}
      {errors.general && (
        <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <span>{errors.general}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Text Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.admin.postText}
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all resize-none"
                placeholder={t.admin.writeSomething}
              />
              <p className="text-xs text-gray-400 mt-1 text-right">
                {text.length} {t.admin.characters}
              </p>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Image className="w-4 h-4 inline mr-2" />
                {t.admin.imagesLabel}
              </label>

              {/* Upload Zone */}
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#dc9859] transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  {t.admin.addImages}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {t.admin.imageFormats}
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

              {/* Error */}
              {errors.images && (
                <p className="text-red-500 text-xs mt-2">{errors.images}</p>
              )}

              {/* Image Previews */}
              {images.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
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
                        className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Video URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Video className="w-4 h-4 inline mr-2" />
                {t.admin.videoYoutube}
              </label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => handleVideoUrlChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
                  placeholder="https://youtube.com/watch?v=..."
                />
              </div>
              {errors.video && (
                <p className="text-red-500 text-xs mt-2">{errors.video}</p>
              )}
              {videoUrl && getVideoEmbedUrl(videoUrl) && (
                <p className="text-green-600 text-xs mt-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  {t.admin.validUrl}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Eye className="w-5 h-5" />
                {showPreview ? t.admin.hide : t.admin.preview}
              </button>

              <button
                type="submit"
                disabled={isLoading || success}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#dc9859] hover:bg-[#c88847] disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t.admin.publishing}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.admin.publish}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Preview Panel */}
        <div className={`${showPreview ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-24">
            <h3 className="text-sm font-medium text-gray-500 mb-3">{t.admin.previewTitle}</h3>
            {(text || images.length > 0 || videoUrl) ? (
              <PostPreview />
            ) : (
              <div className="bg-gray-100 rounded-xl p-8 text-center">
                <Eye className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400">
                  {t.admin.addContent}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
