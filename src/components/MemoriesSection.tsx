import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Heart, X } from 'lucide-react';
import { giftConfig, type MemoryItem } from '../data/giftConfig';
import { CodeMemoryArt } from './CodeMemoryArt';

export function MemoriesSection() {
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);

  useEffect(() => {
    if (!selectedMemory) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedMemory(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMemory]);

  return (
    <section
      id="memories"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-rose-200/80">
          <Camera className="h-3.5 w-3.5 text-rose-300" />
          <span>Illustrated Memories</span>
        </div>
        <h2 className="font-script text-rose-gold-gradient text-4xl font-bold sm:text-5xl">
          {giftConfig.memories.sectionTitle}
        </h2>
        <p className="mt-3 text-sm text-rose-100/75 sm:text-base">
          {giftConfig.memories.sectionSubtitle}
        </p>
      </motion.div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {giftConfig.memories.items.map((memory, index) => (
          <motion.article
            key={memory.id}
            role="button"
            tabIndex={0}
            aria-label={`Xem kỷ niệm: ${memory.caption}`}
            initial={{ opacity: 0, y: 36, rotate: memory.rotation * 1.4 }}
            whileInView={{ opacity: 1, y: 0, rotate: memory.rotation }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
            transition={{
              duration: 0.55,
              delay: index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={() => setSelectedMemory(memory)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setSelectedMemory(memory);
              }
            }}
            className="group relative cursor-pointer rounded-xl bg-[#fffaf7] p-3.5 pb-6 text-[#3d1722] shadow-[0_22px_50px_rgba(0,0,0,0.48)] ring-1 ring-rose-100/80 transition-shadow hover:shadow-[0_28px_60px_rgba(244,63,94,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-200"
          >
            {/* Washi tape accent */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-sm bg-rose-300/65 backdrop-blur-xs"
            />

            <div className="relative aspect-square overflow-hidden rounded-lg bg-rose-100 transition-transform duration-500 ease-out group-hover:scale-[1.025]">
              <CodeMemoryArt
                scene={memory.scene}
                idPrefix={`card-${memory.id}`}
                caption={memory.caption}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-950/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            {/* Caption & Date */}
            <div className="mt-4 px-1 text-center">
              <p className="font-script text-xl leading-snug font-semibold text-[#5b1d2e]">
                {memory.caption}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-widest text-rose-500/80">
                <Heart className="h-2.5 w-2.5 fill-rose-400 text-rose-400" />
                {memory.date}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Lightbox Modal on Polaroid Click */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Kỷ niệm ${selectedMemory.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-[#fffaf7] p-4 pb-7 text-[#3d1722] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                aria-label="Đóng ảnh kỷ niệm"
                className="absolute -right-3 -top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-rose-600 text-white shadow-lg transition hover:bg-rose-500"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-square overflow-hidden rounded-xl bg-rose-100">
                <CodeMemoryArt
                  scene={selectedMemory.scene}
                  idPrefix={`lightbox-${selectedMemory.id}`}
                  caption={selectedMemory.caption}
                />
              </div>
              <p className="font-script mt-5 text-center text-2xl font-bold text-[#5b1d2e]">
                {selectedMemory.caption}
              </p>
              <p className="mt-1 text-center text-xs uppercase tracking-widest text-rose-500">
                {selectedMemory.date}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
