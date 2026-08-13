import { create } from 'zustand';
import { auth } from '../services/firebase';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';

export interface User {
  uid: string;
  name?: string;
  phone?: string;
  email?: string;
  area?: string;
  role: 'citizen' | 'officer' | 'department_admin' | 'municipal_admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => {
  // Initialize the auth listener
  onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
    if (firebaseUser) {
      // In a real app, you would fetch custom claims here to determine the role
      // For this prototype, we will default to 'citizen' unless specified otherwise in the UI.
      const tokenResult = await firebaseUser.getIdTokenResult();
      const role = (tokenResult.claims.role as any) || 'citizen';
      
      set({
        user: {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || 'User',
          phone: firebaseUser.phoneNumber || undefined,
          email: firebaseUser.email || undefined,
          role: role,
        },
        isAuthenticated: true,
        isInitializing: false,
      });
    } else {
      set({ user: null, isAuthenticated: false, isInitializing: false });
    }
  });

  return {
    user: null,
    isAuthenticated: false,
    isInitializing: true, // true until the first onAuthStateChanged fires
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    logout: async () => {
      await signOut(auth);
      set({ user: null, isAuthenticated: false });
    },
  };
});
