import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp, 
  updateDoc,
  onSnapshot
} from 'firebase/firestore';
import { db } from './firebase';

export interface Complaint {
  id?: string;
  complaintId: string; // The human readable one e.g. GRV-TPG-2026-001
  citizenId: string;
  category: string;
  description: string;
  status: 'SUBMITTED' | 'AI_VERIFIED' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED' | 'CITIZEN_VERIFICATION' | 'CLOSED';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  departmentId?: string;
  images: string[];
  location: {
    latitude: number;
    longitude: number;
  };
  address: {
    formattedAddress: string;
    ward?: string;
  };
  aiAssessment?: any;
  createdAt: any;
  updatedAt: any;
}

const COMPLAINTS_COLLECTION = 'complaints';

export const generateComplaintId = () => {
  const randomStr = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `GRV-TPG-2026-${randomStr}`;
};

export const createComplaint = async (data: Partial<Complaint>) => {
  const docRef = doc(collection(db, COMPLAINTS_COLLECTION));
  const newComplaint = {
    ...data,
    complaintId: generateComplaintId(),
    status: 'SUBMITTED',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  
  await setDoc(docRef, newComplaint);
  return newComplaint.complaintId;
};

export const getComplaintsByCitizen = async (citizenId: string) => {
  const q = query(
    collection(db, COMPLAINTS_COLLECTION), 
    where("citizenId", "==", citizenId),
    orderBy("createdAt", "desc")
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Complaint));
};

export const getComplaintById = async (complaintId: string) => {
  const q = query(
    collection(db, COMPLAINTS_COLLECTION), 
    where("complaintId", "==", complaintId)
  );
  
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  
  const docData = querySnapshot.docs[0];
  return { id: docData.id, ...docData.data() } as Complaint;
};

export const updateComplaintStatus = async (docId: string, status: string) => {
  const docRef = doc(db, COMPLAINTS_COLLECTION, docId);
  await updateDoc(docRef, {
    status,
    updatedAt: serverTimestamp()
  });
};

export const subscribeToAllComplaints = (callback: (complaints: Complaint[]) => void) => {
  const q = query(
    collection(db, COMPLAINTS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  
  return onSnapshot(q, (snapshot) => {
    const complaints = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Complaint));
    callback(complaints);
  });
};
