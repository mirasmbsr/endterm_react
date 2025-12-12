# MovieVault

**Your Personal Movie Collection**

A production-quality Progressive Web App (PWA) for discovering, exploring, and managing your favorite movies. Built with React 18, TypeScript, Redux Toolkit, Firebase, and the OMDb API.

![MovieVault](https://via.placeholder.com/800x400?text=MovieVault+-+Movie+Discovery+App)

## Features

### Core Functionality
- **Movie Search & Discovery**: Search thousands of movies using the OMDb API with advanced filtering options
- **Detailed Movie Information**: View comprehensive movie details including plot, cast, ratings, and more (10+ fields)
- **Favorites Management**: Save favorite movies with seamless guest and authenticated user experience
- **User Authentication**: Secure email/password authentication powered by Firebase
- **Profile Management**: Upload and manage profile pictures with automatic image compression
- **Offline Support**: Full PWA capabilities with service worker caching

### Advanced Features
- **Smart Favorites Sync**: Automatically merges guest favorites with authenticated account on login
- **Internationalization**: Full support for English, Russian, and Kazakh languages
- **Search Debouncing**: Optimized search with debouncing and request cancellation
- **URL State Management**: Search filters and pagination preserved in URL query parameters
- **Recently Viewed**: Track and display recently viewed movies
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Image Compression**: Profile pictures compressed using Web Workers for optimal performance

### Technical Highlights
- **TypeScript**: Full type safety throughout the application
- **Redux Toolkit**: Centralized state management for auth, favorites, movies, and profile
- **Service Layer Architecture**: Clean separation between UI and data logic
- **Custom Hooks**: Reusable business logic hooks for common operations
- **Lazy Loading**: Code-split routes for optimal bundle size
- **Testing**: Unit and component tests using Vitest and React Testing Library
- **PWA**: Installable app with offline caching strategies

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: Redux Toolkit
- **Backend**: Firebase (Auth, Firestore, Storage)
- **API**: OMDb API
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Internationalization**: react-i18next
- **PWA**: vite-plugin-pwa (Workbox)
- **Testing**: Vitest, React Testing Library

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- A Firebase account
- An OMDb API key

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd movievault
npm install
```

### 2. Get OMDb API Key

1. Visit [OMDb API](https://www.omdbapi.com/apikey.aspx)
2. Select the FREE plan and enter your email
3. Check your email for the API key activation link
4. Click the link to activate your key
5. Save the API key for the next step

### 3. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Once created, click the web icon (</>) to add a web app
4. Register your app with a nickname (e.g., "MovieVault")
5. Copy the Firebase configuration object
6. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" provider
7. Create Firestore Database:
   - Go to Firestore Database
   - Click "Create database"
   - Start in **production mode**
   - Choose a location
8. Set up Storage:
   - Go to Storage
   - Click "Get started"
   - Start in **production mode**

### 4. Configure Firestore Security Rules

In Firebase Console > Firestore Database > Rules, set the following:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /favorites/{favoriteId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

### 5. Configure Storage Security Rules

In Firebase Console > Storage > Rules, set the following:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /profilePictures/{userId}/{fileName} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 6. Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```env
# OMDb API Configuration
VITE_OMDB_API_KEY=your_omdb_api_key_here

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace all values with your actual credentials from steps 2 and 3.

### 7. Run the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Type checking
npm run typecheck

# Linting
npm run lint
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── app/                    # Redux store and slices
│   ├── store.ts           # Store configuration
│   ├── hooks.ts           # Typed Redux hooks
│   ├── providers.tsx      # App providers wrapper
│   ├── authSlice.ts       # Authentication state
│   ├── favoritesSlice.ts  # Favorites state
│   ├── moviesSlice.ts     # Movies search state
│   └── profileSlice.ts    # User profile state
├── routes/                 # Routing configuration
│   ├── AppRouter.tsx      # Main router setup
│   └── ProtectedRoute.tsx # Auth route guard
├── pages/                  # Page components
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── ItemsListPage.tsx  # Movies list
│   ├── ItemDetailsPage.tsx # Movie details
│   ├── FavoritesPage.tsx
│   ├── ProfilePage.tsx
│   └── OfflinePage.tsx
├── components/             # Reusable components
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── OfflineBanner.tsx
│   └── movies/            # Movie-specific components
│       ├── MovieCard.tsx
│       ├── MovieGrid.tsx
│       ├── MovieFilters.tsx
│       ├── PaginationBar.tsx
│       └── SkeletonCard.tsx
├── services/              # Data layer (API calls)
│   ├── firebase.config.ts # Firebase initialization
│   ├── authService.ts     # Authentication logic
│   ├── apiService.ts      # OMDb API calls
│   ├── favoritesService.ts # Favorites management
│   └── profileService.ts  # Profile operations
├── hooks/                 # Custom React hooks
│   ├── useDebouncedValue.ts
│   ├── useMoviesQuery.ts
│   ├── useFavorites.ts
│   └── useOfflineStatus.ts
├── workers/               # Web Workers
│   └── imageCompress.worker.ts
├── utils/                 # Utility functions
│   ├── validators.ts     # Form validation
│   └── storage.ts        # localStorage wrapper
├── types/                 # TypeScript types
│   ├── omdb.ts           # OMDb API types
│   └── firebase.ts       # Firebase types
├── i18n/                  # Internationalization
│   ├── i18n.ts           # i18next configuration
│   └── locales/          # Translation files
│       ├── en.json
│       ├── ru.json
│       └── kz.json
└── main.tsx              # Application entry point
```

## Architecture

### Service Layer Separation

All data fetching and business logic is separated from UI components:

- **Services**: Pure functions that handle API calls and Firebase operations
- **Redux Slices**: Manage application state with async thunks
- **Custom Hooks**: Encapsulate component-level business logic
- **Components**: Focus solely on rendering and user interaction

### State Management

Redux Toolkit manages global state:
- **Auth State**: Current user, authentication status
- **Favorites State**: User's favorite movies (local + Firestore)
- **Movies State**: Search results, filters, pagination
- **Profile State**: User profile data, photo upload status

### PWA Caching Strategy

The service worker implements two caching strategies:

1. **Network-First** (OMDb API):
   - Tries network request first
   - Falls back to cache if offline
   - Cache expires after 24 hours

2. **Cache-First** (Images):
   - Serves from cache immediately if available
   - Updates cache in background
   - Cache persists for 30 days

## Features Deep Dive

### Favorites System

The favorites system provides a seamless experience for both guest and authenticated users:

**Guest Users:**
- Favorites stored in localStorage
- Persists across page reloads
- Automatically synced on login

**Authenticated Users:**
- Favorites stored in Firestore
- Synced across devices
- Survives localStorage clear

**Merge Logic:**
When a guest user logs in:
1. System detects local favorites
2. Compares with Firestore favorites
3. Adds unique local favorites to Firestore
4. Shows success notification with count
5. Clears local storage

### Search Implementation

Advanced search with performance optimizations:

- **Debouncing**: 500ms delay to reduce API calls
- **Distinct Values**: Only fetches when search term changes
- **Request Cancellation**: AbortController cancels previous requests
- **URL Synchronization**: All filters stored in query parameters
- **Pagination**: Server-side pagination with client-side page size simulation

### Image Upload & Compression

Profile picture upload workflow:

1. User selects image (JPG/PNG)
2. Image sent to Web Worker
3. Worker resizes to max 400x400
4. Worker compresses to JPEG quality 0.8
5. Compressed blob uploaded to Firebase Storage
6. Download URL saved to Firestore
7. Redux state updated
8. UI reflects new profile picture

## Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

Test coverage includes:
- Validator functions (email, password)
- Redux slice reducers
- Component rendering
- User interactions

## Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deployment Checklist

1. Update Firebase security rules (Firestore and Storage)
2. Configure Firebase hosting or your preferred host
3. Set environment variables on hosting platform
4. Ensure HTTPS is enabled (required for PWA and Firebase)
5. Test PWA installation on mobile devices
6. Verify offline functionality

### Recommended Hosting Platforms

- **Firebase Hosting**: Integrated with Firebase backend
- **Vercel**: Automatic deployments from Git
- **Netlify**: Easy configuration and deployment
- **Cloudflare Pages**: Global CDN with edge functions

## Browser Compatibility

- Chrome/Edge: 90+
- Firefox: 88+
- Safari: 14+
- Mobile browsers: iOS Safari 14+, Chrome Android 90+

PWA installation supported on:
- Android (Chrome, Edge)
- iOS 16.4+ (Safari)
- Desktop (Chrome, Edge)

## Troubleshooting

### Issue: "Configuration Required" Screen

**Solution**: Ensure all environment variables are set in `.env` file and restart the dev server.

### Issue: Favorites Not Syncing

**Solution**: Check Firebase Firestore security rules allow authenticated users to read/write their documents.

### Issue: Profile Picture Upload Fails

**Solution**: Verify Firebase Storage security rules and ensure file is JPG or PNG format.

### Issue: Movies Not Loading

**Solution**: Verify OMDb API key is valid and check browser console for specific errors.

### Issue: PWA Not Installing

**Solution**: Ensure the app is served over HTTPS and service worker is registered successfully.

## License

MIT License - feel free to use this project for learning or production purposes.

## Acknowledgments

- [OMDb API](https://www.omdbapi.com/) for movie data
- [Firebase](https://firebase.google.com/) for backend services
- [Lucide](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for styling utilities

---

Built with ❤️ using React, TypeScript, and Firebase
