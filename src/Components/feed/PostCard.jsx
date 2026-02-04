import React, { useState } from 'react';
import { Calendar, Image as ImageIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import VideoEmbed from './VideoEmbed';
import BlockRenderer from './BlockRenderer';
import { getAllPostImages } from '../../utils/markdownParser';
import { useLanguage } from '../../context/LanguageContext';

const PostCard = ({ post }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const { t, language } = useLanguage();

  const { text, media, createdAt } = post;
  const legacyImages = media?.images || [];
  const video = media?.video;
  const hasBlocks = post.contentBlocks && post.contentBlocks.length > 0;
  const allImages = getAllPostImages(post);

  // Format date with translation
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return t.feed.justNow;
    if (diffMins < 60) return (diffMins === 1 ? t.feed.minuteAgo : t.feed.minutesAgo).replace('{count}', diffMins);
    if (diffHours < 24) return (diffHours === 1 ? t.feed.hourAgo : t.feed.hoursAgo).replace('{count}', diffHours);
    if (diffDays < 7) return (diffDays === 1 ? t.feed.dayAgo : t.feed.daysAgo).replace('{count}', diffDays);

    return date.toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Open lightbox - accepts images array and starting index
  const openLightbox = (images, index) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Legacy lightbox open (for non-block posts)
  const openLegacyLightbox = (index) => {
    openLightbox(legacyImages, index);
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImages([]);
    document.body.style.overflow = '';
  };

  // Navigate lightbox
  const navigateLightbox = (direction) => {
    setLightboxIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? lightboxImages.length - 1 : prev - 1;
      }
      return prev === lightboxImages.length - 1 ? 0 : prev + 1;
    });
  };

  // Truncate text (legacy mode only)
  const maxLength = 300;
  const shouldTruncate = text && text.length > maxLength;
  const displayText = shouldTruncate && !expanded
    ? text.slice(0, maxLength) + '...'
    : text;

  return (
    <>
      <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        {/* Header */}
        <div className="p-4 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#dc9859] to-[#673d1d] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">CGC</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Copia Group of Companies</h3>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>{formatDate(createdAt)}</span>
              </div>
            </div>
          </div>
        </div>

        {hasBlocks ? (
          /* Block-based rendering */
          post.contentBlocks.map((block) => (
            <BlockRenderer key={block.id} block={block} onImageClick={openLightbox} />
          ))
        ) : (
          /* Legacy rendering */
          <>
            {/* Text Content */}
            {text && (
              <div className="px-4 pb-3">
                <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                  {displayText}
                </p>
                {shouldTruncate && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-[#dc9859] hover:text-[#c88847] text-sm font-medium mt-1"
                  >
                    {expanded ? t.common.showLess : t.common.readMore}
                  </button>
                )}
              </div>
            )}

            {/* Image Gallery */}
            {legacyImages.length > 0 && (
              <div className={`grid gap-0.5 ${
                legacyImages.length === 1 ? 'grid-cols-1' :
                legacyImages.length === 2 ? 'grid-cols-2' :
                legacyImages.length === 3 ? 'grid-cols-2' :
                'grid-cols-2'
              }`}>
                {legacyImages.slice(0, 4).map((img, index) => (
                  <div
                    key={img.id || index}
                    className={`relative cursor-pointer overflow-hidden ${
                      legacyImages.length === 3 && index === 0 ? 'col-span-2' : ''
                    } ${legacyImages.length === 1 ? 'aspect-[16/9]' : 'aspect-square'}`}
                    onClick={() => openLegacyLightbox(index)}
                  >
                    <img
                      src={img.data}
                      alt=""
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {legacyImages.length > 4 && index === 3 && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white text-2xl font-bold">
                          +{legacyImages.length - 4}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Video */}
            {video && (
              <div className="px-0">
                <VideoEmbed video={video} />
              </div>
            )}
          </>
        )}

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-50">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            {allImages.length > 0 && (
              <span className="flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" />
                {allImages.length} {allImages.length === 1 ? t.feed.photo : t.feed.photos}
              </span>
            )}
          </div>
        </div>
      </article>

      {/* Lightbox */}
      {lightboxOpen && lightboxImages.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 text-white/80 text-sm">
            {lightboxIndex + 1} / {lightboxImages.length}
          </div>

          {/* Navigation - Previous */}
          {lightboxImages.length > 1 && (
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 p-2 text-white/80 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
          )}

          {/* Image */}
          <img
            src={lightboxImages[lightboxIndex].data}
            alt=""
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />

          {/* Navigation - Next */}
          {lightboxImages.length > 1 && (
            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 p-2 text-white/80 hover:text-white transition-colors"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default PostCard;
