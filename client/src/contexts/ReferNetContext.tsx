import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  StudentProfile,
  AlumniProfile,
  ReferralRequest,
  AppState,
} from '@/lib/types';
import { generateSeedAlumni } from '@/lib/matching';

interface ReferNetContextType {
  state: AppState;
  setUserType: (type: 'student' | 'alumni') => void;
  updateStudentProfile: (profile: Partial<StudentProfile>) => void;
  updateAlumniProfile: (profile: Partial<AlumniProfile>) => void;
  submitStudentProfile: (profile: StudentProfile) => void;
  submitAlumniProfile: (profile: AlumniProfile) => void;
  toggleAlumniSelection: (alumniId: string) => void;
  clearAlumniSelection: () => void;
  sendReferralRequests: (studentId: string) => void;
  updateRequestStatus: (requestId: string, status: 'pending' | 'accepted' | 'rejected') => void;
  alumni: AlumniProfile[];
  students: StudentProfile[];
  resetApp: () => void;
}

const ReferNetContext = createContext<ReferNetContextType | undefined>(undefined);

export const ReferNetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    userType: null,
    studentProfile: null,
    alumniProfile: null,
    matches: [],
    referralRequests: [],
    selectedAlumniIds: new Set(),
  });

  const [alumni, setAlumni] = useState<AlumniProfile[]>(generateSeedAlumni());

  // Accumulates every student profile ever submitted, for tracking/dashboard purposes.
  const [students, setStudents] = useState<StudentProfile[]>([]);

  const setUserType = (type: 'student' | 'alumni') => {
    setState((prev) => ({ ...prev, userType: type }));
  };

  const updateStudentProfile = (profile: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      studentProfile: prev.studentProfile
        ? { ...prev.studentProfile, ...profile }
        : (profile as StudentProfile),
    }));
  };

  const updateAlumniProfile = (profile: Partial<AlumniProfile>) => {
    setState((prev) => ({
      ...prev,
      alumniProfile: prev.alumniProfile
        ? { ...prev.alumniProfile, ...profile }
        : (profile as AlumniProfile),
    }));
  };

  const submitStudentProfile = (profile: StudentProfile) => {
    setState((prev) => ({
      ...prev,
      studentProfile: profile,
    }));
    // Track this submission in the running list of all students.
    setStudents((prev) => {
      const exists = prev.some((s) => s.id === profile.id);
      return exists
        ? prev.map((s) => (s.id === profile.id ? profile : s))
        : [...prev, profile];
    });
  };

  const submitAlumniProfile = (profile: AlumniProfile) => {
    setState((prev) => ({
      ...prev,
      alumniProfile: profile,
    }));
    // Also add this alumnus into the shared alumni pool so students can match with them.
    setAlumni((prev) => {
      const exists = prev.some((a) => a.id === profile.id);
      return exists
        ? prev.map((a) => (a.id === profile.id ? profile : a))
        : [...prev, profile];
    });
  };

  const toggleAlumniSelection = (alumniId: string) => {
    setState((prev) => {
      const newSelected = new Set(prev.selectedAlumniIds);
      if (newSelected.has(alumniId)) {
        newSelected.delete(alumniId);
      } else {
        newSelected.add(alumniId);
      }
      return { ...prev, selectedAlumniIds: newSelected };
    });
  };

  const clearAlumniSelection = () => {
    setState((prev) => ({
      ...prev,
      selectedAlumniIds: new Set(),
    }));
  };

  const sendReferralRequests = (studentId: string) => {
    const newRequest: ReferralRequest = {
      id: `req-${Date.now()}`,
      studentName: state.studentProfile?.name || 'Unknown',
      studentId,
      alumniIds: Array.from(state.selectedAlumniIds),
      timestamp: new Date(),
      status: 'pending',
    };

    setState((prev) => ({
      ...prev,
      referralRequests: [...prev.referralRequests, newRequest],
      selectedAlumniIds: new Set(),
    }));
  };

  const updateRequestStatus = (requestId: string, status: 'pending' | 'accepted' | 'rejected') => {
    setState((prev) => ({
      ...prev,
      referralRequests: prev.referralRequests.map((req) =>
        req.id === requestId ? { ...req, status } : req
      ),
    }));
  };

  const resetApp = () => {
    setState({
      userType: null,
      studentProfile: null,
      alumniProfile: null,
      matches: [],
      referralRequests: [],
      selectedAlumniIds: new Set(),
    });
  };

  return (
    <ReferNetContext.Provider
      value={{
        state,
        setUserType,
        updateStudentProfile,
        updateAlumniProfile,
        submitStudentProfile,
        submitAlumniProfile,
        toggleAlumniSelection,
        clearAlumniSelection,
        sendReferralRequests,
        updateRequestStatus,
        alumni,
        students,
        resetApp,
      }}
    >
      {children}
    </ReferNetContext.Provider>
  );
};

export const useReferNet = () => {
  const context = useContext(ReferNetContext);
  if (!context) {
    throw new Error('useReferNet must be used within ReferNetProvider');
  }
  return context;
};