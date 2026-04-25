import Link from 'next/link';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Event, CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/types';
import { Calendar, MapPin, User } from 'lucide-react';
import { clsx } from 'clsx';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const startDate = new Date(event.start_date);
  const endDate = event.end_date ? new Date(event.end_date) : null;

  const formatDate = (date: Date) => {
    return format(date, 'MMM d일 (EEE)', { locale: ko });
  };

  const formatDateFull = (date: Date) => {
    return format(date, 'yyyy년 M월 d일', { locale: ko });
  };

  return (
    <Link href={`/events/${event.id}`} className="block">
      <article className="card group cursor-pointer">
        {/* Image */}
        <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 overflow-hidden">
          {event.image_url ? (
            <img
              src={event.image_url}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl opacity-50">🎭</span>
            </div>
          )}

          {/* Category Badge */}
          <span
            className={clsx(
              'absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium',
              CATEGORY_COLORS[event.category]
            )}
          >
            {CATEGORY_LABELS[event.category]}
          </span>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {event.title}
          </h3>

          {event.description && (
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
              {event.description}
            </p>
          )}

          <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            {/* Date */}
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 flex-shrink-0" />
              <span>
                {formatDateFull(startDate)}
                {endDate && startDate.toDateString() !== endDate.toDateString() && (
                  <> ~ {formatDateFull(endDate)}</>
                )}
              </span>
            </div>

            {/* Location */}
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="line-clamp-1">{event.address || event.location}</span>
            </div>

            {/* Organizer */}
            {event.organizer && (
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{event.organizer.full_name || event.organizer.email}</span>
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
