'use client';

import { useState, useEffect } from 'react';

export default function Analytics() {
  const [stats, setStats] = useState({
    totalVideos: 12,
    totalViews: 45680,
    totalSubscribers: 1234,
    avgViewDuration: '6:32',
    topPerformingNiche: 'Tech Reviews',
    revenueEstimate: 156.78
  });

  const [trends, setTrends] = useState([
    { date: 'Jan 15', views: 3200, subscribers: 45 },
    { date: 'Jan 22', views: 4100, subscribers: 67 },
    { date: 'Jan 29', views: 5200, subscribers: 89 },
    { date: 'Feb 5', views: 6800, subscribers: 123 },
    { date: 'Feb 12', views: 8500, subscribers: 167 },
    { date: 'Feb 19', views: 10200, subscribers: 234 },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Channel Analytics</h2>
        <p className="text-gray-600">Track your channel performance and growth</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-blue-100 text-sm">Total Views</p>
              <p className="text-3xl font-bold mt-1">{stats.totalViews.toLocaleString()}</p>
            </div>
            <svg className="w-8 h-8 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div className="flex items-center text-blue-100 text-sm">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span>+32% from last month</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-purple-100 text-sm">Subscribers</p>
              <p className="text-3xl font-bold mt-1">{stats.totalSubscribers.toLocaleString()}</p>
            </div>
            <svg className="w-8 h-8 text-purple-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div className="flex items-center text-purple-100 text-sm">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span>+18% from last month</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-green-100 text-sm">Est. Revenue</p>
              <p className="text-3xl font-bold mt-1">${stats.revenueEstimate}</p>
            </div>
            <svg className="w-8 h-8 text-green-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex items-center text-green-100 text-sm">
            <span>Last 30 days</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Total Videos Published</span>
                <span className="font-semibold text-gray-900">{stats.totalVideos}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Avg. View Duration</span>
                <span className="font-semibold text-gray-900">{stats.avgViewDuration}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Top Performing Niche</span>
                <span className="font-semibold text-gray-900">{stats.topPerformingNiche}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Engagement Rate</span>
                <span className="font-semibold text-gray-900">4.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '42%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Growth Trends</h3>
          <div className="space-y-3">
            {trends.slice(-4).map((trend, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{trend.date}</span>
                <div className="flex gap-4">
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Views</p>
                    <p className="text-sm font-semibold text-blue-600">{trend.views.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Subs</p>
                    <p className="text-sm font-semibold text-purple-600">+{trend.subscribers}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Videos</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <p className="font-medium text-gray-900">10 Tech Gadgets That Changed Everything in 2024</p>
              <p className="text-sm text-gray-500">Tech Reviews • Published Jan 15, 2025</p>
            </div>
            <div className="text-right ml-4">
              <p className="text-lg font-bold text-blue-600">12.3K</p>
              <p className="text-xs text-gray-500">views</p>
            </div>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <p className="font-medium text-gray-900">5 Money Mistakes You're Making Right Now</p>
              <p className="text-sm text-gray-500">Personal Finance • Published Jan 22, 2025</p>
            </div>
            <div className="text-right ml-4">
              <p className="text-lg font-bold text-blue-600">9.8K</p>
              <p className="text-xs text-gray-500">views</p>
            </div>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <p className="font-medium text-gray-900">The Secret History of Ancient Rome Nobody Tells You</p>
              <p className="text-sm text-gray-500">History Facts • Published Feb 1, 2025</p>
            </div>
            <div className="text-right ml-4">
              <p className="text-lg font-bold text-blue-600">8.5K</p>
              <p className="text-xs text-gray-500">views</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
