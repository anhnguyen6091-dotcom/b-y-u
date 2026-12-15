import { useEffect, useRef, useState } from 'react';
import { Disc3, Music2, Pause, Play, Sparkles, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import { giftConfig } from '../data/giftConfig';
import { MusicBoxPlayer } from '../utils/musicBoxAudio';

interface MusicPlayerProps {
  effectsEnabled: boolean;
  onToggleEffects: () => void;
}

export function MusicPlayer({ effectsEnabled, onToggleEffects }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState<string>(giftConfig.music.mp3Url);
  const [trackTitle, setTrackTitle] = useState<string>(giftConfig.music.title);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicBoxRef = useRef<MusicBoxPlayer | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    musicBoxRef.current = new MusicBoxPlayer();
    return () => {
      musicBoxRef.current?.dispose();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const stopAll = () => {
    musicBoxRef.current?.pause();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const togglePlay = async () => {
    if (isPlaying) {
      stopAll();
      setIsPlaying(false);
      return;
    }

    if (customAudioUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio(customAudioUrl);
        audioRef.current.loop = true;
        audioRef.current.volume = 0.65;
      } else if (audioRef.current.src !== customAudioUrl) {
        audioRef.current.src = customAudioUrl;
      }

      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        // Fallback smoothly to music box if custom URL fails
        musicBoxRef.current?.start();
        setIsPlaying(true);
      }
    } else {
      musicBoxRef.current?.start();
      setIsPlaying(true);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    stopAll();
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;
    setCustomAudioUrl(nextUrl);
    setTrackTitle(file.name.replace(/\.[^/.]+$/, ''));

    if (!audioRef.current) {
      audioRef.current = new Audio(nextUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.65;
    } else {
      audioRef.current.src = nextUrl;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      <div className="glass-romantic flex items-center gap-3 rounded-full py-2 pl-2.5 pr-3.5 shadow-2xl">
        {/* Spinning vinyl disc */}
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-950 via-zinc-900 to-rose-900 ring-1 ring-rose-200/30">
          <Disc3
            className={`h-7 w-7 text-rose-200/90 ${
              isPlaying ? 'animate-spin-vinyl' : ''
            }`}
          />
          <span className="absolute h-2 w-2 rounded-full bg-rose-300 shadow-[0_0_8px_#fbcfe8]" />
        </div>

        {/* Track info */}
        <div className="hidden max-w-[140px] flex-col sm:flex">
          <span className="truncate text-xs font-medium text-rose-50">
            {trackTitle}
          </span>
          <span className="flex items-center gap-1 truncate text-[11px] text-rose-200/75">
            <Music2 className="h-3 w-3 shrink-0 text-rose-300" />
            {isPlaying ? 'Đang phát nhạc' : 'Chạm để nghe nhạc'}
          </span>
        </div>

        {/* Play/Pause toggle */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-[0_0_16px_rgba(244,63,94,0.5)] transition hover:scale-105 active:scale-95"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        {/* Optional quick MP3 selector */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Chọn file nhạc MP3 của bạn"
          aria-label="Chọn file nhạc MP3"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-rose-200/20 bg-white/5 text-rose-200/80 transition hover:bg-white/15 hover:text-white"
        >
          <Upload className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleEffects}
          title={effectsEnabled ? 'Tắt hiệu ứng' : 'Bật hiệu ứng'}
          aria-label={effectsEnabled ? 'Tắt hiệu ứng' : 'Bật hiệu ứng'}
          aria-pressed={effectsEnabled}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-rose-200/20 bg-white/5 transition hover:bg-white/15"
        >
          <Sparkles
            className={`h-3.5 w-3.5 ${
              effectsEnabled ? 'text-amber-100' : 'text-rose-100/45'
            }`}
          />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="audio/mpeg,audio/mp3,audio/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </motion.div>
  );
}
