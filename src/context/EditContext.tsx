import { createContext, useContext, useState, useRef, type ReactNode } from 'react';
import type { ServiceData } from '../pages/services/ServiceTemplate';

type PageOverrides = Partial<Pick<ServiceData,
  'heroHeadline' | 'heroSub' | 'heroEyebrow' | 'heroCtaText' | 'heroBgColor' |
  'heroBgImage' | 'stats' | 'benefits' | 'components' | 'faqs'
>>;

type SiteOverrides = Record<string, PageOverrides>;

interface EditContextValue {
  overrides: SiteOverrides;
  setPageOverride: (slug: string, key: keyof PageOverrides, value: unknown) => void;
  resetPage: (slug: string) => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  currentData: ServiceData | null;
  registerPageData: (data: ServiceData) => void;
}

const EditContext = createContext<EditContextValue | null>(null);
const STORAGE_KEY = 'faaxa_edit_overrides';

function load(): SiteOverrides {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'); } catch { return {}; }
}

export function EditProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<SiteOverrides>(load);
  const [panelOpen, setPanelOpen] = useState(false);
  const [currentData, setCurrentData] = useState<ServiceData | null>(null);

  const setPageOverride = (slug: string, key: keyof PageOverrides, value: unknown) => {
    setOverrides(prev => {
      const next = { ...prev, [slug]: { ...prev[slug], [key]: value } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const resetPage = (slug: string) => {
    setOverrides(prev => {
      const next = { ...prev };
      delete next[slug];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const registerPageData = (data: ServiceData) => setCurrentData(data);

  return (
    <EditContext.Provider value={{ overrides, setPageOverride, resetPage, panelOpen, setPanelOpen, currentData, registerPageData }}>
      {children}
    </EditContext.Provider>
  );
}

export function useEdit() {
  const ctx = useContext(EditContext);
  if (!ctx) throw new Error('useEdit must be inside EditProvider');
  return ctx;
}
