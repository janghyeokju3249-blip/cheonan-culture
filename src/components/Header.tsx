'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { Calendar, User, LogOut, PlusCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { user, profile, signOut } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const canCreateEvent = profile?.role === 'organizer' || profile?.role === 'admin';

  return (
    <header className="bg-white dark:bg-dark-surface shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🎭</span>
            <span className="font-bold text-xl text-primary">천안문화행사</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/events"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                isActive('/events')
                  ? 'bg-primary-100 text-primary dark:bg-primary-900'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>행사 목록</span>
            </Link>

            {user && canCreateEvent && (
              <Link
                href="/events/new"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/events/new')
                    ? 'bg-primary-100 text-primary dark:bg-primary-900'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card'
                }`}
              >
                <PlusCircle className="w-4 h-4" />
                <span>행사 등록</span>
              </Link>
            )}

            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/my-page"
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>{profile?.full_name || user.email}</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>로그아웃</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/auth/login"
                  className="px-4 py-2 text-primary hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/auth/signup"
                  className="btn-primary"
                >
                  회원가입
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t dark:border-gray-700">
            <div className="flex flex-col space-y-2">
              <Link
                href="/events"
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg ${
                  isActive('/events')
                    ? 'bg-primary-100 text-primary dark:bg-primary-900'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Calendar className="w-5 h-5" />
                <span>행사 목록</span>
              </Link>

              {user && canCreateEvent && (
                <Link
                  href="/events/new"
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg ${
                    isActive('/events/new')
                      ? 'bg-primary-100 text-primary dark:bg-primary-900'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>행사 등록</span>
                </Link>
              )}

              {user ? (
                <>
                  <Link
                    href="/my-page"
                    className="flex items-center space-x-2 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <User className="w-5 h-5" />
                    <span>{profile?.full_name || user.email}</span>
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-300 w-full"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>로그아웃</span>
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-2 pt-2">
                  <Link
                    href="/auth/login"
                    className="px-4 py-3 text-center text-primary bg-primary-50 dark:bg-primary-900 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    로그인
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="px-4 py-3 text-center btn-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    회원가입
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
