'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setShowPrompt(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-white dark:bg-dark-surface rounded-xl shadow-lg p-4 z-50 border dark:border-gray-700">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">🎭</span>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
            앱으로 설치하기
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            천안문화행사를 홈 화면에 추가하면 더 빠르게 접근할 수 있습니다.
          </p>
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleDismiss}
              className="px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400"
            >
              나중에
            </button>
            <button
              onClick={handleInstall}
              className="px-3 py-1.5 text-xs bg-primary text-white rounded-lg hover:bg-primary-600 flex items-center space-x-1"
            >
              <Download className="w-3 h-3" />
              <span>설치</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
