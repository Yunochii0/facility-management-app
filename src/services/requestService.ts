import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebaseConfig';
import { FacilityRequest, RequestStatus, Priority } from '../types';

export const requestService = {
  // Create a new facility request
  async createRequest(request: Omit<FacilityRequest, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      console.log('Creating request with data:', request);
      
      const requestData = {
        ...request,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      
      console.log('Request data with timestamps:', requestData);
      
      const docRef = await addDoc(collection(db, 'requests'), requestData);
      console.log('Request created successfully with ID:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Error creating request:', error);
      throw new Error(`Failed to create request: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  // Get all requests for a specific user
  async getUserRequests(userId: string): Promise<FacilityRequest[]> {
    const q = query(
      collection(db, 'requests'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate()
    })) as FacilityRequest[];
  },

  // Get all requests (for admin)
  async getAllRequests(): Promise<FacilityRequest[]> {
    const q = query(
      collection(db, 'requests'),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate()
    })) as FacilityRequest[];
  },

  // Update request status
  async updateRequestStatus(requestId: string, status: RequestStatus): Promise<void> {
    const requestRef = doc(db, 'requests', requestId);
    await updateDoc(requestRef, {
      status,
      updatedAt: Timestamp.now()
    });
  },

  // Update request priority
  async updateRequestPriority(requestId: string, priority: Priority): Promise<void> {
    const requestRef = doc(db, 'requests', requestId);
    await updateDoc(requestRef, {
      priority,
      updatedAt: Timestamp.now()
    });
  },

  // Assign request to admin
  async assignRequest(requestId: string, assignedTo: string): Promise<void> {
    const requestRef = doc(db, 'requests', requestId);
    await updateDoc(requestRef, {
      assignedTo,
      updatedAt: Timestamp.now()
    });
  },

  // Add admin notes
  async addAdminNotes(requestId: string, notes: string): Promise<void> {
    const requestRef = doc(db, 'requests', requestId);
    await updateDoc(requestRef, {
      adminNotes: notes,
      updatedAt: Timestamp.now()
    });
  },

  // Get requests by status
  async getRequestsByStatus(status: RequestStatus): Promise<FacilityRequest[]> {
    const q = query(
      collection(db, 'requests'),
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate()
    })) as FacilityRequest[];
  }
};
