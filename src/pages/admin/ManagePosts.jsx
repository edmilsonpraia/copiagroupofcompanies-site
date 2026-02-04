import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Image,
  Video,
  Trash2,
  PlusCircle,
  AlertCircle,
  X,
  Search
} from 'lucide-react';
import { getPosts, deletePost } from '../../utils/postsStorage';
import { getAllPostImages } from '../../utils/markdownParser';
import { useLanguage } from '../../context/LanguageContext';

const ManagePosts = () => {
  const { t, language } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModal, setDeleteModal] = useState({ open: false, post: null });
  const [isDeleting, setIsDeleting] = useState(false);

  // Load posts
  useEffect(() => {
    const loadPosts = async () => {
      const loadedPosts = await getPosts();
      setPosts(loadedPosts);
    };
    loadPosts();
  }, []);

  // Filter posts by search term
  const filteredPosts = posts.filter(post =>
    post.text?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle delete
  const handleDelete = async () => {
    if (!deleteModal.post) return;

    setIsDeleting(true);

    try {
      await deletePost(deleteModal.post.id);
      const updatedPosts = await getPosts();
      setPosts(updatedPosts);
      setDeleteModal({ open: false, post: null });
    } catch (error) {
      console.error('Error deleting post:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t.admin.manageTitle}</h1>
          <p className="text-gray-500 mt-1">{posts.length} {t.admin.totalPublications}</p>
        </div>
        <Link
          to="/cgc-admin/dashboard/create"
          className="inline-flex items-center gap-2 bg-[#dc9859] hover:bg-[#c88847] text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <PlusCircle className="w-5 h-5" />
          {t.admin.createPost}
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.admin.searchPosts}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc9859] focus:border-[#dc9859] focus:outline-none transition-all"
        />
      </div>

      {/* Posts List */}
      {filteredPosts.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-100">
            {filteredPosts.map((post) => (
              <div key={post.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Thumbnail */}
                  <div className="flex-shrink-0">
                    {(() => {
                      const postImages = getAllPostImages(post);
                      if (postImages.length > 0) {
                        return (
                          <img
                            src={postImages[0].data}
                            alt=""
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                        );
                      }
                      if (post.media?.video || post.contentBlocks?.some(b => b.type === 'video')) {
                        return (
                          <div className="w-20 h-20 rounded-lg bg-purple-100 flex items-center justify-center">
                            <Video className="w-8 h-8 text-purple-500" />
                          </div>
                        );
                      }
                      return (
                        <div className="w-20 h-20 rounded-lg bg-gray-100 flex items-center justify-center">
                          <FileText className="w-8 h-8 text-gray-400" />
                        </div>
                      );
                    })()}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 line-clamp-2 mb-2">
                      {post.text || t.feed.noPostText}
                    </p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span>{formatDate(post.createdAt)}</span>

                      {(() => {
                        const imgCount = getAllPostImages(post).length;
                        return imgCount > 0 ? (
                          <span className="flex items-center gap-1">
                            <Image className="w-4 h-4" />
                            {imgCount} {imgCount === 1 ? t.admin.image : t.feed.photos}
                          </span>
                        ) : null;
                      })()}

                      {post.media?.video && (
                        <span className="flex items-center gap-1">
                          <Video className="w-4 h-4" />
                          1 {t.admin.video}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => setDeleteModal({ open: true, post })}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm ? t.admin.noResults : t.admin.noPosts}
          </h3>
          <p className="text-gray-500 mb-6">
            {searchTerm
              ? t.admin.tryOtherTerms
              : t.admin.startCreatingPosts}
          </p>
          {!searchTerm && (
            <Link
              to="/cgc-admin/dashboard/create"
              className="inline-flex items-center gap-2 bg-[#dc9859] hover:bg-[#c88847] text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <PlusCircle className="w-5 h-5" />
              {t.admin.createPublication}
            </Link>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => !isDeleting && setDeleteModal({ open: false, post: null })}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <button
              onClick={() => !isDeleting && setDeleteModal({ open: false, post: null })}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              disabled={isDeleting}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {t.admin.deletePost}
              </h3>

              <p className="text-gray-500 mb-6">
                {t.admin.deleteWarning}
              </p>

              {/* Preview */}
              {deleteModal.post && (
                <div className="bg-gray-50 rounded-lg p-3 mb-6 text-left">
                  <p className="text-sm text-gray-700 line-clamp-2">
                    {deleteModal.post.text || t.feed.noPostText}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(deleteModal.post.createdAt)}
                  </p>
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDeleteModal({ open: false, post: null })}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  {t.common.cancel}
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isDeleting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t.admin.deleting}
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      {t.common.delete}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePosts;
