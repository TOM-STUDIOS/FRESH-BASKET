import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-gray-500 px-4 py-2 bg-gray-50 border-b border-gray-100">
      <button
        onClick={() => window.location.href = '#/'}
        className="flex items-center gap-1 hover:text-green-600 transition-colors"
        aria-label="Home"
      >
        <Home className="w-3 h-3" />
        <span>Home</span>
      </button>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3 h-3 text-gray-300 flex-shrink-0" />
          {item.href && idx < items.length - 1 ? (
            <button
              onClick={() => window.location.href = item.href!}
              className="hover:text-green-600 transition-colors"
            >
              {item.label}
            </button>
          ) : (
            <span className="text-gray-900 font-medium" aria-current="page">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
