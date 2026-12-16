"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Star, X, Maximize2 } from "lucide-react";

interface VideoReview {
  id: string;
  brand: string;
  designation: string;
  rating: number;
  duration: string;
  poster: string;
  /** Add vertical 9:16 client review video path here, e.g. "/videos/review-bd71-pet-shop.mp4" */
  videoUrl: string;
}

const videoReviews: VideoReview[] = [
  {
    id: "bd71-pet-shop",
    brand: "BD71 Pet Shop",
    designation: "Founder & Owner",
    rating: 5,
    duration: "0:48",
    poster: "/images/portfolio-aurora-1.jpg",
    videoUrl: "",
  },
  {
    id: "bd71shop",
    brand: "BD71Shop",
    designation: "Managing Director",
    rating: 5,
    duration: "1:05",
    poster: "/images/portfolio-agency-1.jpg",
    videoUrl: "",
  },
  {
    id: "zyro-fashion",
    brand: "Zyro Fashion",
    designation: "Brand Founder",
    rating: 5,
    duration: "0:52",
    poster: "/images/portfolio-maison-1.jpg",
    videoUrl: "",
  },
];

function PortraitVideoCard({
  review,
  index,
  isPlaying,
  onTogglePlay,
  onOpenModal,
}: {
  review: VideoReview;
  index: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onOpenModal: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  const handleCardClick = () => {
    if (!review.videoUrl) {
      onOpenModal();
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
    onTogglePlay();
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (vid) {
      vid.muted = !muted;
    }
    setMuted((m) => !m);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick();
        }
      }}
      className="group relative aspect-[9/16] w-[72vw] max-w-[290px] sm:w-[290px] md:w-full md:max-w-[360px] shrink-0 snap-center md:mx-auto rounded-[28px] overflow-hidden violet-glass-card cursor-pointer transition-transform duration-500 md:hover:-translate-y-2 hover:border-[#DB84F9]/75 hover:shadow-[0_0_55px_rgba(168,85,247,0.38)]"
    >
      {/* Top specular highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE3FF]/70 to-transparent z-30" />

      {/* Portrait Video / Poster Background */}
      {review.videoUrl ? (
        <video
          ref={videoRef}
          src={review.videoUrl}
          poster={review.poster}
          playsInline
          loop
          muted={muted}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-[#0A0318]">
          <img
            src={review.poster}
            alt={review.brand}
            loading="lazy"
            className="h-full w-full object-cover opacity-55 transition-all duration-700 group-hover:scale-108 group-hover:opacity-75"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-55"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.45) 0%, rgba(13, 3, 30, 0.72) 55%, rgba(4, 1, 10, 0.92) 100%)",
            }}
          />
        </div>
      )}

      {/* Cinematic bottom vignette for crisp brand + designation legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#04010A] via-[#04010A]/70 to-transparent z-10" />

      {/* Top Row: Duration Pill + Stars / Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider px-3 py-1.5 rounded-full bg-[#06010F]/75 backdrop-blur-md border border-[#CA7AFF]/30 text-[#FFE3FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          {review.duration}
        </span>

        <div className="flex items-center gap-1.5">
          {review.videoUrl && isPlaying && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="h-8 w-8 rounded-full bg-[#06010F]/75 backdrop-blur-md border border-[#CA7AFF]/35 flex items-center justify-center text-white hover:border-[#DB84F9] cursor-pointer"
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          )}
          <div className="flex items-center gap-0.5 bg-[#06010F]/75 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-[#CA7AFF]/30">
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star key={idx} size={11} className="text-[#DB84F9]" fill="currentColor" />
            ))}
          </div>
        </div>
      </div>

      {/* Center Luminous Frosted Glass Play / Pause Button */}
      <div
        className={`absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-300 ${
          isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <div className="relative flex items-center justify-center">
          <span className="pointer-events-none absolute h-24 w-24 rounded-full bg-[#CA7AFF]/25 blur-xl group-hover:scale-125 transition-transform duration-500" />
          <div className="relative h-18 w-18 rounded-full violet-luminous-tile flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            {isPlaying ? (
              <Pause size={24} className="text-[#FFFCFF]" fill="currentColor" />
            ) : (
              <Play
                size={24}
                className="text-[#FFFCFF] ml-1 drop-shadow-[0_0_12px_rgba(255,252,255,0.75)]"
                fill="currentColor"
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Minimal Glass Overlay: ONLY Brand Name + Designation */}
      <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-[#090216]/78 backdrop-blur-xl border border-[#CA7AFF]/28 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display font-bold text-lg sm:text-xl text-[#FFFCFF] truncate leading-tight group-hover:text-[#DB84F9] transition-colors">
            {review.brand}
          </h3>
          <p className="mt-0.5 text-xs font-mono tracking-[0.14em] uppercase text-[#CA7AFF] truncate">
            {review.designation}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal();
          }}
          aria-label={`Expand ${review.brand} video`}
          className="h-9 w-9 rounded-full bg-[#170034]/90 border border-[#CA7AFF]/35 flex items-center justify-center text-[#FFE3FF] hover:bg-[#CA7AFF] hover:text-[#04010A] transition-colors shrink-0 cursor-pointer"
        >
          <Maximize2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [modalReview, setModalReview] = useState<VideoReview | null>(null);

  useEffect(() => {
    if (!modalReview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalReview(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalReview]);

  return (
    <section
      id="testimonials"
      className="relative violet-section-dark py-16 sm:py-20 md:py-28 border-t border-[#CA7AFF]/20"
    >
      {/* Container matched strictly to Hero max-w-[1440px] */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#CA7AFF] block mb-4">
              ( 06 ) — Client Reviews
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold tracking-[-0.03em] leading-[0.96] text-4xl sm:text-5xl md:text-6xl text-[#FFFCFF]"
            >
              What our clients{" "}
              <span className="violet-text-gradient">say about us</span>
            </motion.h2>
          </div>

          <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/50">
            <span className="md:hidden">Swipe &amp; tap any reel to watch</span>
            <span className="hidden md:inline">Tap any reel to watch</span>
          </span>
        </div>

        {/* 3 Portrait 9:16 Interactive Video Cards — side-by-side horizontal scroll on mobile, 3-col grid on desktop */}
        <div
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-9 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 sm:-mx-6 sm:px-6 md:mx-auto md:px-0 md:max-w-[1160px] pb-2 md:pb-0"
          style={{ touchAction: "pan-x pan-y", WebkitOverflowScrolling: "touch" }}
        >
          {videoReviews.map((review, i) => (
            <PortraitVideoCard
              key={review.id}
              review={review}
              index={i}
              isPlaying={playingId === review.id}
              onTogglePlay={() =>
                setPlayingId((curr) => (curr === review.id ? null : review.id))
              }
              onOpenModal={() => setModalReview(review)}
            />
          ))}
        </div>
      </div>

      {/* Interactive Full-Height 9:16 Portrait Video Modal — portaled to document.body above Navbar */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {modalReview && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalReview(null)}
                className="fixed inset-0 z-[220] bg-[#04010A]/92 backdrop-blur-2xl flex items-center justify-center p-5 sm:p-8"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative aspect-[9/16] h-[86vh] max-h-[820px] max-w-full rounded-[30px] overflow-hidden violet-glass-card shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_60px_rgba(168,85,247,0.3)]"
                >
                  <button
                    type="button"
                    onClick={() => setModalReview(null)}
                    aria-label="Close video modal"
                    className="absolute top-4 right-4 z-30 h-10 w-10 rounded-full bg-[#04010A]/85 border border-[#CA7AFF]/45 text-white hover:bg-[#CA7AFF] hover:text-[#04010A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>

                  {modalReview.videoUrl ? (
                    <video
                      src={modalReview.videoUrl}
                      poster={modalReview.poster}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full object-cover bg-[#04010A]"
                    />
                  ) : (
                    <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#170034] to-[#04010A]">
                      <img
                        src={modalReview.poster}
                        alt={modalReview.brand}
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                      />
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="h-20 w-20 rounded-full violet-luminous-tile flex items-center justify-center mb-5">
                          <Play size={28} className="text-[#FFFCFF] ml-1" fill="currentColor" />
                        </div>
                        <h3 className="font-display font-bold text-2xl text-[#FFFCFF]">
                          {modalReview.brand}
                        </h3>
                        <p className="mt-1 font-mono text-xs tracking-[0.18em] uppercase text-[#CA7AFF]">
                          {modalReview.designation}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Bottom Brand & Designation Bar */}
                  {modalReview.videoUrl && (
                    <div className="pointer-events-none absolute bottom-14 left-4 right-4 z-20 p-3.5 rounded-2xl bg-[#090216]/75 backdrop-blur-md border border-[#CA7AFF]/25">
                      <p className="font-display font-bold text-base text-white">
                        {modalReview.brand}
                      </p>
                      <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#CA7AFF]">
                        {modalReview.designation}
                      </p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
