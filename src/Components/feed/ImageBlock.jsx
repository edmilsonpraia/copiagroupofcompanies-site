import React from 'react';

const ImageBlock = ({ content, onImageClick }) => {
  const { layout = 'single', images = [] } = content;

  if (images.length === 0) return null;

  const handleClick = (index) => {
    if (onImageClick) onImageClick(images, index);
  };

  if (layout === 'single') {
    return (
      <div className="relative cursor-pointer overflow-hidden aspect-[16/9]" onClick={() => handleClick(0)}>
        <img
          src={images[0].data}
          alt=""
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
    );
  }

  if (layout === 'side-by-side') {
    return (
      <div className="grid grid-cols-2 gap-0.5">
        {images.slice(0, 2).map((img, index) => (
          <div
            key={img.id || index}
            className="relative cursor-pointer overflow-hidden aspect-square"
            onClick={() => handleClick(index)}
          >
            <img
              src={img.data}
              alt=""
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    );
  }

  // Grid layout
  return (
    <div className={`grid gap-0.5 ${
      images.length === 1 ? 'grid-cols-1' :
      images.length === 2 ? 'grid-cols-2' :
      'grid-cols-2'
    }`}>
      {images.slice(0, 4).map((img, index) => (
        <div
          key={img.id || index}
          className={`relative cursor-pointer overflow-hidden ${
            images.length === 3 && index === 0 ? 'col-span-2' : ''
          } ${images.length === 1 ? 'aspect-[16/9]' : 'aspect-square'}`}
          onClick={() => handleClick(index)}
        >
          <img
            src={img.data}
            alt=""
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          {images.length > 4 && index === 3 && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                +{images.length - 4}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ImageBlock;
