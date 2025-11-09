'use client';

import { useState } from 'react';

interface ContentGeneratorProps {
  onAddToQueue: (video: any) => void;
}

const niches = [
  'Tech Reviews',
  'Life Hacks',
  'Personal Finance',
  'Cooking & Recipes',
  'DIY & Crafts',
  'Productivity Tips',
  'Health & Wellness',
  'Travel Guides',
  'History Facts',
  'Science Explained',
  'Top 10 Lists',
  'True Crime',
  'Mystery Stories',
  'Motivational',
  'Book Summaries'
];

export default function ContentGenerator({ onAddToQueue }: ContentGeneratorProps) {
  const [niche, setNiche] = useState('');
  const [customTopic, setCustomTopic] = useState('');
  const [targetLength, setTargetLength] = useState('10');
  const [generating, setGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any>(null);

  const handleGenerate = async () => {
    setGenerating(true);

    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niche: customTopic || niche,
          targetLength: parseInt(targetLength)
        })
      });

      const data = await response.json();
      setGeneratedContent(data);
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Error generating content. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleAddToQueue = () => {
    if (generatedContent) {
      onAddToQueue(generatedContent);
      setGeneratedContent(null);
      alert('Added to video queue!');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Generate Video Content</h2>
        <p className="text-gray-600">AI-powered content generation for your faceless YouTube channel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Niche
          </label>
          <select
            value={niche}
            onChange={(e) => {
              setNiche(e.target.value);
              setCustomTopic('');
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">Choose a niche...</option>
            {niches.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Or Custom Topic
          </label>
          <input
            type="text"
            value={customTopic}
            onChange={(e) => {
              setCustomTopic(e.target.value);
              setNiche('');
            }}
            placeholder="Enter your own topic..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Video Length (minutes)
          </label>
          <input
            type="number"
            value={targetLength}
            onChange={(e) => setTargetLength(e.target.value)}
            min="5"
            max="20"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={handleGenerate}
            disabled={generating || (!niche && !customTopic)}
            className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium transition-colors"
          >
            {generating ? 'Generating...' : 'Generate Content'}
          </button>
        </div>
      </div>

      {generating && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <div>
              <p className="text-blue-900 font-medium">Generating your content...</p>
              <p className="text-blue-700 text-sm">This may take 30-60 seconds</p>
            </div>
          </div>
        </div>
      )}

      {generatedContent && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-4">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-green-900">{generatedContent.title}</h3>
            <button
              onClick={handleAddToQueue}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
            >
              Add to Queue
            </button>
          </div>

          <div>
            <h4 className="font-semibold text-green-900 mb-2">Description:</h4>
            <p className="text-green-800 text-sm">{generatedContent.description}</p>
          </div>

          <div>
            <h4 className="font-semibold text-green-900 mb-2">Script Preview:</h4>
            <div className="bg-white rounded p-4 max-h-64 overflow-y-auto">
              <p className="text-gray-700 text-sm whitespace-pre-line">{generatedContent.script?.substring(0, 500)}...</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-green-900 mb-2">Tags:</h4>
            <div className="flex flex-wrap gap-2">
              {generatedContent.tags?.map((tag: string, idx: number) => (
                <span key={idx} className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-green-200">
            <div>
              <p className="text-green-700 text-sm">Estimated Length</p>
              <p className="text-green-900 font-semibold">{generatedContent.estimatedLength} minutes</p>
            </div>
            <div>
              <p className="text-green-700 text-sm">Thumbnail Style</p>
              <p className="text-green-900 font-semibold">{generatedContent.thumbnailStyle}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
