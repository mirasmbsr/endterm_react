import { useTranslation } from 'react-i18next';
import { WifiOff } from 'lucide-react';
import { useOfflineStatus } from '../../hooks/useOfflineStatus';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export const OfflineBanner = () => {
  const { t } = useTranslation();
  const isOnline = useOfflineStatus();
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setWasOffline(true);
    } else if (wasOffline) {
      toast.success(t('offline.backOnline'));
      setWasOffline(false);
    }
  }, [isOnline, wasOffline, t]);

  if (isOnline) return null;

  return (
    <div className="bg-yellow-600 text-white py-3 px-4 flex items-center justify-center gap-2 shadow-lg">
      <WifiOff className="w-5 h-5" />
      <span className="font-medium">{t('offline.banner')}</span>
    </div>
  );
};
