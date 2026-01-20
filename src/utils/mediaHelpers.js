/**
 * Convert a file to base64 string
 * @param {File} file - File to convert
 * @returns {Promise<string>} Base64 encoded string
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Validate if file is a valid image type
 * @param {File} file - File to validate
 * @returns {boolean} True if valid image
 */
export const isValidImageType = (file) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  return validTypes.includes(file.type);
};

/**
 * Validate if file is a valid video type
 * @param {File} file - File to validate
 * @returns {boolean} True if valid video
 */
export const isValidVideoType = (file) => {
  const validTypes = ['video/mp4', 'video/webm', 'video/ogg'];
  return validTypes.includes(file.type);
};

/**
 * Check if file size is within limit
 * @param {File} file - File to check
 * @param {number} maxSizeMB - Maximum size in MB (default 5MB)
 * @returns {boolean} True if within limit
 */
export const isValidFileSize = (file, maxSizeMB = 5) => {
  const maxBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxBytes;
};

/**
 * Extract video ID and platform from URL
 * @param {string} url - Video URL (YouTube or Vimeo)
 * @returns {Object|null} Object with platform and id, or null if not recognized
 */
export const extractVideoId = (url) => {
  if (!url) return null;

  // YouTube patterns
  const youtubePatterns = [
    /(?:youtube\.com\/watch\?v=)([^&\s]+)/,
    /(?:youtu\.be\/)([^?\s]+)/,
    /(?:youtube\.com\/embed\/)([^?\s]+)/,
    /(?:youtube\.com\/v\/)([^?\s]+)/
  ];

  for (const pattern of youtubePatterns) {
    const match = url.match(pattern);
    if (match) {
      return { platform: 'youtube', id: match[1] };
    }
  }

  // Vimeo patterns
  const vimeoPatterns = [
    /(?:vimeo\.com\/)(\d+)/,
    /(?:player\.vimeo\.com\/video\/)(\d+)/
  ];

  for (const pattern of vimeoPatterns) {
    const match = url.match(pattern);
    if (match) {
      return { platform: 'vimeo', id: match[1] };
    }
  }

  return null;
};

/**
 * Get embed URL from video URL
 * @param {string} url - Video URL
 * @returns {string|null} Embed URL or null if not recognized
 */
export const getVideoEmbedUrl = (url) => {
  const video = extractVideoId(url);
  if (!video) return null;

  if (video.platform === 'youtube') {
    return `https://www.youtube.com/embed/${video.id}`;
  }

  if (video.platform === 'vimeo') {
    return `https://player.vimeo.com/video/${video.id}`;
  }

  return null;
};

/**
 * Get thumbnail URL from video URL
 * @param {string} url - Video URL
 * @returns {string|null} Thumbnail URL or null
 */
export const getVideoThumbnail = (url) => {
  const video = extractVideoId(url);
  if (!video) return null;

  if (video.platform === 'youtube') {
    return `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
  }

  // Vimeo requires API call for thumbnail, return null
  return null;
};

/**
 * Format file size to human readable string
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted size string
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Compress image by resizing (basic compression)
 * @param {string} base64 - Base64 image string
 * @param {number} maxWidth - Maximum width (default 1200)
 * @param {number} quality - JPEG quality 0-1 (default 0.8)
 * @returns {Promise<string>} Compressed base64 string
 */
export const compressImage = (base64, maxWidth = 1200, quality = 0.8) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = base64;
  });
};
