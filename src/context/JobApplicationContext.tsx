import React, { createContext, useContext, useState, ReactNode } from 'react';
import { EnhancedJob } from '../data/coursesData';

interface ApplicationData {
  // Requirements
  resumeUploaded: boolean;
  resumeName: string;
  availabilityDays: string;
  preferredStartDate: string;
  
  // Qualification Questions
  hasExperience: boolean | null;
  proficiencyLevel: number;
  willingToRelocate: boolean | null;
  certifications: string;
}

interface JobApplicationState {
  selectedJob: EnhancedJob | null;
  applicationData: ApplicationData;
  isSubmitted: boolean;
}

interface JobApplicationContextType {
  state: JobApplicationState;
  selectJob: (job: EnhancedJob) => void;
  updateApplicationData: (data: Partial<ApplicationData>) => void;
  submitApplication: () => void;
  resetApplication: () => void;
}

const initialApplicationData: ApplicationData = {
  resumeUploaded: false,
  resumeName: '',
  availabilityDays: '',
  preferredStartDate: '',
  hasExperience: null,
  proficiencyLevel: 0,
  willingToRelocate: null,
  certifications: '',
};

const initialState: JobApplicationState = {
  selectedJob: null,
  applicationData: initialApplicationData,
  isSubmitted: false,
};

const JobApplicationContext = createContext<JobApplicationContextType | undefined>(undefined);

export function JobApplicationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<JobApplicationState>(initialState);

  const selectJob = (job: EnhancedJob) => {
    setState((prev) => ({
      ...prev,
      selectedJob: job,
      applicationData: initialApplicationData,
      isSubmitted: false,
    }));
  };

  const updateApplicationData = (data: Partial<ApplicationData>) => {
    setState((prev) => ({
      ...prev,
      applicationData: {
        ...prev.applicationData,
        ...data,
      },
    }));
  };

  const submitApplication = () => {
    setState((prev) => ({
      ...prev,
      isSubmitted: true,
    }));
  };

  const resetApplication = () => {
    setState(initialState);
  };

  return (
    <JobApplicationContext.Provider
      value={{
        state,
        selectJob,
        updateApplicationData,
        submitApplication,
        resetApplication,
      }}
    >
      {children}
    </JobApplicationContext.Provider>
  );
}

export function useJobApplication() {
  const context = useContext(JobApplicationContext);
  if (!context) {
    throw new Error('useJobApplication must be used within a JobApplicationProvider');
  }
  return context;
}


