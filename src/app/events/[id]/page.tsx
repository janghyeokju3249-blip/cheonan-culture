'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Event } from '@/lib/types';
import { useAuth } from '@/components/AuthProvider';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import {
  Calendar,
  MapPin,
  User,
  ArrowLeft,
  Clock,
  Share2,
  Flag,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { clsx } from 'clsx';

export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;
  const { user, profile } = useAuth();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*, organizer:profiles(id, full_name, email)')
          .eq('id', eventId)
          .single();

        if (error) {
          throw error;
        }

        if (data && data.status === 'approved') {
          setEvent(data);
        } else {
          setError('이 행사를 찾을 수 없습니다.');
        }
      } catch (err) {
        console.error('Event fetch error:', err);
        setError('행사 정보를 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy년 M월 d일 (EEEE)', { locale: ko });
  };

  const formatTime = (dateString: string) => {
    return format(new Date(dateString), 'HH:mm');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>승인됨</span>
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 text-sm font-medium">
            <AlertCircle className="w-4 h-4" />
            <span>대기중</span>
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-sm font-medium">
            <XCircle className="w-4 h-4" />
            <span>거절됨</span>
          </span>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
        <h2 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
          {error || ' 행사를 찾을 수 없습니다'}
        </h2>
        <Link href="/events" className="btn-primary inline-block mt-4">
          행사 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const isOwner = user && (profile?.id === event.organizer_id || profile?.role === 'admin');

  return (
    <div>
      {/* Back Button */}
      <Link
        href="/events"
        className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>목록으로 돌아가기</span>
      </Link>

      {/* Hero Image */}
      <div className="relative h-64 md:h-96 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-xl overflow-hidden mb-6">
        {event.image_url ? (
          <img
            src={event.image_url}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-8xl opacity-50">🎭</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & Category */}
          <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <span className={clsx(
                'px-3 py-1 rounded-full text-sm font-medium',
                event.category === 'festival' && 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
                event.category === 'exhibition' && 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                event.category === 'performance' && 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
                event.category === 'workshop' && 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                event.category === 'sports' && 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
                event.category === 'community' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                event.category === 'other' && 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
              )}>
                {event.category === 'festival' && '축제'}
                {event.category === 'exhibition' && '전시'}
                {event.category === 'performance' && '공연'}
                {event.category === 'workshop' && '워크숍'}
                {event.category === 'sports' && '스포츠'}
                {event.category === 'community' && '교류'}
                {event.category === 'other' && '기타'}
              </span>
              {isOwner && getStatusBadge(event.status)}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {event.title}
            </h1>

            {event.description && (
              <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                {event.description}
              </p>
            )}
          </div>

          {/* Date & Time */}
          <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-primary" />
              <span>일정</span>
            </h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-24 text-sm text-gray-500 dark:text-gray-400">시작</div>
                <div className="text-gray-900 dark:text-white">
                  {formatDate(event.start_date)} {formatTime(event.start_date)}
                </div>
              </div>
              {event.end_date && (
                <div className="flex items-center space-x-3">
                  <div className="w-24 text-sm text-gray-500 dark:text-gray-400">종료</div>
                  <div className="text-gray-900 dark:text-white">
                    {formatDate(event.end_date)} {formatTime(event.end_date)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Location */}
          <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span>장소</span>
            </h2>
            <p className="text-gray-900 dark:text-white font-medium mb-2">{event.location}</p>
            {event.address && (
              <p className="text-gray-600 dark:text-gray-400 text-sm">{event.address}</p>
            )}
            {/* Map Placeholder */}
            <div className="mt-4 h-40 bg-gray-100 dark:bg-dark-card rounded-lg flex items-center justify-center">
              <span className="text-gray-400 text-sm">지도 영역</span>
            </div>
          </div>

          {/* Organizer */}
          {event.organizer && (
            <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <User className="w-5 h-5 text-primary" />
                <span>주최</span>
              </h2>
              <p className="text-gray-900 dark:text-white">
                {event.organizer.full_name || event.organizer.email}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-6">
            <div className="space-y-3">
              <button className="btn-primary w-full flex items-center justify-center space-x-2">
                <Share2 className="w-4 h-4" />
                <span>공유하기</span>
              </button>
              {isOwner && (
                <Link
                  href={`/events/${event.id}/edit`}
                  className="btn-secondary w-full flex items-center justify-center space-x-2"
                >
                  <Flag className="w-4 h-4" />
                  <span>수정하기</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
