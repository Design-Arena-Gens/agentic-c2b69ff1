'use client';

import { useState } from 'react';
import { format } from 'date-fns';

interface VideoQueueProps {
  queue: any[];
  setQueue: (queue: any[]) => void;
}

export default function VideoQueue({ queue, setQueue }: VideoQueueProps) {
  const [processingId, setProcessingId] = useState<number | null>(null);

  const handleCreateVideo = async (videoId: number) => {
    setProcessingId(videoId);

    try {
      const video = queue.find(v => v.id === videoId);

      const response = await fetch('/api/create-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(video)
      });

      const data = await response.json();

      setQueue(queue.map(v =>
        v.id === videoId
          ? { ...v, status: 'completed', videoUrl: data.videoUrl, createdAt: new Date().toISOString() }
          : v
      ));
    } catch (error) {
      console.error('Error creating video:', error);
      setQueue(queue.map(v =>
        v.id === videoId
          ? { ...v, status: 'failed' }
          : v
      ));
    } finally {
      setProcessingId(null);
    }
  };

  const handleRemove = (videoId: number) => {
    setQueue(queue.filter(v => v.id !== videoId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'queued': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Video Queue</h2>
        <p className="text-gray-600">Manage and process your generated video content</p>
      </div>

      {queue.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No videos in queue</h3>
          <p className="mt-1 text-sm text-gray-500">Generate some content to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {queue.map((video) => (
            <div key={video.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{video.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(video.status)}`}>
                      {video.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{video.description}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {video.tags?.slice(0, 5).map((tag: string, idx: number) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>Length: {video.estimatedLength} min</span>
                    {video.createdAt && (
                      <span>Created: {format(new Date(video.createdAt), 'MMM d, yyyy h:mm a')}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  {video.status === 'queued' && (
                    <button
                      onClick={() => handleCreateVideo(video.id)}
                      disabled={processingId === video.id}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:bg-gray-400 text-sm font-medium whitespace-nowrap"
                    >
                      {processingId === video.id ? 'Processing...' : 'Create Video'}
                    </button>
                  )}
                  {video.status === 'completed' && video.videoUrl && (
                    <a
                      href={video.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm font-medium text-center whitespace-nowrap"
                    >
                      View Video
                    </a>
                  )}
                  <button
                    onClick={() => handleRemove(video.id)}
                    className="border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 text-sm font-medium whitespace-nowrap"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {video.status === 'processing' && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded p-4">
                  <div className="flex items-center gap-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <p className="text-blue-900 text-sm font-medium">Creating video... This may take 2-5 minutes</p>
                  </div>
                </div>
              )}

              {video.status === 'failed' && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded p-4">
                  <p className="text-red-900 text-sm font-medium">Failed to create video. Please try again.</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
