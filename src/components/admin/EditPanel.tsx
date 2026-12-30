import { useState, useRef } from 'react';
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { X, RotateCcw, Pencil, ChevronDown, ChevronUp, ImageIcon } from 'lucide-react';
import { useEdit } from '../../context/EditContext';
import { SortableItem } from './SortableItem';

function ImageDropZone({ current, onChange }: { current?: string; onChange: (url: string) => void }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    onChange(url);
  };

  return (
    <div className="mb-3">
      <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1.5">Hero Background Image</label>
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files[0];
          if (file && file.type.startsWith('image/')) handleFile(file);
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative rounded-xl border-2 border-dashed cursor-pointer transition-all overflow-hidden ${dragging ? 'border-blue-400 bg-blue-50' : 'border-zinc-200 hover:border-zinc-400 bg-zinc-50'}`}
        style={{ height: 100 }}
      >
        {current ? (
          <>
            <img src={current} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-semibold text-zinc-700 bg-white/80 px-3 py-1 rounded-full">Drop new image to replace</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-2">
            <ImageIcon className="w-6 h-6 text-zinc-300" />
            <span className="text-xs text-zinc-400">Drop image here or click to browse</span>
          </div>
        )}
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
      </div>
    </div>
  );
}

function Field({ label, value, onChange, multiline }: { label: string; value: string; onChange: (v: string) => void; multiline?: boolean }) {
  return (
    <div className="mb-2">
      <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{label}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} className="w-full text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
        : <input value={value} onChange={e => onChange(e.target.value)} className="w-full text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
      }
    </div>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{label}</label>
      <div className="flex items-center gap-2 flex-1">
        <input type="color" value={value || '#e3e0e8'} onChange={e => onChange(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-zinc-200" />
        <input value={value || ''} onChange={e => onChange(e.target.value)} placeholder="#e3e0e8" className="flex-1 text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-400" />
      </div>
    </div>
  );
}

function Section({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="mb-3 border border-zinc-100 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between px-4 py-3 bg-zinc-50 hover:bg-zinc-100 transition-colors text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
      </button>
      {open && <div className="p-3">{children}</div>}
    </div>
  );
}

export function EditPanel() {
  const { panelOpen, setPanelOpen, currentData, overrides, setPageOverride, resetPage } = useEdit();

  if (!currentData) return (
    <button
      onClick={() => setPanelOpen(true)}
      className="fixed bottom-6 right-6 z-[9999] w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-xl flex items-center justify-center transition-all"
    >
      <Pencil className="w-5 h-5" />
    </button>
  );

  const slug = currentData.slug;
  const o = overrides[slug] ?? {};

  const hero = {
    heroHeadline: o.heroHeadline ?? currentData.heroHeadline,
    heroSub: o.heroSub ?? currentData.heroSub,
    heroEyebrow: o.heroEyebrow ?? currentData.heroEyebrow,
    heroCtaText: o.heroCtaText ?? currentData.heroCtaText,
    heroBgColor: o.heroBgColor ?? currentData.heroBgColor ?? '',
  };

  const stats = o.stats ?? currentData.stats;
  const benefits = o.benefits ?? currentData.benefits;
  const faqs = o.faqs ?? currentData.faqs;
  const components = o.components ?? currentData.components;

  const handleStatsDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = stats.findIndex((_, i) => String(i) === active.id);
    const newIndex = stats.findIndex((_, i) => String(i) === over.id);
    setPageOverride(slug, 'stats', arrayMove(stats, oldIndex, newIndex));
  };

  const handleBenefitsDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = benefits.findIndex((_, i) => String(i) === active.id);
    const newIndex = benefits.findIndex((_, i) => String(i) === over.id);
    setPageOverride(slug, 'benefits', arrayMove(benefits, oldIndex, newIndex));
  };

  const handleFaqsDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = faqs.findIndex((_, i) => String(i) === active.id);
    const newIndex = faqs.findIndex((_, i) => String(i) === over.id);
    setPageOverride(slug, 'faqs', arrayMove(faqs, oldIndex, newIndex));
  };

  const handleComponentsDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = components.findIndex((_, i) => String(i) === active.id);
    const newIndex = components.findIndex((_, i) => String(i) === over.id);
    setPageOverride(slug, 'components', arrayMove(components, oldIndex, newIndex));
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setPanelOpen(!panelOpen)}
        className={`fixed bottom-6 right-6 z-[9999] w-12 h-12 rounded-full shadow-xl flex items-center justify-center transition-all ${panelOpen ? 'bg-zinc-800 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
      >
        {panelOpen ? <X className="w-5 h-5" /> : <Pencil className="w-5 h-5" />}
      </button>

      {/* Panel */}
      <div className={`fixed top-0 right-0 h-full w-[380px] bg-white shadow-2xl z-[9998] flex flex-col transition-transform duration-300 ${panelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 flex-shrink-0">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Live Editor</p>
            <p className="text-sm font-semibold text-zinc-900 mt-0.5 capitalize">{slug.replace(/-/g, ' ')}</p>
          </div>
          <button onClick={() => { if (confirm('Reset all changes on this page?')) resetPage(slug); }} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-red-500 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-4 py-4">

          {/* Hero */}
          <Section title="Hero" defaultOpen>
            <ImageDropZone
              current={o.heroBgImage ?? currentData.heroBgImage}
              onChange={url => setPageOverride(slug, 'heroBgImage', url)}
            />
            <Field label="Eyebrow tag" value={hero.heroEyebrow} onChange={v => setPageOverride(slug, 'heroEyebrow', v)} />
            <Field label="Headline" value={hero.heroHeadline} onChange={v => setPageOverride(slug, 'heroHeadline', v)} multiline />
            <Field label="Subtitle" value={hero.heroSub} onChange={v => setPageOverride(slug, 'heroSub', v)} multiline />
            <Field label="CTA button text" value={hero.heroCtaText} onChange={v => setPageOverride(slug, 'heroCtaText', v)} />
            <ColorField label="Background" value={hero.heroBgColor} onChange={v => setPageOverride(slug, 'heroBgColor', v)} />
          </Section>

          {/* Stats */}
          <Section title="Stats (drag to reorder)">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleStatsDragEnd}>
              <SortableContext items={stats.map((_, i) => String(i))} strategy={verticalListSortingStrategy}>
                {stats.map((s, i) => (
                  <SortableItem key={i} id={String(i)}>
                    <Field label="Value" value={s.value} onChange={v => { const next = stats.map((x, j) => j === i ? { ...x, value: v } : x); setPageOverride(slug, 'stats', next); }} />
                    <Field label="Label" value={s.label} onChange={v => { const next = stats.map((x, j) => j === i ? { ...x, label: v } : x); setPageOverride(slug, 'stats', next); }} />
                    <Field label="Sub" value={s.sub} onChange={v => { const next = stats.map((x, j) => j === i ? { ...x, sub: v } : x); setPageOverride(slug, 'stats', next); }} />
                  </SortableItem>
                ))}
              </SortableContext>
            </DndContext>
          </Section>

          {/* Benefits */}
          <Section title="Benefits (drag to reorder)">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleBenefitsDragEnd}>
              <SortableContext items={benefits.map((_, i) => String(i))} strategy={verticalListSortingStrategy}>
                {benefits.map((b, i) => (
                  <SortableItem key={i} id={String(i)}>
                    <Field label="Title" value={b.title} onChange={v => { const next = benefits.map((x, j) => j === i ? { ...x, title: v } : x); setPageOverride(slug, 'benefits', next); }} />
                    <Field label="Description" value={b.desc} onChange={v => { const next = benefits.map((x, j) => j === i ? { ...x, desc: v } : x); setPageOverride(slug, 'benefits', next); }} multiline />
                  </SortableItem>
                ))}
              </SortableContext>
            </DndContext>
          </Section>

          {/* Service Components */}
          <Section title="How We Do It (drag to reorder)">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleComponentsDragEnd}>
              <SortableContext items={components.map((_, i) => String(i))} strategy={verticalListSortingStrategy}>
                {components.map((c, i) => (
                  <SortableItem key={i} id={String(i)}>
                    <Field label="Title" value={c.title} onChange={v => { const next = components.map((x, j) => j === i ? { ...x, title: v } : x); setPageOverride(slug, 'components', next); }} />
                    <Field label="Description" value={c.desc} onChange={v => { const next = components.map((x, j) => j === i ? { ...x, desc: v } : x); setPageOverride(slug, 'components', next); }} multiline />
                  </SortableItem>
                ))}
              </SortableContext>
            </DndContext>
          </Section>

          {/* FAQs */}
          <Section title="FAQs (drag to reorder)">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleFaqsDragEnd}>
              <SortableContext items={faqs.map((_, i) => String(i))} strategy={verticalListSortingStrategy}>
                {faqs.map((f, i) => (
                  <SortableItem key={i} id={String(i)}>
                    <Field label="Question" value={f.q} onChange={v => { const next = faqs.map((x, j) => j === i ? { ...x, q: v } : x); setPageOverride(slug, 'faqs', next); }} multiline />
                    <Field label="Answer" value={f.a} onChange={v => { const next = faqs.map((x, j) => j === i ? { ...x, a: v } : x); setPageOverride(slug, 'faqs', next); }} multiline />
                  </SortableItem>
                ))}
              </SortableContext>
            </DndContext>
          </Section>

        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-zinc-100 flex-shrink-0">
          <p className="text-[10px] text-zinc-400 text-center">Changes save instantly. Persisted across reloads.</p>
        </div>
      </div>

      {/* Backdrop on mobile */}
      {panelOpen && <div className="fixed inset-0 z-[9997] bg-black/20 lg:hidden" onClick={() => setPanelOpen(false)} />}
    </>
  );
}
