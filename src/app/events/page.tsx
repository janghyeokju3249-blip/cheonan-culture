'use client';

import { useEffect, useState, Suspense } from 'react';
import { supabase } from '@/lib/supabase';
import { Event } from '@/lib/types';
import EventCard from '@/components/EventCard';
import EventFilters from '@/components/EventFilters';
import { useSearchParams } from 'next/navigation';
import { Calendar, RefreshCw } from 'lucide-react';

function EventsContent() {
  const searchParams = useSearchParams();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);

      try {
        let query = supabase
          .from('events')
          .select('*, organizer:profiles(id, full_name, email)')
          .eq('status', 'approved')
          .order('start_date', { ascending: true });

        if (category) {
          query = query.eq('category', category);
        }

        const { data, error } = await query;

        if (error) {
          throw error;
        }

        let filteredEvents = data || [];

        // Client-side keyword filtering
        if (keyword) {
          const lowerKeyword = keyword.toLowerCase();
          filteredEvents = filteredEvents.filter(
            (event) =>
              event.title.toLowerCase().includes(lowerKeyword) ||
              event.description?.toLowerCase().includes(lowerKeyword) ||
              event.location.toLowerCase().includes(lowerKeyword)
          );
        }

        setEvents(filteredEvents);
      } catch (err) {
        console.error('Events fetch error:', err);
        setError('행사 목록을 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [keyword, category]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">천안 문화행사</h1>
        <p className="text-gray-600 dark:text-gray-400">
          천안에서 열리는 다양한 문화행사를 확인하세요
        </p>
      </div>

      <EventFilters />

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <RefreshCw className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : error ? (
        <div className="text-center py-20">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20">
          <Calendar className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h2 className="text-xl font-medium text-gray-600 dark:text-gray-400 mb-2">
            검색된 행사가 없습니다
          </h2>
          <p className="text-gray-500 dark:text-gray-500">
            다른 키워드로 검색하거나 필터를 조정해보세요
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">천안 문화행사</h1>
          <p className="text-gray-600 dark:text-gray-400">
            천안에서 열리는 다양한 문화행사를 확인하세요
          </p>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-4 mb-6 h-14 animate-pulse" />
        <div className="flex items-center justify-center py-20">
          <RefreshCw className="w-8 h-8 text-primary animate-spin" />
        </div>
      </div>
    }>
      <EventsContent />
    </Suspense>
  );
}
