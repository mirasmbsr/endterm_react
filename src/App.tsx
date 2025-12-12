import { isFirebaseConfigured, isOmdbConfigured } from './services/firebase.config';
import { Providers } from './app/providers';
import { AlertCircle, ExternalLink } from 'lucide-react';

function App() {
  const firebaseConfigured = isFirebaseConfigured();
  const omdbConfigured = isOmdbConfigured();

  if (!firebaseConfigured || !omdbConfigured) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-8 h-8 text-yellow-600 flex-shrink-0" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Configuration Required</h1>
              <p className="text-gray-600 mb-4">
                MovieVault requires API credentials to function. Please follow the setup instructions below.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {!omdbConfigured && (
              <div className="border-l-4 border-blue-500 pl-4">
                <h2 className="font-bold text-lg mb-2">1. OMDb API Key</h2>
                <p className="text-gray-600 mb-2">
                  Get a free API key from OMDb API to search for movies.
                </p>
                <a
                  href="https://www.omdbapi.com/apikey.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Get OMDb API Key
                  <ExternalLink className="w-4 h-4" />
                </a>
                <p className="text-sm text-gray-500 mt-2">
                  Add to .env: <code className="bg-gray-100 px-2 py-1 rounded">VITE_OMDB_API_KEY=your_key</code>
                </p>
              </div>
            )}

            {!firebaseConfigured && (
              <div className="border-l-4 border-orange-500 pl-4">
                <h2 className="font-bold text-lg mb-2">2. Firebase Configuration</h2>
                <p className="text-gray-600 mb-2">
                  Create a Firebase project for authentication and database.
                </p>
                <a
                  href="https://console.firebase.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Go to Firebase Console
                  <ExternalLink className="w-4 h-4" />
                </a>
                <div className="text-sm text-gray-500 mt-2 space-y-1">
                  <p>Add these to your .env file:</p>
                  <code className="block bg-gray-100 px-2 py-1 rounded text-xs">
                    VITE_FIREBASE_API_KEY=your_api_key<br />
                    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com<br />
                    VITE_FIREBASE_PROJECT_ID=your_project_id<br />
                    VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com<br />
                    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id<br />
                    VITE_FIREBASE_APP_ID=your_app_id
                  </code>
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                After adding the credentials to your .env file, restart the development server for changes to take effect.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <Providers />;
}

export default App;
