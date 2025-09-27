// Firebase Cloud Messaging Service Worker
// This file is required for push notifications to work

importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Initialize Firebase in the service worker
// Note: You need to replace these with your actual Firebase config values
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "facility-management-app-a6da8.firebaseapp.com",
  projectId: "facility-management-app-a6da8",
  storageBucket: "facility-management-app-a6da8.firebasestorage.app",
  messagingSenderId: "your-sender-id-here",
  appId: "your-app-id-here"
};

firebase.initializeApp(firebaseConfig);

// Initialize Firebase Messaging
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('Received background message ', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/vite.svg', // You can customize this icon
    badge: '/vite.svg',
    tag: 'facility-notification',
    requireInteraction: true
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  console.log('Notification click received.');
  
  event.notification.close();
  
  // Handle the notification click
  event.waitUntil(
    clients.openWindow('/') // Open the app when notification is clicked
  );
});
