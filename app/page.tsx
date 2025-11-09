'use client';

import { useState } from 'react';
import ContentGenerator from './components/ContentGenerator';
import VideoQueue from './components/VideoQueue';
import Analytics from './components/Analytics';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generate' | 'queue' | 'analytics'>('generate');
  const [videoQueue, setVideoQueue] = useState<any[]>([]);

  const addToQueue = (video: any) => {
    setVideoQueue([...videoQueue, { ...video, id: Date.now(), status: 'queued' }]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <svg className="w-8 h-8 text-red-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <h1 className="text-2xl font-bold text-gray-900">YouTube Automation Studio</h1>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('generate')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'generate'
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Generate Content
              </button>
              <button
                onClick={() => setActiveTab('queue')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'queue'
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Video Queue ({videoQueue.length})
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'analytics'
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'generate' && <ContentGenerator onAddToQueue={addToQueue} />}
            {activeTab === 'queue' && <VideoQueue queue={videoQueue} setQueue={setVideoQueue} />}
            {activeTab === 'analytics' && <Analytics />}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Channel Tips for US Audience</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Best Posting Times</h3>
              <p className="text-sm text-blue-700">Mon-Fri: 2-4 PM EST, Sat-Sun: 9-11 AM EST</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">Popular Niches</h3>
              <p className="text-sm text-green-700">Tech reviews, Life hacks, Finance, Cooking, DIY</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">Optimal Length</h3>
              <p className="text-sm text-purple-700">8-12 minutes for maximum ad revenue</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
