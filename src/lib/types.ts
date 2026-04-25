export type UserRole = 'user' | 'organizer' | 'admin';

export type EventCategory =
  | 'festival'
  | 'exhibition'
  | 'performance'
  | 'workshop'
  | 'sports'
  | 'community'
  | 'other';

export type EventStatus = 'pending' | 'approved' | 'rejected';

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  role: UserRole;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  category: EventCategory;
  start_date: string;
  end_date?: string;
  location: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  image_url?: string;
  organizer_id?: string;
  status: EventStatus;
  created_at: string;
  updated_at: string;
  organizer?: Profile;
}

export interface EventFormData {
  title: string;
  description?: string;
  category: EventCategory;
  start_date: string;
  end_date?: string;
  location: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  image_url?: string;
}

export interface EventFilters {
  category?: EventCategory;
  keyword?: string;
  startDate?: string;
  endDate?: string;
}

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  festival: '축제',
  exhibition: '전시',
  performance: '공연',
  workshop: '워크숍',
  sports: '스포츠',
  community: '교류',
  other: '기타',
};

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  festival: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  exhibition: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  performance: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  workshop: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  sports: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  community: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  other: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
};
