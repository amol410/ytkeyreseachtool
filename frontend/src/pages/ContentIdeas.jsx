import { useState } from 'react';
import SearchInput from '../components/common/SearchInput';
import PageHeader from '../components/layout/PageHeader';
import ContentIdeasGrid from '../components/content/ContentIdeasGrid';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { getContentIdeas, getTags, getDescriptionTemplate, getUploadRecommendations } from '../services/contentService';
import { LightBulbIcon, ClipboardDocumentIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';
import { useToast } from '../components/common/Toast';

export default function ContentIdeas() {
  const [keyword, setKeyword] = useState('');
  const [ideas, setIdeas] = useState([]);
  const [tags, setTags] = useState([]);
  const [description, setDescription] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('ideas');
  const toast = useToast();

  const handleSearch = async (query) => {
    setKeyword(query);
    setLoading(true);
    const [ideasData, tagsData, descData, recsData] = await Promise.all([
      getContentIdeas(query),
      getTags(query),
      getDescriptionTemplate(query),
      getUploadRecommendations(query),
    ]);
    setIdeas(ideasData);
    setTags(tagsData);
    setDescription(descData);
    setRecommendations(recsData);
    setLoading(false);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const sections = [
    { key: 'ideas', label: 'Video Ideas', icon: LightBulbIcon },
    { key: 'tags', label: 'Tags', icon: TagIcon },
    { key: 'description', label: 'Description', icon: ClipboardDocumentIcon },
    { key: 'schedule', label: 'Upload Schedule', icon: ClockIcon },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader title="Content Ideas Generator" subtitle="Get video ideas, tags, and descriptions for your keyword" />

      <SearchInput
        onSearch={handleSearch}
        placeholder="Enter a keyword to generate content ideas..."
        loading={loading}
      />

      {loading && <LoadingSpinner size="lg" text="Generating content ideas..." />}

      {!loading && ideas.length > 0 && (
        <>
          {/* Section tabs */}
          <div className="flex gap-2">
            {sections.map(sec => (
              <button
                key={sec.key}
                onClick={() => setActiveSection(sec.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === sec.key
                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                    : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-slate-200'
                }`}
              >
                <sec.icon className="w-4 h-4" />
                {sec.label}
              </button>
            ))}
          </div>

          {/* Ideas */}
          {activeSection === 'ideas' && <ContentIdeasGrid ideas={ideas} />}

          {/* Tags */}
          {activeSection === 'tags' && (
            <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-300">Suggested Tags ({tags.length})</h3>
                <button onClick={() => copyToClipboard(tags.join(', '))} className="text-xs text-blue-400 hover:text-blue-300">
                  Copy All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-300 hover:border-blue-500/30 cursor-pointer transition-colors" onClick={() => copyToClipboard(tag)}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {activeSection === 'description' && (
            <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-300">Description Template</h3>
                <button onClick={() => copyToClipboard(description)} className="text-xs text-blue-400 hover:text-blue-300">
                  Copy
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-sm text-slate-300 bg-slate-800/50 rounded-lg p-4 max-h-96 overflow-y-auto font-sans leading-relaxed">
                {description}
              </pre>
            </div>
          )}

          {/* Schedule */}
          {activeSection === 'schedule' && recommendations && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Upload Recommendations</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Best Day', value: recommendations.bestDay },
                    { label: 'Best Time', value: recommendations.bestTime },
                    { label: 'Optimal Length', value: recommendations.optimalLength },
                    { label: 'Frequency', value: recommendations.recommendedFrequency },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">{item.label}</span>
                      <span className="text-sm text-slate-200 font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Thumbnail Tips</h3>
                <ul className="space-y-2">
                  {recommendations.thumbnailTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="text-blue-400 mt-0.5">•</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-slate-300 mb-4">Title Formulas</h3>
                <div className="space-y-2">
                  {recommendations.titleFormulas.map((formula, i) => (
                    <div key={i} className="flex items-center justify-between px-3 py-2 bg-slate-800/50 rounded-lg">
                      <span className="text-sm text-slate-300">{formula}</span>
                      <button onClick={() => copyToClipboard(formula)} className="text-xs text-blue-400 hover:text-blue-300 ml-3 flex-shrink-0">
                        Copy
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {!loading && !ideas.length && (
        <div className="text-center py-16">
          <LightBulbIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">Generate Content Ideas</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Enter a keyword to get video title suggestions, tags, descriptions, and upload schedule recommendations
          </p>
        </div>
      )}
    </div>
  );
}
