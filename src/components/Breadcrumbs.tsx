import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function breadcrumbSchema(items: BreadcrumbItem[], baseUrl = 'https://faaxa.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${baseUrl}${item.href}` } : {}),
    })),
  };
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5" />}
            {isLast || !item.href ? (
              <span className={isLast ? 'text-zinc-400 truncate max-w-[200px] sm:max-w-none' : ''}>{item.label}</span>
            ) : (
              <Link to={item.href} className="hover:text-white transition-colors">{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
