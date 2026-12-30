import { TrendingUp } from 'lucide-react';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const values = [8, 15, 22, 38, 55, 74];
const MAX = 80;
const BAR_W = 32;
const GAP = 14;
const CHART_H = 110;
const TOTAL_W = months.length * (BAR_W + GAP) + GAP;

export default function LeadGrowthChart() {
  return (
    <div className="relative flex-shrink-0">
      {/* Glow */}
      <div className="absolute -inset-6 bg-primary-500/10 rounded-3xl blur-2xl pointer-events-none" />

      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-[340px] shadow-2xl">

        {/* Header row */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1">Lead Reactivation</p>
            <p className="text-4xl font-extrabold text-white leading-none">+247%</p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs text-emerald-400 font-semibold">Growth over 6 months</p>
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-primary-500/15 border border-primary-500/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-primary-400" />
          </div>
        </div>

        {/* Bar chart */}
        <svg width="100%" viewBox={`0 0 ${TOTAL_W} ${CHART_H + 24}`} className="overflow-visible mb-1">
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map(t => (
            <line
              key={t}
              x1={0} y1={CHART_H - t * CHART_H}
              x2={TOTAL_W} y2={CHART_H - t * CHART_H}
              stroke="#27272a" strokeWidth="1"
            />
          ))}

          {/* Area fill under bars — curved path */}
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fddd6c" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#fddd6c" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {values.map((v, i) => {
            const barH = (v / MAX) * CHART_H;
            const x = GAP + i * (BAR_W + GAP);
            const y = CHART_H - barH;
            const isLast = i === values.length - 1;
            return (
              <g key={i}>
                <rect
                  x={x} y={y} width={BAR_W} height={barH} rx={6}
                  fill={isLast ? '#fddd6c' : `rgba(253,221,108,${0.15 + i * 0.1})`}
                />
                {isLast && (
                  <text x={x + BAR_W / 2} y={y - 7} textAnchor="middle" fill="#fddd6c" fontSize="11" fontWeight="800">
                    74
                  </text>
                )}
              </g>
            );
          })}

          {/* Month labels */}
          {months.map((m, i) => {
            const x = GAP + i * (BAR_W + GAP) + BAR_W / 2;
            return (
              <text key={m} x={x} y={CHART_H + 16} textAnchor="middle" fill="#52525b" fontSize="10" fontWeight="600">
                {m}
              </text>
            );
          })}
        </svg>

        {/* Divider */}
        <div className="border-t border-zinc-800 my-4" />

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Cold Leads', value: '847', muted: true },
            { label: 'Reactivated', value: '237', highlight: true },
            { label: 'Booked Jobs', value: '31', muted: true },
          ].map(s => (
            <div key={s.label} className={`rounded-xl p-3 ${s.highlight ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-zinc-800'}`}>
              <p className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${s.highlight ? 'text-primary-400' : 'text-zinc-500'}`}>{s.label}</p>
              <p className={`text-sm font-extrabold ${s.highlight ? 'text-primary-400' : 'text-white'}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Trend line overlay label */}
        <div className="absolute -top-3 -right-3 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
          Strong reactivation rate
        </div>
      </div>
    </div>
  );
}
