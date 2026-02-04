import React from 'react';
import TextBlock from './TextBlock';
import ImageBlock from './ImageBlock';
import CarouselBlock from './CarouselBlock';
import VideoEmbed from './VideoEmbed';

const BlockRenderer = ({ block, onImageClick }) => {
  switch (block.type) {
    case 'text':
      return <TextBlock content={block.content} />;
    case 'image':
      return <ImageBlock content={block.content} onImageClick={onImageClick} />;
    case 'carousel':
      return <CarouselBlock content={block.content} onImageClick={onImageClick} />;
    case 'video':
      if (block.content.url || block.content.embedUrl) {
        return (
          <div className="px-0">
            <VideoEmbed video={{ url: block.content.url, embedUrl: block.content.embedUrl, type: 'external' }} />
          </div>
        );
      }
      return null;
    default:
      return null;
  }
};

export default BlockRenderer;
