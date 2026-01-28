
import React from 'react';
import { THEMES } from '../constants';
import { ThemeMode } from '../types';

interface VideoPlayerProps {
  url: string;
  theme: ThemeMode;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, theme }) => {
  const t = THEMES[theme];

  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getYoutubeId(url);

  if (!url || !videoId) {
    return (
      <div className={`w-full aspect-video rounded-3xl ${t.card} border-2 border-dashed ${t.border} flex flex-col items-center justify-center text-center p-8 transition-colors`}>
        <div className={`w-16 h-16 rounded-full ${t.primary} bg-opacity-10 flex items-center justify-center mb-4`}>
          <svg className={`w-8 h-8 ${t.text} opacity-50`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className={`text-lg font-semibold ${t.text} mb-2`}>No Video Loaded</h3>
        <p className={`${t.secondary} max-w-xs`}>Paste a YouTube URL in the top bar to start watching and learning.</p>
      </div>
    );
  }

  return (
    <div className={`w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border ${t.border} transition-colors bg-black`}>
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoPlayer;
