'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/lib/supabase';
import { EventCategory, EventFormData } from '@/lib/types';
import { ArrowLeft, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

const categories: { value: EventCategory; label: string }[] = [
  { value: 'festival', label: '축제' },
  { value: 'exhibition', label: '전시' },
  { value: 'performance', label: '공연' },
  { value: 'workshop', label: '워크숍' },
  { value: 'sports', label: '스포츠' },
  { value: 'community', label: '교류' },
  { value: 'other', label: '기타' },
];

export default function NewEventPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<EventFormData>({
    title: '',
    description: '',
    category: 'festival',
    start_date: '',
    end_date: '',
    location: '',
    address: '',
    image_url: '',
  });

  useEffect(() => {
    if (!authLoading && (!user || (profile?.role !== 'organizer' && profile?.role !== 'admin'))) {
      router.push('/auth/login');
    }
  }, [user, profile, authLoading, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.title || !formData.start_date || !formData.location) {
      setError('제목, 시작일, 장소를 입력해주세요.');
      setLoading(false);
      return;
    }

    try {
      const { data, error: insertError } = await supabase
        .from('events')
        .insert({
          ...formData,
          organizer_id: user?.id,
          status: 'pending',
        })
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      setSuccess(true);
    } catch (err) {
      console.error('Event creation error:', err);
      setError('행사 등록에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">행사가 등록되었습니다!</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          등록하신 행사는 관리자 검토 후 승인됩니다.<br />
          승인되면 행사 목록에 표시됩니다.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/events" className="btn-primary">
            행사 목록 보기
          </Link>
          <button
            onClick={() => {
              setSuccess(false);
              setFormData({
                title: '',
                description: '',
                category: 'festival',
                start_date: '',
                end_date: '',
                location: '',
                address: '',
                image_url: '',
              });
            }}
            className="btn-secondary"
          >
            다른 행사 등록
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        href="/events"
        className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>목록으로 돌아가기</span>
      </Link>

      <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm p-6 md:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">새 행사 등록</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            천안에서 열리는 행사를 등록해주세요
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center space-x-2 text-red-700 dark:text-red-400">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              행사 제목 <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="행사 이름을 입력하세요"
              className="input-field"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              카테고리 <span className="text-red-500">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
              required
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              행사 설명
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="행사에 대해详细介绍해주세요"
              rows={4}
              className="input-field resize-none"
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="start_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                시작 일시 <span className="text-red-500">*</span>
              </label>
              <input
                id="start_date"
                name="start_date"
                type="datetime-local"
                value={formData.start_date}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label htmlFor="end_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                종료 일시
              </label>
              <input
                id="end_date"
                name="end_date"
                type="datetime-local"
                value={formData.end_date}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              장소명 <span className="text-red-500">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="장소명을 입력하세요 (예: 천안시 중앙공원)"
              className="input-field"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              상세 주소
            </label>
            <input
              id="address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleChange}
              placeholder="도로명 주소를 입력하세요"
              className="input-field"
            />
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              이미지 URL
            </label>
            <input
              id="image_url"
              name="image_url"
              type="url"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="input-field"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              행사 포스터나 이미지 URL을 입력하세요
            </p>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <Link href="/events" className="btn-secondary flex-1 text-center">
              취소
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>등록 중...</span>
                </>
              ) : (
                <span>행사 등록</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
