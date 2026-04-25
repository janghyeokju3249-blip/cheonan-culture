'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { EventCategory, EventFilters as FilterType, CATEGORY_LABELS } from '@/lib/types';
import { Search, Filter, X } from 'lucide-react';
import { clsx } from 'clsx';

const categories: EventCategory[] = ['festival', 'exhibition', 'performance', 'workshop', 'sports', 'community', 'other'];

function EventFiltersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [category, setCategory] = useState<EventCategory | ''>(
    (searchParams.get('category') as EventCategory) || ''
  );
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (category) params.set('category', category);

    const query = params.toString();
    router.push(`/events${query ? `?${query}` : ''}`, { scroll: false });
  }, [keyword, category, router]);

  const clearFilters = () => {
    setKeyword('');
    setCategory('');
  };

  const hasActiveFilters = keyword || category;

  return (
    <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-4 mb-6">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="행사를 검색해보세요..."
            className="input-field pl-10"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={clsx(
            'px-4 py-2 rounded-lg border transition-colors',
            showFilters
              ? 'bg-primary text-white border-primary'
              : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-primary'
          )}
        >
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">카테고리</span>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-primary hover:underline flex items-center space-x-1"
              >
                <X className="w-4 h-4" />
                <span>필터 초기화</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCategory('')}
              className={clsx(
                'px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
                category === ''
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              )}
            >
              전체
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={clsx(
                  'px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
                  category === cat
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                )}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function EventFilters() {
  return (
    <Suspense fallback={<div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-4 mb-6 h-14" />}>
      <EventFiltersContent />
    </Suspense>
  );
}
