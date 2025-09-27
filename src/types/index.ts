export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'admin';
  department?: string;
}

export interface FacilityRequest {
  id: string;
  userId: string;
  fullName: string;
  department: string;
  room: string;
  issueCategory: IssueCategory;
  description: string;
  photoUrl?: string;
  status: RequestStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
  assignedTo?: string;
  adminNotes?: string;
}

export type IssueCategory = 
  | 'plumbing'
  | 'electrical'
  | 'hvac'
  | 'furniture'
  | 'cleaning'
  | 'security'
  | 'other';

export type RequestStatus = 
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type Priority = 
  | 'low'
  | 'normal'
  | 'high'
  | 'urgent';

export interface NotificationData {
  title: string;
  body: string;
  type: 'status_change' | 'new_request' | 'assignment';
  requestId?: string;
  userId: string;
}

