import { motion } from 'motion/react';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function MetaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
      <path d="M2.5 12c0-2.4.6-4.3 1.5-5.5C5 5.1 6.3 4.5 7.5 4.5c1 0 1.9.4 2.8 1.3.6.6 1.3 1.6 2 3 .5-.9 1-1.6 1.4-2.1.9-1 1.9-2.2 3.8-2.2 1.3 0 2.5.6 3.4 1.8.9 1.2 1.6 3 1.6 5.2 0 1.4-.3 2.7-.8 3.7-.6 1.1-1.4 1.8-2.4 1.8-.6 0-1.2-.2-1.8-.7-.5-.4-1.1-1-1.7-1.9l-1.3-1.9c-.3-.4-.5-.7-.7-.9-.2.3-.4.6-.7 1l-1.2 1.8c-.7 1-1.3 1.7-1.8 2.1-.6.5-1.2.7-1.9.7-1 0-1.8-.7-2.4-1.8C2.8 14.7 2.5 13.4 2.5 12z" fill="#0081FB"/>
    </svg>
  );
}

function RedditIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <circle cx="12" cy="12" r="12" fill="#FF4500"/>
      <path d="M20 12a1.7 1.7 0 0 0-1.7-1.7c-.45 0-.86.17-1.17.45a8.4 8.4 0 0 0-4.37-1.38l.74-3.48 2.4.51a1.2 1.2 0 1 0 .13-.58l-2.68-.57a.3.3 0 0 0-.35.22l-.83 3.88a8.44 8.44 0 0 0-4.4 1.38 1.7 1.7 0 1 0-1.87 2.74c-.04.2-.06.4-.06.6 0 3.06 3.57 5.54 7.96 5.54s7.96-2.48 7.96-5.54c0-.2-.02-.4-.06-.59A1.7 1.7 0 0 0 20 12zm-10 1.2a1.1 1.1 0 1 1 2.2 0 1.1 1.1 0 0 1-2.2 0zm6.14 2.84a4 4 0 0 1-4.14.4 4 4 0 0 1-4.14-.4.22.22 0 0 1 .3-.32 3.56 3.56 0 0 0 3.84.36 3.56 3.56 0 0 0 3.84-.36.22.22 0 0 1 .3.32zm-.24-1.74a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" fill="white"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <rect width="24" height="24" rx="4" fill="#0A66C2"/>
      <path d="M7.5 9.5h-2v7h2v-7zm-1-3.2a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zm9.5 3c-1.1 0-1.9.5-2.3 1.1V9.5h-2v7h2v-3.5c0-1 .5-1.6 1.4-1.6.85 0 1.4.6 1.4 1.6v3.5h2v-3.8c0-2.1-1.2-3.2-2.5-3.2z" fill="white"/>
    </svg>
  );
}

const platforms = [
  { icon: <GoogleIcon />, name: 'Google Ads', spend: '$2,800', roas: '11.2×', leads: 94, color: '#4285F4', bar: 82 },
  { icon: <MetaIcon />,   name: 'Meta Ads',  spend: '$1,100', roas: '7.8×',  leads: 41, color: '#0081FB', bar: 55 },
  { icon: <RedditIcon />, name: 'Reddit Ads', spend: '$420',  roas: '5.1×',  leads: 18, color: '#FF4500', bar: 30 },
  { icon: <LinkedInIcon />, name: 'LinkedIn', spend: '$680',  roas: '6.3×',  leads: 24, color: '#0A66C2', bar: 38 },
];

export default function AdsIllustration() {
  return (
    <div className="relative w-[400px] flex-shrink-0 select-none">
      {/* subtle glow */}
      <div className="absolute -inset-4 bg-blue-500/8 rounded-3xl blur-2xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.11)',
          boxShadow: '0 12px 48px rgba(0,0,0,0.35)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/8">
          <span className="text-[11px] font-semibold text-white/60 tracking-wide">Campaign Overview</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400 font-medium">Live</span>
          </div>
        </div>

        {/* Summary row */}
        <div className="grid grid-cols-3 gap-px mx-5 mt-4 mb-4 rounded-xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.06)' }}>
          {[
            { label: 'Total Spend', value: '$5,000' },
            { label: 'Total Leads', value: '177' },
            { label: 'Avg ROAS', value: '9.4×' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="px-3 py-2.5"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <p className="text-[8px] text-white/35 uppercase tracking-wider mb-0.5">{s.label}</p>
              <p className="text-sm font-bold text-white">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Platform rows */}
        <div className="px-5 pb-5 space-y-2">
          {platforms.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl px-3.5 py-3"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {p.icon}
                  <span className="text-[11px] font-semibold text-white/80">{p.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/35">{p.spend}</span>
                  <span className="text-[10px] font-bold" style={{ color: p.color }}>{p.roas} ROAS</span>
                  <span className="text-[10px] text-white/50">{p.leads} leads</span>
                </div>
              </div>
              {/* bar */}
              <div className="h-1 rounded-full bg-white/8 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: p.color, opacity: 0.7 }}
                  initial={{ width: 0 }}
                  animate={{ width: `${p.bar}%` }}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
