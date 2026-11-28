import { useEffect, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { COPY, HERO_ASSETS, Language, PRODUCTS } from '../data/content';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

const CHAPTER_VISUALS = [
  HERO_ASSETS.heritage,
  PRODUCTS[1].image,
  PRODUCTS[3].image,
];

export function StoryModal({ isOpen, onClose, lang }: StoryModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const t = COPY[lang].storyModal;
  const chapters = t.chapters;
  const currentChapter = chapters[chapterIndex];

  useEffect(() => {
    if (!isOpen) {
      setChapterIndex(0);
      setProgress(0);
      setIsPlaying(true);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIndex((idx) => (idx + 1) % chapters.length);
          return 0;
        }
        return prev + 1.25;
      });
    }, 90);

    return () => window.clearInterval(interval);
  }, [isOpen, isPlaying, chapters.length]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#051009]/84 transition-opacity"
      />

      <div className="relative z-10 w-full max-w-[920px] overflow-hidden rounded-2xl border border-[#FAF8F3]/14 bg-[#0B1F12] text-[#FAF8F3] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#FAF8F3]/10 px-6 py-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#F4C453]">
              {t.eyebrow}
            </p>
            <h2 className="font-editorial text-xl font-semibold sm:text-2xl">
              {t.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F3]/18 text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3] hover:text-[#0B1F12] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Editorial Reel Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07150C]">
          {CHAPTER_VISUALS.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={chapters[idx].title}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
                idx === chapterIndex
                  ? 'opacity-100 scale-105'
                  : 'opacity-0 scale-100 pointer-events-none'
              }`}
            />
          ))}

          {/* Measured Legibility Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07150C] via-[#07150C]/45 to-transparent"
          />

          {/* Chapter Overlay Narrative */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <div className="flex items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="font-mono text-xs tracking-widest text-[#F4C453]">
                  {currentChapter.num} / 03 · {currentChapter.duration}
                </p>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold sm:text-3xl">
                  {currentChapter.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF8F3]/82">
                  {currentChapter.text}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause story reel' : 'Play story reel'}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E59A18] text-[#0B1F12] transition-colors hover:bg-[#F5BC3E] cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Chapter Timeline Selectors */}
        <div className="grid grid-cols-3 gap-2 bg-[#07150C] p-4 sm:gap-4 sm:px-6">
          {chapters.map((ch, idx) => {
            const active = idx === chapterIndex;
            const completed = idx < chapterIndex;
            return (
              <button
                key={ch.num}
                type="button"
                onClick={() => {
                  setChapterIndex(idx);
                  setProgress(0);
                }}
                className="group text-left cursor-pointer"
              >
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#FAF8F3]/15">
                  <div
                    className="h-full bg-[#E59A18] transition-all duration-100"
                    style={{
                      width: completed ? '100%' : active ? `${progress}%` : '0%',
                    }}
                  />
                </div>
                <p
                  className={`mt-2 text-xs font-medium transition-colors truncate ${
                    active
                      ? 'text-[#F4C453]'
                      : 'text-[#FAF8F3]/60 group-hover:text-[#FAF8F3]'
                  }`}
                >
                  {ch.num}. {ch.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
