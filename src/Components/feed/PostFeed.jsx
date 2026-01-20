import React, { useState, useEffect } from 'react';
import { Newspaper } from 'lucide-react';
import PostCard from './PostCard';
import { getPosts } from '../../utils/postsStorage';
import { useLanguage } from '../../context/LanguageContext';

const PostFeed = ({ maxPosts = 6 }) => {
  const [posts, setPosts] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const { t } = useLanguage();

  // Load posts from localStorage
  useEffect(() => {
    const loadPosts = () => {
      setPosts(getPosts());
    };

    loadPosts();

    // Listen for storage changes (in case admin adds posts in another tab)
    const handleStorageChange = (e) => {
      if (e.key === 'cgc_posts') {
        loadPosts();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // If no posts, don't render the section
  if (posts.length === 0) {
    return null;
  }

  const displayedPosts = showAll ? posts : posts.slice(0, maxPosts);
  const hasMorePosts = posts.length > maxPosts;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[#dc9859]/10 text-[#dc9859] px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Newspaper className="w-4 h-4" />
            {t.feed.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.feed.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t.feed.subtitle}
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {/* Show More Button */}
        {hasMorePosts && !showAll && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 bg-white border-2 border-[#dc9859] text-[#dc9859] hover:bg-[#dc9859] hover:text-white px-8 py-3 rounded-lg font-medium transition-all duration-300"
            >
              {t.feed.viewAllPosts}
              <span className="bg-[#dc9859]/20 px-2 py-0.5 rounded text-sm">
                {posts.length - maxPosts}+
              </span>
            </button>
          </div>
        )}

        {/* Show Less Button */}
        {showAll && hasMorePosts && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#dc9859] font-medium transition-colors"
            >
              {t.common.showLess}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PostFeed;
