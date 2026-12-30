import { motion } from 'motion/react';

const reviews = [
  {
    name: 'James Holloway',
    initials: 'JH',
    avatarBg: 'linear-gradient(135deg,#bbf7d0,#86efac)',
    text: 'Best roofing company in the area. Called them Monday, job was done by Wednesday.',
    stars: 5,
    time: '2 days ago',
  },
  {
    name: 'Maria Santos',
    initials: 'MS',
    avatarBg: 'linear-gradient(135deg,#a7f3d0,#6ee7b7)',
    text: 'Professional, on time, cleaned everything up. Already recommended to three neighbors.',
    stars: 5,
    time: '1 week ago',
  },
  {
    name: 'Derek Pullman',
    initials: 'DP',
    avatarBg: 'linear-gradient(135deg,#d1fae5,#a7f3d0)',
    text: 'Fixed our HVAC in under an hour. Fair pricing and explained everything clearly.',
    stars: 5,
    time: '3 days ago',
  },
];

function Stars({ count = 5, size = 14 }: { count?: number; size?: number }) {
  return (
    <div className="flex gap-[3px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" width={size} height={size} fill={i < count ? '#16a34a' : 'rgba(255,255,255,0.15)'}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function ReviewsIllustration() {
  return (
    <div className="relative w-[380px] h-[360px] flex-shrink-0 hidden lg:block">
      {/* Soft green ambient */}
      <div className="absolute inset-0 bg-green-500/10 rounded-[2rem] blur-3xl pointer-events-none" />

      {/* Rating summary pill — top right */}
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 right-0 z-30 flex items-center gap-3 rounded-2xl px-4 py-3"
        style={{ background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.15)', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
      >
        <div className="text-center">
          <p className="text-[28px] font-black text-white leading-none">4.9</p>
          <Stars count={5} size={12} />
        </div>
        <div className="w-px h-10 bg-white/10" />
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <GoogleIcon />
            <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Google</span>
          </div>
          <p className="text-sm font-bold text-white">203 reviews</p>
        </div>
      </motion.div>

      {/* Review cards — stacked, offset */}
      {reviews.map((r, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.18 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
          style={{
            top: `${72 + i * 86}px`,
            left: `${i * 10}px`,
            right: `${(reviews.length - 1 - i) * 10}px`,
            zIndex: 10 + i,
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.13)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
          }}
          className="absolute rounded-2xl px-4 py-3.5"
        >
          <div className="flex items-start gap-3">
            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-black text-green-900 flex-shrink-0"
              style={{ background: r.avatarBg }}
            >
              {r.initials}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-white truncate">{r.name}</span>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <GoogleIcon />
                  <span className="text-[9px] text-white/40">{r.time}</span>
                </div>
              </div>
              <Stars count={r.stars} size={13} />
              <p className="text-[10px] text-white/55 leading-relaxed mt-1.5 line-clamp-2">{r.text}</p>
            </div>
          </div>
        </motion.div>
      ))}

      {/* New review pulse badge */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-2 right-0 z-40 flex items-center gap-2 bg-green-500 text-white text-[10px] font-bold px-3.5 py-2 rounded-full"
        style={{ boxShadow: '0 4px 20px rgba(22,163,74,0.45)' }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        New review received
      </motion.div>
    </div>
  );
}
