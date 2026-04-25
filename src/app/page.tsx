'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Event } from '@/lib/types';
import EventCard from '@/components/EventCard';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Calendar, MapPin, Sparkles, ArrowRight, RefreshCw } from 'lucide-react';

export default function HomePage() {
  const [featuredEvents, setFeaturedEvents] = useState<Event[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const today = new Date().toISOString();

        // Fetch featured (upcoming) events
        const { data: featured } = await supabase
          .from('events')
          .select('*, organizer:profiles(id, full_name, email)')
          .eq('status', 'approved')
          .gte('start_date', today)
          .order('start_date', { ascending: true })
          .limit(6);

        setFeaturedEvents(featured || []);

        // Fetch all approved events for the "all events" section
        const { data: upcoming } = await supabase
          .from('events')
          .select('*, organizer:profiles(id, full_name, email)')
          .eq('status', 'approved')
          .order('start_date', { ascending: true })
          .limit(3);

        setUpcomingEvents(upcoming || []);
      } catch (err) {
        console.error('Home fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 dark:from-primary-700 dark:via-primary-800 dark:to-primary-900 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
        <div className="relative px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center space-x-2 px-4 py-2 bg-white/20 backdrop-blur rounded-full text-white text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>천안의 문화행사를 한눈에</span>
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎭 천안문화행사
            </h1>
            <p className="text-xl text-white/90 mb-8">
              천안에서 열리는 축제, 공연, 전시, 워크숍까지<br />
              다양한 문화행사를 지금 확인해보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/events"
                className="inline-flex items-center justify-center space-x-2 bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
              >
                <Calendar className="w-5 h-5" />
                <span>행사 찾기</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/events/new"
                className="inline-flex items-center justify-center space-x-2 bg-white/20 backdrop-blur text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors"
              >
                <span>행사 등록하기</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">다가오는 행사</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">새로운 문화행사를 만나보세요</p>
          </div>
          <Link
            href="/events"
            className="flex items-center space-x-1 text-primary hover:underline font-medium"
          >
            <span>전체 보기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : featuredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-dark-surface rounded-xl">
            <Calendar className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
            <p className="text-gray-500 dark:text-gray-400">아직 등록된 행사가 없습니다</p>
            <Link href="/events/new" className="text-primary hover:underline mt-2 inline-block">
              첫 번째 행사를 등록해보세요
            </Link>
          </div>
        )}
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">카테고리</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { slug: 'festival', emoji: '🎉', label: '축제' },
            { slug: 'exhibition', emoji: '🖼️', label: '전시' },
            { slug: 'performance', emoji: '🎭', label: '공연' },
            { slug: 'workshop', emoji: '🎨', label: '워크숍' },
            { slug: 'sports', emoji: '⚽', label: '스포츠' },
            { slug: 'community', emoji: '👥', label: '교류' },
          ].map((cat) => (
            <Link
              key={cat.slug}
              href={`/events?category=${cat.slug}`}
              className="bg-white dark:bg-dark-surface rounded-xl p-4 text-center hover:shadow-lg transition-shadow group"
            >
              <span className="text-4xl mb-2 block group-hover:scale-110 transition-transform">
                {cat.emoji}
              </span>
              <span className="text-gray-900 dark:text-white font-medium">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-secondary dark:bg-dark-card rounded-2xl p-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            천안문화행사에 대하여
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            천안문화행사는 천안시에서 열리는 다양한 문화행사를 한눈에 확인할 수 있는 플랫폼입니다.
            축제, 공연, 전시, 워크숍 등 다양한 문화행사를 찾아보고,
            직접 행사를 등록하여 더 많은 사람들과 공유해보세요.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>천안全域</span>
            </span>
            <span className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>全年无休</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
