import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from './firebaseConfig';

// VAPID key for web push notifications
const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY || "demo-vapid-key";

export const notificationService = {
  // Request notification permission
  async requestPermission(): Promise<boolean> {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  },

  // Get FCM token
  async getToken(): Promise<string | null> {
    try {
      const messagingInstance = await messaging;
      if (!messagingInstance) {
        console.log('Messaging not supported');
        return null;
      }

      const token = await getToken(messagingInstance, {
        vapidKey: VAPID_KEY
      });
      
      return token;
    } catch (error) {
      console.error('Error getting FCM token:', error);
      return null;
    }
  },

  // Listen for foreground messages
  onMessage(callback: (payload: any) => void) {
    messaging.then((messagingInstance) => {
      if (messagingInstance) {
        onMessage(messagingInstance, callback);
      }
    });
  },

  // Show notification
  showNotification(title: string, body: string, icon?: string) {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: icon || '/vite.svg'
      });
    }
  }
};
