import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  PlusCircle,
  HardDrive,
  TrendingUp,
  ArrowRight,
  Image,
  Video
} from 'lucide-react';
import { getPostCount, getStorageInfo, getPosts } from '../../utils/postsStorage';
import { useLanguage } from '../../context/LanguageContext';

const AdminDashboard = () => {
  const { t, language } = useLanguage();
  const [postCount, setPostCount] = useState(0);
  const [storageInfo, setStorageInfo] = useState({ usedMB: '0', percentage: '0' });
  const [posts, setPosts] = useState([]);

  // Load data
  useEffect(() => {
    const loadData = async () => {
      const count = await getPostCount();
      const storage = await getStorageInfo();
      const loadedPosts = await getPosts();

      setPostCount(count);
      setStorageInfo(storage);
      setPosts(loadedPosts);
    };
    loadData();
  }, []);

  // Calculate media stats
  const totalImages = posts.reduce((acc, post) => {
    return acc + (post.media?.images?.length || 0);
  }, 0);

  const totalVideos = posts.reduce((acc, post) => {
    return acc + (post.media?.video ? 1 : 0);
  }, 0);

  const stats = [
    {
      name: t.admin.totalPosts,
      value: postCount,
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      name: t.admin.images,
      value: totalImages,
      icon: Image,
      color: 'bg-green-500',
    },
    {
      name: t.admin.videos,
      value: totalVideos,
      icon: Video,
      color: 'bg-purple-500',
    },
    {
      name: t.admin.storage,
      value: `${storageInfo.usedMB} MB`,
      icon: HardDrive,
      color: 'bg-orange-500',
      subtitle: `${storageInfo.percentage}% ${t.admin.used}`,
    },
  ];

  const quickActions = [
    {
      name: t.admin.newPost,
      description: t.admin.publishPhotosVideos,
      href: '/cgc-admin/dashboard/create',
      icon: PlusCircle,
      color: 'bg-[#dc9859]',
    },
    {
      name: t.admin.managePosts,
      description: t.admin.viewDeletePosts,
      href: '/cgc-admin/dashboard/posts',
      icon: FileText,
      color: 'bg-[#673d1d]',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t.admin.dashboard}</h1>
        <p className="text-gray-500 mt-1">{t.admin.welcome}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                  {stat.subtitle && (
                    <p className="text-xs text-gray-400 mt-1">{stat.subtitle}</p>
                  )}
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Storage Warning */}
      {parseFloat(storageInfo.percentage) > 80 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <HardDrive className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-800">{t.admin.storageAlmostFull}</h3>
              <p className="text-sm text-yellow-700 mt-1">
                {t.admin.storageWarning.replace('{percentage}', storageInfo.percentage)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.admin.quickActions}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.name}
                to={action.href}
                className="group bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md hover:border-[#dc9859]/30 transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`${action.color} p-3 rounded-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-[#dc9859] transition-colors">
                        {action.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {action.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#dc9859] group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Posts Preview */}
      {posts.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">{t.admin.recentPosts}</h2>
            <Link
              to="/cgc-admin/dashboard/posts"
              className="text-sm text-[#dc9859] hover:text-[#c88847] font-medium"
            >
              {t.admin.viewAll}
            </Link>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-100">
              {posts.slice(0, 3).map((post) => (
                <div key={post.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    {post.media?.images?.[0] && (
                      <img
                        src={post.media.images[0].data}
                        alt=""
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                    )}
                    {!post.media?.images?.[0] && post.media?.video && (
                      <div className="w-16 h-16 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0">
                        <Video className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    {!post.media?.images?.[0] && !post.media?.video && (
                      <div className="w-16 h-16 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-gray-400" />
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 line-clamp-2">
                        {post.text || t.feed.noPostText}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(post.createdAt).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      {post.media?.images?.length > 0 && (
                        <span className="flex items-center gap-1">
                          <Image className="w-4 h-4" />
                          {post.media.images.length}
                        </span>
                      )}
                      {post.media?.video && (
                        <span className="flex items-center gap-1">
                          <Video className="w-4 h-4" />
                          1
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {posts.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t.admin.noPostsYet}
          </h3>
          <p className="text-gray-500 mb-6">
            {t.admin.startCreating}
          </p>
          <Link
            to="/cgc-admin/dashboard/create"
            className="inline-flex items-center gap-2 bg-[#dc9859] hover:bg-[#c88847] text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            {t.admin.createFirstPost}
          </Link>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
