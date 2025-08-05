# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "williams-repair"
4. Follow the setup wizard

## 2. Enable Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location (us-east1 recommended)

## 3. Get Configuration

1. In Firebase Console, go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" and choose "Web"
4. Register app with name "Williams Repair Web"
5. Copy the configuration object

## 4. Environment Variables

Create a `.env.local` file in your project root with:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## 5. Firestore Security Rules

Update your Firestore security rules to allow read/write access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /customers/{customerId} {
      allow read, write: if true;
    }
    match /bookings/{bookingId} {
      allow read, write: if true;
    }
    match /serviceHistory/{historyId} {
      allow read, write: if true;
    }
  }
}
```

## 6. Collections Structure

The app will automatically create these collections:

- **customers** - Customer information
- **bookings** - Service bookings
- **serviceHistory** - Completed service records

## 7. Test the Integration

1. Start your development server: `npm run dev`
2. Go to the booking page
3. Fill out and submit a booking form
4. Check Firebase Console to see the data

## 8. Production Considerations

- Update Firestore security rules for production
- Set up proper authentication if needed
- Configure backup and monitoring
- Set up proper indexes for queries 