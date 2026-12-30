const NAVY_CARD = '#0F1B3D';

export default function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="rounded-[2rem] overflow-hidden border-2 border-white/5" style={{ backgroundColor: NAVY_CARD }}>
      <button
        onClick={onClick} aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-8 sm:px-10 py-6 text-left"
      >
        <span className="text-base sm:text-lg font-black uppercase tracking-wide text-white">{q}</span>
        <span className={`flex-shrink-0 text-3xl font-black text-amber-400 transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
      </button>
      {isOpen && (
        <div className="px-8 sm:px-10 pb-6 text-base text-white/70 leading-relaxed">{a}</div>
      )}
    </div>
  );
}
