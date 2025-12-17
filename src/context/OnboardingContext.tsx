import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types
export type UserRole = 'seeker' | 'preceptor';

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  stateOrZip: string;
}

export interface ProfessionalBackground {
  specialty: string;
  yearsOfExperience: string;
  discipline: string;
  licenseNumber: string;
  licensingState: string;
}

export interface JobPreferences {
  preferredJobTypes: string[];
  targetIncomeRange: string;
  preferredLocations: string[];
}

export interface PreceptorPreferences {
  interestedInPreceptor: boolean;
  preceptorYearsExperience: string;
  preferredFacilityType: string;
  expectedHourlyRate: string;
}

export interface Certifications {
  certificationsList: string[];
  uploadedCertification: string | null;
  whatMatters: string[];
  confirmationChecked: boolean;
}

export interface OnboardingData {
  role: UserRole;
  personalInfo: PersonalInfo;
  professionalBackground: ProfessionalBackground;
  jobPreferences: JobPreferences;
  preceptorPreferences: PreceptorPreferences;
  certifications: Certifications;
}

interface OnboardingContextType {
  data: OnboardingData;
  setField: (section: keyof OnboardingData, key: string, value: any) => void;
  setSection: (section: keyof OnboardingData, data: any) => void;
  setRole: (role: UserRole) => void;
  resetOnboarding: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
  isProfileComplete: boolean;
  userRole: UserRole;
  checkProfileComplete: () => Promise<boolean>;
  loadProfileData: () => Promise<void>;
  isLoading: boolean;
}

const initialData: OnboardingData = {
  role: 'seeker',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    stateOrZip: '',
  },
  professionalBackground: {
    specialty: '',
    yearsOfExperience: '',
    discipline: '',
    licenseNumber: '',
    licensingState: '',
  },
  jobPreferences: {
    preferredJobTypes: [],
    targetIncomeRange: '',
    preferredLocations: [],
  },
  preceptorPreferences: {
    interestedInPreceptor: false,
    preceptorYearsExperience: '',
    preferredFacilityType: '',
    expectedHourlyRate: '',
  },
  certifications: {
    certificationsList: [],
    uploadedCertification: null,
    whatMatters: [],
    confirmationChecked: false,
  },
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const PROFILE_COMPLETE_KEY = '@healthcare_hiring_profile_complete';
const PROFILE_DATA_KEY = '@healthcare_hiring_profile_data';
const USER_ROLE_KEY = '@healthcare_hiring_user_role';

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(initialData);
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('seeker');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const [completeValue, roleValue, profileData] = await Promise.all([
        AsyncStorage.getItem(PROFILE_COMPLETE_KEY),
        AsyncStorage.getItem(USER_ROLE_KEY),
        AsyncStorage.getItem(PROFILE_DATA_KEY),
      ]);

      const complete = completeValue === 'true';
      setIsProfileComplete(complete);

      if (roleValue === 'preceptor' || roleValue === 'seeker') {
        setUserRole(roleValue);
      }

      if (profileData) {
        const parsed = JSON.parse(profileData);
        setData(parsed);
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error loading profile data:', error);
      setIsLoading(false);
    }
  };

  const checkProfileComplete = async (): Promise<boolean> => {
    try {
      const value = await AsyncStorage.getItem(PROFILE_COMPLETE_KEY);
      const complete = value === 'true';
      setIsProfileComplete(complete);
      return complete;
    } catch (error) {
      console.error('Error checking profile complete:', error);
      return false;
    }
  };

  const setField = (section: keyof OnboardingData, key: string, value: any) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [key]: value,
      },
    }));
  };

  const setSection = (section: keyof OnboardingData, sectionData: any) => {
    setData(prev => ({
      ...prev,
      [section]: sectionData,
    }));
  };

  const setRole = (role: UserRole) => {
    setUserRole(role);
    setData(prev => ({
      ...prev,
      role,
    }));
  };

  const resetOnboarding = async () => {
    setData(initialData);
    setIsProfileComplete(false);
    setUserRole('seeker');
    try {
      await AsyncStorage.multiRemove([PROFILE_COMPLETE_KEY, PROFILE_DATA_KEY, USER_ROLE_KEY]);
    } catch (error) {
      console.error('Error resetting onboarding:', error);
    }
  };

  const completeOnboarding = async () => {
    try {
      // Determine role based on preceptor preference
      const finalRole: UserRole = data.preceptorPreferences.interestedInPreceptor ? 'preceptor' : 'seeker';
      const finalData = { ...data, role: finalRole };

      await AsyncStorage.setItem(PROFILE_COMPLETE_KEY, 'true');
      await AsyncStorage.setItem(PROFILE_DATA_KEY, JSON.stringify(finalData));
      await AsyncStorage.setItem(USER_ROLE_KEY, finalRole);

      setData(finalData);
      setUserRole(finalRole);
      setIsProfileComplete(true);
    } catch (error) {
      console.error('Error completing onboarding:', error);
      throw error;
    }
  };

  return (
    <OnboardingContext.Provider
      value={{
        data,
        setField,
        setSection,
        setRole,
        resetOnboarding,
        completeOnboarding,
        isProfileComplete,
        userRole,
        checkProfileComplete,
        loadProfileData,
        isLoading,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
