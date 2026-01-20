// Storage key for posts
const POSTS_KEY = 'cgc_posts';

/**
 * Get all posts from localStorage
 * @returns {Array} Array of posts sorted by date (newest first)
 */
export const getPosts = () => {
  try {
    const data = localStorage.getItem(POSTS_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return parsed.posts || [];
  } catch (error) {
    console.error('Error reading posts from localStorage:', error);
    return [];
  }
};

/**
 * Get a single post by ID
 * @param {string} id - Post ID
 * @returns {Object|null} Post object or null if not found
 */
export const getPost = (id) => {
  const posts = getPosts();
  return posts.find(p => p.id === id) || null;
};

/**
 * Create a new post
 * @param {Object} postData - Post data (text, media)
 * @returns {Object} Created post with ID and timestamps
 */
export const createPost = (postData) => {
  try {
    const posts = getPosts();
    const newPost = {
      id: `post_${Date.now()}`,
      text: postData.text || '',
      media: {
        images: postData.images || [],
        video: postData.video || null
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    posts.unshift(newPost); // Add to beginning (newest first)
    localStorage.setItem(POSTS_KEY, JSON.stringify({ posts }));
    return newPost;
  } catch (error) {
    console.error('Error creating post:', error);
    throw new Error('Não foi possível criar o post. Verifique o espaço disponível.');
  }
};

/**
 * Delete a post by ID
 * @param {string} id - Post ID to delete
 * @returns {boolean} True if deleted, false if not found
 */
export const deletePost = (id) => {
  try {
    const posts = getPosts();
    const filteredPosts = posts.filter(p => p.id !== id);

    if (filteredPosts.length === posts.length) {
      return false; // Post not found
    }

    localStorage.setItem(POSTS_KEY, JSON.stringify({ posts: filteredPosts }));
    return true;
  } catch (error) {
    console.error('Error deleting post:', error);
    return false;
  }
};

/**
 * Clear all posts (admin function)
 */
export const clearAllPosts = () => {
  localStorage.removeItem(POSTS_KEY);
};

/**
 * Get storage usage info
 * @returns {Object} Storage info with used bytes and percentage
 */
export const getStorageInfo = () => {
  try {
    const data = localStorage.getItem(POSTS_KEY) || '';
    const usedBytes = new Blob([data]).size;
    const maxBytes = 5 * 1024 * 1024; // 5MB approximate limit

    return {
      usedBytes,
      maxBytes,
      usedMB: (usedBytes / (1024 * 1024)).toFixed(2),
      percentage: ((usedBytes / maxBytes) * 100).toFixed(1)
    };
  } catch (error) {
    return { usedBytes: 0, maxBytes: 5242880, usedMB: '0', percentage: '0' };
  }
};

/**
 * Get total post count
 * @returns {number} Number of posts
 */
export const getPostCount = () => {
  return getPosts().length;
};
