import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  Send,
  AlertCircle,
  CheckCircle,
  ChevronUp,
  ChevronDown,
  Trash2,
  Type,
  Image,
  Images,
  Video
} from 'lucide-react';
import { createPost } from '../../utils/postsStorage';
import { createDefaultBlock, buildLegacyFields, parseSimpleMarkdown } from '../../utils/markdownParser';
import { getVideoEmbedUrl } from '../../utils/mediaHelpers';
import { useLanguage } from '../../context/LanguageContext';
import BlockToolbar from '../../Components/admin/BlockToolbar';
import TextBlockEditor from '../../Components/admin/TextBlockEditor';
import ImageBlockEditor from '../../Components/admin/ImageBlockEditor';
import CarouselBlockEditor from '../../Components/admin/CarouselBlockEditor';
import VideoBlockEditor from '../../Components/admin/VideoBlockEditor';
import BlockRenderer from '../../Components/feed/BlockRenderer';

const blockTypeIcons = {
  text: Type,
  image: Image,
  carousel: Images,
  video: Video,
};

const blockTypeLabels = {
  text: 'Texto',
  image: 'Imagem',
  carousel: 'Carrossel',
  video: 'Video',
};

const CreatePost = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [blocks, setBlocks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [blockErrors, setBlockErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Block management
  const addBlock = (type) => {
    const newBlock = createDefaultBlock(type);
    setBlocks(prev => [...prev, newBlock]);
  };

  const removeBlock = (blockId) => {
    setBlocks(prev => prev.filter(b => b.id !== blockId));
    setBlockErrors(prev => {
      const updated = { ...prev };
      delete updated[blockId];
      return updated;
    });
  };

  const moveBlock = (blockId, direction) => {
    setBlocks(prev => {
      const index = prev.findIndex(b => b.id === blockId);
      if (index === -1) return prev;

      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.length) return prev;

      const newBlocks = [...prev];
      [newBlocks[index], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[index]];
      return newBlocks;
    });
  };

  const updateBlockContent = (blockId, newContent) => {
    setBlocks(prev => prev.map(b =>
      b.id === blockId ? { ...b, content: newContent } : b
    ));
  };

  const setBlockError = (blockId) => (error) => {
    setBlockErrors(prev => ({ ...prev, [blockId]: error }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (blocks.length === 0) {
      newErrors.general = t.admin?.noBlocks || 'Adicione pelo menos um bloco de conteúdo.';
    }

    // Check that blocks have content
    let hasContent = false;
    for (const block of blocks) {
      if (block.type === 'text' && block.content.text?.trim()) hasContent = true;
      if ((block.type === 'image' || block.type === 'carousel') && block.content.images?.length > 0) hasContent = true;
      if (block.type === 'video' && block.content.url && getVideoEmbedUrl(block.content.url)) hasContent = true;
    }

    if (blocks.length > 0 && !hasContent) {
      newErrors.general = t.admin?.emptyBlocks || 'Os blocos de conteúdo estão vazios.';
    }

    // Check carousel has at least 2 images
    for (const block of blocks) {
      if (block.type === 'carousel' && block.content.images?.length === 1) {
        newErrors.general = t.admin?.carouselMinImages || 'O carrossel precisa de pelo menos 2 imagens.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      // Build content blocks for the API
      const contentBlocks = blocks.map(block => {
        if (block.type === 'text') {
          return {
            ...block,
            content: {
              text: block.content.text,
              html: parseSimpleMarkdown(block.content.text)
            }
          };
        }
        if (block.type === 'video') {
          return {
            ...block,
            content: {
              url: block.content.url,
              embedUrl: getVideoEmbedUrl(block.content.url) || ''
            }
          };
        }
        return block;
      });

      // Build legacy fields for backward compatibility
      const legacy = buildLegacyFields(blocks);

      const postData = {
        text: legacy.text,
        contentBlocks: contentBlocks,
        media: legacy.media,
      };

      await createPost(postData);
      setSuccess(true);

      setTimeout(() => {
        navigate('/cgc-admin/dashboard/posts');
      }, 1500);
    } catch (error) {
      setErrors({ general: error.message || 'Erro ao criar post.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Render block editor based on type
  const renderBlockEditor = (block) => {
    switch (block.type) {
      case 'text':
        return (
          <TextBlockEditor
            content={block.content}
            onChange={(c) => updateBlockContent(block.id, c)}
          />
        );
      case 'image':
        return (
          <ImageBlockEditor
            content={block.content}
            onChange={(c) => updateBlockContent(block.id, c)}
            errors={blockErrors[block.id]}
            setErrors={setBlockError(block.id)}
          />
        );
      case 'carousel':
        return (
          <CarouselBlockEditor
            content={block.content}
            onChange={(c) => updateBlockContent(block.id, c)}
            errors={blockErrors[block.id]}
            setErrors={setBlockError(block.id)}
          />
        );
      case 'video':
        return (
          <VideoBlockEditor
            content={block.content}
            onChange={(c) => updateBlockContent(block.id, c)}
          />
        );
      default:
        return null;
    }
  };

  // Build preview blocks with parsed HTML
  const previewBlocks = blocks.map(block => {
    if (block.type === 'text') {
      return {
        ...block,
        content: {
          ...block.content,
          html: parseSimpleMarkdown(block.content.text)
        }
      };
    }
    if (block.type === 'video') {
      return {
        ...block,
        content: {
          ...block.content,
          embedUrl: getVideoEmbedUrl(block.content.url) || ''
        }
      };
    }
    return block;
  }).filter(block => {
    if (block.type === 'text') return block.content.text?.trim();
    if (block.type === 'image' || block.type === 'carousel') return block.content.images?.length > 0;
    if (block.type === 'video') return block.content.url && block.content.embedUrl;
    return false;
  });

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t.admin.newPost}</h1>
        <p className="text-gray-500 mt-1">{t.admin?.newPostDescBlocks || t.admin.newPostDesc}</p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span>{t.admin.postCreated}</span>
        </div>
      )}

      {/* Error Message */}
      {errors.general && (
        <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <span>{errors.general}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Editor (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Block Toolbar */}
          <BlockToolbar onAddBlock={addBlock} />

          {/* Block list */}
          {blocks.length === 0 && (
            <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200">
              <p className="text-gray-400 text-sm">
                {t.admin?.noBlocksYet || 'Clique nos botões acima para adicionar blocos de conteúdo'}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {blocks.map((block, index) => {
              const BlockIcon = blockTypeIcons[block.type];
              return (
                <div
                  key={block.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                >
                  {/* Block header */}
                  <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <BlockIcon className="w-4 h-4" />
                      <span className="font-medium">
                        {t.admin?.[`block${block.type.charAt(0).toUpperCase() + block.type.slice(1)}`] || blockTypeLabels[block.type]}
                      </span>
                      <span className="text-xs text-gray-400">#{index + 1}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveBlock(block.id, 'up')}
                        disabled={index === 0}
                        className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 transition-colors"
                        title="Mover para cima"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlock(block.id, 'down')}
                        disabled={index === blocks.length - 1}
                        className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 transition-colors"
                        title="Mover para baixo"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBlock(block.id)}
                        className="p-1 text-red-400 hover:text-red-600 transition-colors ml-1"
                        title="Remover bloco"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Block editor content */}
                  <div className="p-4">
                    {renderBlockEditor(block)}
                    {blockErrors[block.id] && (
                      <p className="text-red-500 text-xs mt-2">{blockErrors[block.id]}</p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Actions */}
            {blocks.length > 0 && (
              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Eye className="w-5 h-5" />
                  {showPreview ? t.admin.hide : t.admin.preview}
                </button>

                <button
                  type="submit"
                  disabled={isLoading || success}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#dc9859] hover:bg-[#c88847] disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t.admin.publishing}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t.admin.publish}
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Preview Panel (2 cols) */}
        <div className={`lg:col-span-2 ${showPreview ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-24">
            <h3 className="text-sm font-medium text-gray-500 mb-3">{t.admin.previewTitle}</h3>
            {previewBlocks.length > 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Preview header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#dc9859] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs">CGC</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{t.admin.copiaGroupCompanies}</p>
                      <p className="text-xs text-gray-500">{t.feed.justNow}</p>
                    </div>
                  </div>
                </div>

                {/* Preview blocks */}
                {previewBlocks.map((block) => (
                  <BlockRenderer key={block.id} block={block} />
                ))}
              </div>
            ) : (
              <div className="bg-gray-100 rounded-xl p-8 text-center">
                <Eye className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">
                  {t.admin.addContent}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
