import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from './firebaseConfig';
import { User as AppUser } from '../types';

export const authService = {
  // Sign in with email and password
  async signInWithEmail(email: string, password: string): Promise<AppUser> {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    const userData = userDoc.data() as AppUser;
    
    return userData;
  },

  // Sign up with email and password
  async signUpWithEmail(
    email: string, 
    password: string, 
    displayName: string, 
    role: 'student' | 'admin',
    department?: string
  ): Promise<AppUser> {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update the user's display name
    await updateProfile(user, { displayName });
    
    // Create user document in Firestore
    const userData: AppUser = {
      uid: user.uid,
      email: user.email!,
      displayName,
      role,
      department
    };
    
    await setDoc(doc(db, 'users', user.uid), userData);
    
    return userData;
  },

  // Sign in with Google
  async signInWithGoogle(): Promise<AppUser> {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user exists in Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (userDoc.exists()) {
      return userDoc.data() as AppUser;
    } else {
      // Create new user document
      const userData: AppUser = {
        uid: user.uid,
        email: user.email!,
        displayName: user.displayName || 'User',
        role: 'student', // Default role
        department: ''
      };
      
      await setDoc(doc(db, 'users', user.uid), userData);
      return userData;
    }
  },

  // Sign out
  async signOut(): Promise<void> {
    await signOut(auth);
  },

  // Get current user
  getCurrentUser(): User | null {
    return auth.currentUser;
  },

  // Listen to auth state changes
  onAuthStateChanged(callback: (user: User | null) => void) {
    return auth.onAuthStateChanged(callback);
  }
};

