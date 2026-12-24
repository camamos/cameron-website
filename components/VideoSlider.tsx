import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Video } from '../types';
import VideoCard from './VideoCard';

export const outline = { textShadow: '3px 3px 0px #18181b, -1px -1px 0px #18181b, 1px -1px 0px #18181b, -1px 1px 0px #18181b, 3px 0px 0px #18181b, 0px 3px 0px #18181b' };
const arrow = 'w-12 h-12 md:w-16 md:h-16 rounded-full bg-black hover:bg-[#EF5B25] text-white flex items-center justify-center transition-all border-2 border-black/10 hover:border-black shadow-xl';

const VideoSlider: React.FC<{ videos: Video[]; title: string }> = ({ videos, title }) => {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + videos.length) % videos.length);
  return (
    <div className="w-full">
      <div className="flex flex-col items-center gap-8 mb-10">
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic text-[#EF5B25] text-center leading-none" style={outline}>{title}</h2>
        <div className="flex gap-4">
          <button type="button" onClick={() => go(i - 1)} className={arrow} aria-label="Previous video"><ChevronLeft size={32} /></button>
          <button type="button" onClick={() => go(i + 1)} className={arrow} aria-label="Next video"><ChevronRight size={32} /></button>
        </div>
      </div>
      <div className="overflow-hidden">
        <div data-track className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${i * 100}%)` }}>
          {videos.map((v, n) => (
            <div key={v.youtubeId} inert={n !== i} className="w-full shrink-0 px-2"><div className="max-w-3xl mx-auto"><VideoCard video={v} /></div></div>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-1 mt-8">
        {videos.map((v, n) => (
          <button type="button" key={v.youtubeId} onClick={() => setI(n)} aria-label={`Show ${v.title}`} aria-current={i === n} className="p-2"><span className={`block h-1.5 transition-all duration-300 rounded-full ${i === n ? 'w-12 bg-[#EF5B25]' : 'w-3 bg-zinc-400'}`}></span></button>
        ))}
      </div>
    </div>
  );
};
export default VideoSlider;
