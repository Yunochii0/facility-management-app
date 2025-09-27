# Facility Management Web Application

A comprehensive web-based facility management application built with React, Vite, TailwindCSS, shadcn/ui, and Firebase. This application allows students and faculty to submit facility requests and enables administrators to manage and track these requests efficiently.

## Features

### For Students/Faculty
- **User Authentication**: Sign up and sign in with email/password or Google
- **Submit Requests**: Create facility requests with detailed information including:
  - Full name and department
  - Room/location details
  - Issue category (plumbing, electrical, HVAC, etc.)
  - Priority level
  - Description and photo upload
- **Track Requests**: View all submitted requests with real-time status updates
- **Filter Requests**: Filter requests by status (Pending, In Progress, Completed)
- **Real-time Notifications**: Receive notifications when request status changes

### For Administrators
- **Admin Dashboard**: Comprehensive view of all facility requests
- **Request Management**: Update request status and priority
- **Advanced Filtering**: Filter by status, priority, and search by keywords
- **CSV Export**: Export request data for external analysis
- **Reports & Analytics**: Visual reports including:
  - Issue category distribution (pie chart)
  - Request status overview (bar chart)
  - Monthly request trends (line chart)
  - Average resolution time by category
  - Priority distribution analysis
- **Real-time Notifications**: Get notified when new requests are submitted

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with shadcn/ui components
- **Backend**: Firebase
  - Authentication (Email/Password + Google Sign-In)
  - Firestore Database
  - Cloud Messaging (Push Notifications)
- **Charts**: Recharts
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- Firebase project with Authentication, Firestore, and Cloud Messaging enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd facility-web-based-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Google Sign-In)
   - Enable Firestore Database
   - Enable Cloud Messaging
   - Generate a Web App configuration

4. **Configure Environment Variables**
   - Copy `env.example` to `.env`
   - Fill in your Firebase configuration values:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   VITE_FIREBASE_VAPID_KEY=your_vapid_key_here
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ui/             # shadcn/ui components
├── contexts/           # React contexts (Auth, etc.)
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── pages/              # Page components
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── StudentDashboard.tsx
│   ├── AdminDashboard.tsx
│   ├── SubmitRequest.tsx
│   └── Reports.tsx
├── services/           # Firebase services
│   ├── firebaseConfig.ts
│   ├── authService.ts
│   ├── requestService.ts
│   └── notificationService.ts
├── types/              # TypeScript type definitions
├── App.tsx             # Main App component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Firebase Setup Guide

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Follow the setup wizard

### 2. Enable Authentication
1. In the Firebase Console, go to "Authentication" > "Sign-in method"
2. Enable "Email/Password" provider
3. Enable "Google" provider and configure OAuth consent screen

### 3. Set up Firestore Database
1. Go to "Firestore Database" in the Firebase Console
2. Click "Create database"
3. Choose "Start in test mode" for development
4. Select a location for your database

### 4. Configure Cloud Messaging
1. Go to "Cloud Messaging" in the Firebase Console
2. Generate a Web Push certificate
3. Copy the VAPID key for your environment variables

### 5. Get Web App Configuration
1. In Project Settings, go to "Your apps"
2. Click "Add app" and select Web
3. Register your app and copy the configuration object

## Deployment

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy to Vercel**
   ```bash
   vercel
   ```

4. **Set environment variables in Vercel dashboard**
   - Go to your project settings in Vercel
   - Add all environment variables from your `.env` file

### Firebase Hosting (Alternative)

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project**
   ```bash
   firebase init hosting
   ```

4. **Build and deploy**
   ```bash
   npm run build
   firebase deploy
   ```

## Usage

### For Students/Faculty

1. **Sign Up**: Create an account with your email or use Google Sign-In
2. **Submit Request**: Click "New Request" and fill out the form
3. **Track Progress**: View your requests on the dashboard
4. **Filter Requests**: Use the status filter to find specific requests

### For Administrators

1. **Sign Up as Admin**: Create an account with admin role
2. **Manage Requests**: View all requests in the admin dashboard
3. **Update Status**: Change request status and priority
4. **Generate Reports**: View analytics and export data
5. **Filter & Search**: Use advanced filtering options

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions, please:
1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] Advanced reporting features
- [ ] Multi-language support
- [ ] Integration with external ticketing systems
- [ ] Real-time chat for request discussions
- [ ] File attachment support for multiple images
- [ ] Request assignment to specific maintenance staff
- [ ] SLA tracking and alerts

