import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Upload, Loader } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProfileAsync, uploadProfilePictureAsync } from '../app/profileSlice';
import toast from 'react-hot-toast';

export const ProfilePage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { profile, uploading } = useAppSelector((state) => state.profile);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchProfileAsync(user.uid));
    }
  }, [user, dispatch]);

  useEffect(() => {
    workerRef.current = new Worker(
      new URL('../workers/imageCompress.worker.ts', import.meta.url),
      { type: 'module' }
    );

    workerRef.current.onmessage = async (e: MessageEvent) => {
      const { success, blob, error } = e.data;

      if (success) {
        try {
          await dispatch(uploadProfilePictureAsync(blob)).unwrap();
          toast.success(t('profile.uploadSuccess'));
        } catch (err: any) {
          toast.error(err.message || t('profile.uploadError'));
        }
      } else {
        toast.error(error || t('profile.uploadError'));
      }
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, [dispatch, t]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|jpg|png)$/)) {
      toast.error(t('profile.fileTypeError'));
      return;
    }

    if (workerRef.current) {
      workerRef.current.postMessage({ file });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-4xl font-bold mb-8">{t('profile.title')}</h1>

      <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
        <div className="flex flex-col items-center">
          <div className="relative">
            {profile.photoURL ? (
              <img
                src={profile.photoURL}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-300">
                <User className="w-16 h-16 text-gray-400" />
              </div>
            )}
            {uploading && (
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                <Loader className="w-8 h-8 text-white animate-spin" />
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png"
            onChange={handleFileSelect}
            className="hidden"
          />

          <button
            onClick={handleUploadClick}
            disabled={uploading}
            className="mt-4 flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Upload className="w-5 h-5" />
            <span>{uploading ? t('profile.uploading') : t('profile.uploadPicture')}</span>
          </button>
          <p className="mt-2 text-sm text-gray-500">
            JPG, PNG (max 400x400, auto-compressed)
          </p>
        </div>

        <div className="border-t pt-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('profile.email')}
            </label>
            <input
              type="email"
              value={profile.email}
              disabled
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('profile.displayName')}
            </label>
            <input
              type="text"
              value={profile.displayName || ''}
              disabled
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
