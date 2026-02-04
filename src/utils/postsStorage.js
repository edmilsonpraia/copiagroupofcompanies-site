// Posts storage using PHP backend API
import { getPostsAPI, getPostAPI, createPostAPI, updatePostAPI, deletePostAPI } from './apiClient';

/**
 * Get all posts from backend
 * @returns {Promise<Array>} Array of posts sorted by date (newest first)
 */
export const getPosts = async () => {
  try {
    return await getPostsAPI();
  } catch (error) {
    console.error('Error reading posts from backend:', error);
    return [];
  }
};

/**
 * Get a single post by ID
 * @param {string} id - Post ID
 * @returns {Promise<Object|null>} Post object or null if not found
 */
export const getPost = async (id) => {
  try {
    return await getPostAPI(id);
  } catch (error) {
    console.error('Error reading post:', error);
    return null;
  }
};

/**
 * Create a new post
 * @param {Object} postData - Post data (text, media)
 * @returns {Promise<Object>} Created post with ID and timestamps
 */
export const createPost = async (postData) => {
  try {
    const payload = {
      text: postData.text || '',
      images: postData.images || [],
      video: postData.video || null
    };

    // Include content blocks if present
    if (postData.contentBlocks && postData.contentBlocks.length > 0) {
      payload.contentBlocks = postData.contentBlocks;
    }

    // Include media if present (for block-based posts)
    if (postData.media) {
      payload.media = postData.media;
    }

    return await createPostAPI(payload);
  } catch (error) {
    console.error('Error creating post:', error);
    throw new Error('Não foi possível criar o post. Verifique a conexão.');
  }
};

/**
 * Update an existing post
 * @param {string} id - Post ID
 * @param {Object} postData - Updated post data
 * @returns {Promise<Object>} Updated post
 */
export const updatePost = async (id, postData) => {
  try {
    return await updatePostAPI(id, postData);
  } catch (error) {
    console.error('Error updating post:', error);
    throw new Error('Não foi possível atualizar o post.');
  }
};

/**
 * Delete a post by ID
 * @param {string} id - Post ID to delete
 * @returns {Promise<boolean>} True if deleted, false if not found
 */
export const deletePost = async (id) => {
  try {
    await deletePostAPI(id);
    return true;
  } catch (error) {
    console.error('Error deleting post:', error);
    return false;
  }
};

/**
 * Clear all posts (admin function)
 * Note: This would require a backend endpoint, not implemented yet
 */
export const clearAllPosts = async () => {
  console.warn('clearAllPosts: Not implemented on backend. Delete posts individually.');
  return false;
};

/**
 * Get storage usage info
 * Note: With backend storage, this is less relevant but kept for compatibility
 * @returns {Promise<Object>} Storage info placeholder
 */
export const getStorageInfo = async () => {
  try {
    const posts = await getPosts();
    const dataSize = JSON.stringify(posts).length;

    return {
      usedBytes: dataSize,
      maxBytes: 50 * 1024 * 1024, // 50MB placeholder for backend
      usedMB: (dataSize / (1024 * 1024)).toFixed(2),
      percentage: ((dataSize / (50 * 1024 * 1024)) * 100).toFixed(1)
    };
  } catch (error) {
    return { usedBytes: 0, maxBytes: 52428800, usedMB: '0', percentage: '0' };
  }
};

/**
 * Get total post count
 * @returns {Promise<number>} Number of posts
 */
export const getPostCount = async () => {
  try {
    const posts = await getPosts();
    return posts.length;
  } catch (error) {
    return 0;
  }
};
