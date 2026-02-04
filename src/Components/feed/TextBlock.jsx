import React from 'react';
import { parseSimpleMarkdown } from '../../utils/markdownParser';

const TextBlock = ({ content }) => {
  const html = content.html || parseSimpleMarkdown(content.text || '');

  if (!html) return null;

  return (
    <div className="px-4 py-3">
      <div
        className="text-gray-800 whitespace-pre-wrap leading-relaxed prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};

export default TextBlock;
