import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { getVideoEmbedUrl, getVideoThumbnail, extractVideoId } from '../../utils/mediaHelpers';

const VideoEmbed = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!video) return null;

  // External video (YouTube/Vimeo)
  if (video.type === 'external' && video.url) {
    const embedUrl = video.embedUrl || getVideoEmbedUrl(video.url);
    const thumbnail = getVideoThumbnail(video.url);
    const videoInfo = extractVideoId(video.url);

    if (!embedUrl) return null;

    return (
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        {!isPlaying && thumbnail ? (
          // Thumbnail with play button
          <div
            className="absolute inset-0 cursor-pointer group"
            onClick={() => setIsPlaying(true)}
          >
            <img
              src={thumbnail}
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="w-16 h-16 bg-[#dc9859] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <Play className="w-8 h-8 text-white ml-1" fill="white" />
              </div>
            </div>
            {videoInfo && (
              <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded capitalize">
                {videoInfo.platform}
              </div>
            )}
          </div>
        ) : (
          // Iframe player
          <iframe
            src={`${embedUrl}${isPlaying ? '?autoplay=1' : ''}`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Video"
          />
        )}
      </div>
    );
  }

  // Uploaded video (base64)
  if (video.type === 'uploaded' && video.data) {
    return (
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        <video
          src={video.data}
          controls
          className="w-full h-full object-contain"
          preload="metadata"
        >
          O seu navegador não suporta a reprodução de vídeo.
        </video>
      </div>
    );
  }

  return null;
};

export default VideoEmbed;
