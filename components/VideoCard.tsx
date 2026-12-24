import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { thumb } from '../content';
import { Video } from '../types';

const VideoCard: React.FC<{ video: Video }> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-[2rem] bg-black shadow-sm group">
      {playing ? (
        <iframe src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 w-full h-full border-0"></iframe>
      ) : (
        <button type="button" data-video={video.youtubeId} onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`} className="absolute inset-0 w-full h-full text-left">
          <img src={thumb(video)} alt="" width={1280} height={720} loading="lazy" className="w-full h-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/80 to-transparent"></span>
          <span className="absolute top-4 left-4 right-4 flex items-center gap-3">
            <img src="/favicon.svg" alt="" width={40} height={40} className="w-10 h-10 rounded-full border border-white/20 shrink-0" />
            <span className="text-white font-medium text-sm md:text-base line-clamp-2 leading-tight drop-shadow-md">{video.title}</span>
          </span>
          <span className="absolute inset-0 flex items-center justify-center"><span className="w-16 h-11 bg-[#FF0000] rounded-xl flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-110"><Play className="text-white fill-white ml-1" size={20} /></span></span>
          <span className="absolute bottom-3 right-4 bg-black/80 text-white px-1.5 py-0.5 text-[10px] font-bold rounded-sm uppercase tracking-tighter">{video.label}</span>
        </button>
      )}
    </div>
  );
};
export default VideoCard;
