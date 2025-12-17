import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, fontSize, borderRadius } from './theme/colors';
import { AssessmentProvider, useAssessment } from './context/AssessmentContext';
import { ScheduleProvider, useSchedule } from './context/ScheduleContext';
import { OnboardingProvider, useOnboarding } from './context/OnboardingContext';

// Components
import SplashScreen from './components/SplashScreen';
import TopBar from './components/TopBar';
import BottomTabs, { TabId } from './components/BottomTabs';
import JobCard, { Job } from './components/JobCard';
import SearchBar from './components/SearchBar';
import CategoryChip from './components/CategoryChip';
import ApplicationCard, { Application } from './components/ApplicationCard';
import ProfileSection from './components/ProfileSection';
import ApplicationWizard from './components/ApplicationWizard';
import DashboardHome from './components/DashboardHome';

// Assessment Screens
import AssessmentIntroScreen from './screens/AssessmentIntroScreen';
import AssessmentQuestionScreen from './screens/AssessmentQuestionScreen';
import AssessmentResultScreen from './screens/AssessmentResultScreen';
import NotificationsScreen from './screens/NotificationsScreen';

// Grow Skills Screens
import GrowSkillsScreen from './screens/GrowSkillsScreen';
import GrowSkillFormScreen from './screens/GrowSkillFormScreen';

// Schedule Screens (Job Seeker)
import ScheduleScreen from './screens/ScheduleScreen';
import AddEventScreen from './screens/AddEventScreen';
import PreceptorListScreen from './screens/PreceptorListScreen';
import PreceptorProfileScreen from './screens/PreceptorProfileScreen';
import ScheduleSummaryScreen from './screens/ScheduleSummaryScreen';

// Onboarding Screens
import {
  CreateProfileIntroScreen,
  PersonalInfoScreen,
  ProfessionalBackgroundScreen,
  JobPreferencesScreen,
  PreceptorPreferencesScreen,
  CertificationsScreen,
} from './screens/onboarding';

// Preceptor Screens
import {
  PreceptorHomeScreen,
  PreceptorScheduleScreen,
  PreceptorJobsScreen,
  CandidateSelectionScreen,
  CandidateProfileScreen,
  InterviewDetailsScreen,
  OnboardingChecklistScreen,
  ScheduleConfirmationScreen,
  CreateJobScreen,
  ScheduleInterviewScreen,
  PreceptorAddEventScreen,
  MyProfileScreen,
} from './screens/preceptor';

// Data
import { mockUser, mockJobs, mockApplications, mockStats } from './data/mockData';
import { Course } from './data/coursesData';
import { Preceptor } from './data/scheduleData';
import { Candidate, PreceptorJob, ScheduledInterview } from './data/preceptorData';

type Screen = 
  | 'splash' 
  | 'onboarding-intro'
  | 'onboarding-step1'
  | 'onboarding-step2'
  | 'onboarding-step3'
  | 'onboarding-step4'
  | 'onboarding-step5'
  | 'main' 
  | 'apply' 
  | 'assessment-intro' 
  | 'assessment-question' 
  | 'assessment-result'
  | 'grow-skills'
  | 'grow-skill-form'
  | 'schedule-main'
  | 'schedule-add-event'
  | 'schedule-preceptors'
  | 'schedule-preceptor-profile'
  | 'schedule-summary'
  | 'notifications'
  // Preceptor screens
  | 'preceptor-main'
  | 'preceptor-schedule-interview'
  | 'preceptor-add-event'
  | 'preceptor-candidate-selection'
  | 'preceptor-candidate-profile'
  | 'preceptor-interview-details'
  | 'preceptor-onboarding-checklist'
  | 'preceptor-schedule-confirmation'
  | 'preceptor-create-job';

type PreceptorTabId = 'schedule' | 'candidates' | 'jobs' | 'profile';

interface CategoryItem {
  id: string;
  label: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

const categories: CategoryItem[] = [
  { id: 'all', label: 'All' },
  { id: 'nursing', label: 'Nursing', iconName: 'heart' },
  { id: 'physician', label: 'Physician', iconName: 'medical' },
  { id: 'pharmacy', label: 'Pharmacy', iconName: 'medkit' },
  { id: 'therapy', label: 'Therapy', iconName: 'fitness' },
  { id: 'mental', label: 'Mental Health', iconName: 'happy' },
];

// Preceptor Bottom Tabs Component
function PreceptorBottomTabs({ 
  activeTab, 
  onTabChange 
}: { 
  activeTab: PreceptorTabId; 
  onTabChange: (tab: PreceptorTabId) => void;
}) {
  const tabs: { id: PreceptorTabId; label: string; icon: string }[] = [
    { id: 'schedule', label: 'Schedule', icon: 'calendar' },
    { id: 'candidates', label: 'Candidates', icon: 'people' },
    { id: 'jobs', label: 'Jobs', icon: 'briefcase' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <View style={preceptorTabStyles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={preceptorTabStyles.tab}
            onPress={() => onTabChange(tab.id)}
          >
            <Ionicons
              name={isActive ? tab.icon as any : `${tab.icon}-outline` as any}
              size={24}
              color={isActive ? '#0066FF' : colors.mutedForeground}
            />
            <Text style={[
              preceptorTabStyles.tabLabel,
              isActive && preceptorTabStyles.tabLabelActive,
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const preceptorTabStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 20,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 12,
    color: colors.mutedForeground,
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#0066FF',
    fontWeight: '500',
  },
});

function MedHireAppContent() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [preceptorTab, setPreceptorTab] = useState<PreceptorTabId>('candidates');
  const [searchValue, setSearchValue] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentStep, setAssessmentStep] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [addEventDate, setAddEventDate] = useState<string | undefined>(undefined);
  const [viewingPreceptor, setViewingPreceptor] = useState<Preceptor | null>(null);
  
  // Preceptor-specific state
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const { submitAssessment, resetAssessment } = useAssessment();
  const { isProfileComplete, userRole, isLoading: isOnboardingLoading, resetOnboarding } = useOnboarding();

  const showAlert = (title: string, message: string) => {
    Alert.alert(title, message);
  };

  // "Get Started" → New user, go to Create Profile onboarding
  const handleGetStarted = () => {
    setScreen('onboarding-intro');
  };

  // "Sign In" → Existing user, skip to main screens
  const handleSignIn = () => {
    setScreen('main');
  };

  const handleOnboardingComplete = (isPreceptor: boolean) => {
    // Navigate based on user's preceptor preference from Step 4
    if (isPreceptor) {
      setScreen('preceptor-main');
    } else {
      setScreen('main'); // Job seeker screens
    }
  };

  // This effect handles navigation after onboarding completes
  useEffect(() => {
    if (isProfileComplete && screen.startsWith('onboarding')) {
      if (userRole === 'preceptor') {
        setScreen('preceptor-main');
      } else {
        setScreen('main');
      }
    }
  }, [isProfileComplete, userRole]);

  const handleApply = (jobId: string) => {
    const job = mockJobs.find((j) => j.id === jobId);
    if (job) {
      setSelectedJob(job as Job);
      setScreen('apply');
    }
  };

  const handleApplicationComplete = (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    experience: string;
    specialization: string;
    coverLetter: string;
  }) => {
    if (!selectedJob) return;
    
    const newApplication: Application = {
      id: String(Date.now()),
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      appliedAt: 'Just now',
      status: 'pending',
    };
    
    setApplications((prev) => [newApplication, ...prev]);
    
    showAlert(
      'Application Submitted!',
      `Your application for ${selectedJob.title} has been sent.`
    );
    
    setSelectedJob(null);
    setScreen('main');
    setActiveTab('applications');
  };

  const handleViewJobDetails = (jobId: string) => {
    const job = mockJobs.find((j) => j.id === jobId);
    if (job) {
      showAlert(job.title, job.description || `${job.type} position at ${job.company}`);
    }
  };

  // Assessment handlers
  const handleStartAssessment = () => {
    resetAssessment();
    setAssessmentStep(1);
    setScreen('assessment-intro');
  };

  const handleAssessmentIntroStart = () => {
    setScreen('assessment-question');
  };

  const handleAssessmentNext = () => {
    if (assessmentStep < 8) {
      setAssessmentStep(assessmentStep + 1);
    }
  };

  const handleAssessmentBack = () => {
    if (assessmentStep > 1) {
      setAssessmentStep(assessmentStep - 1);
    } else {
      setScreen('assessment-intro');
    }
  };

  const handleAssessmentSubmit = () => {
    submitAssessment();
    setScreen('assessment-result');
  };

  const handleAssessmentBackToHome = () => {
    setScreen('main');
    setActiveTab('home');
  };

  const handleAssessmentViewJobs = () => {
    setScreen('main');
    setActiveTab('jobs');
  };

  // Grow Skills handlers
  const handleGrowSkills = () => {
    setScreen('grow-skills');
  };

  const handleEnrollCourse = (course: Course) => {
    setSelectedCourse(course);
    setScreen('grow-skill-form');
  };

  const handleGrowSkillFormSubmit = () => {
    setSelectedCourse(null);
    setScreen('grow-skills');
  };

  // Schedule handlers (Job Seeker)
  const handleNavigateToScheduleTab = () => {
    setScreen('schedule-main');
  };

  const handleNavigateToPreceptors = () => {
    setScreen('schedule-preceptors');
  };

  const handleNavigateToAddEvent = (date?: string) => {
    setAddEventDate(date);
    setScreen('schedule-add-event');
  };

  const handleSelectPreceptor = (preceptor: Preceptor) => {
    setViewingPreceptor(preceptor);
    setScreen('schedule-preceptor-profile');
  };

  const handleScheduleSession = () => {
    setScreen('schedule-summary');
  };

  const handleConfirmBooking = () => {
    setViewingPreceptor(null);
    setScreen('schedule-main');
    showAlert('Session Booked!', 'Your preceptor session has been scheduled successfully.');
  };

  const handleBackToSchedule = () => {
    setScreen('schedule-main');
    setViewingPreceptor(null);
  };

  // Preceptor handlers
  const handleViewCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setScreen('preceptor-candidate-profile');
  };

  const handleScheduleInterview = () => {
    setScreen('preceptor-interview-details');
  };

  const handleInterviewDetailsNext = () => {
    setScreen('preceptor-onboarding-checklist');
  };

  const handleOnboardingSubmit = () => {
    setScreen('preceptor-schedule-confirmation');
  };

  const handleConfirmationDone = () => {
    setSelectedCandidate(null);
    setScreen('preceptor-main');
    setPreceptorTab('schedule');
  };

  const handleCreateJob = () => {
    setScreen('preceptor-create-job');
  };

  const handleJobCreated = () => {
    setScreen('preceptor-main');
    setPreceptorTab('jobs');
  };

  // Convert mock jobs to component format
  const formattedJobs: Job[] = mockJobs.map((job) => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    type: job.type,
    salary: job.salary,
    postedAt: job.postedAt,
    isUrgent: job.isUrgent,
  }));

  const filteredJobs = formattedJobs.filter((job) => {
    const matchesSearch =
      searchValue === '' ||
      job.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      job.company.toLowerCase().includes(searchValue.toLowerCase());
    return matchesSearch;
  });

  // Loading state while checking profile status
  if (isOnboardingLoading && screen === 'splash') {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066FF" />
      </SafeAreaView>
    );
  }

  // Splash Screen
  if (screen === 'splash') {
    return (
      <SplashScreen
        onGetStarted={handleGetStarted}
        onSignIn={handleSignIn}
      />
    );
  }

  // Onboarding Screens
  if (screen === 'onboarding-intro') {
    return (
      <CreateProfileIntroScreen
        onStart={() => setScreen('onboarding-step1')}
      />
    );
  }

  if (screen === 'onboarding-step1') {
    return (
      <PersonalInfoScreen
        onNext={() => setScreen('onboarding-step2')}
        onBack={() => setScreen('onboarding-intro')}
      />
    );
  }

  if (screen === 'onboarding-step2') {
    return (
      <ProfessionalBackgroundScreen
        onNext={() => setScreen('onboarding-step3')}
        onBack={() => setScreen('onboarding-step1')}
      />
    );
  }

  if (screen === 'onboarding-step3') {
    return (
      <JobPreferencesScreen
        onNext={() => setScreen('onboarding-step4')}
        onBack={() => setScreen('onboarding-step2')}
      />
    );
  }

  if (screen === 'onboarding-step4') {
    return (
      <PreceptorPreferencesScreen
        onNext={() => setScreen('onboarding-step5')}
        onBack={() => setScreen('onboarding-step3')}
      />
    );
  }

  if (screen === 'onboarding-step5') {
    return (
      <CertificationsScreen
        onFinish={handleOnboardingComplete}
        onBack={() => setScreen('onboarding-step4')}
      />
    );
  }

  // ============ PRECEPTOR SCREENS ============
  
  if (screen === 'preceptor-main') {
    return (
      <SafeAreaView style={styles.safeAreaPreceptor}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        {preceptorTab === 'schedule' && (
          <PreceptorScheduleScreen
            onScheduleInterview={() => setScreen('preceptor-schedule-interview')}
            onAddEvent={() => setScreen('preceptor-add-event')}
            onViewInterview={(interview) => {
              showAlert('Interview Details', `Interview with ${interview.candidateName}\n\nJob: ${interview.jobTitle}\nTime: ${interview.time}\nType: ${interview.type}`);
            }}
          />
        )}
        {preceptorTab === 'candidates' && (
          <PreceptorHomeScreen
            onViewAllJobs={() => setPreceptorTab('jobs')}
            onViewCandidate={handleViewCandidate}
            onCreateJob={handleCreateJob}
            onScheduleInterview={handleViewCandidate}
          />
        )}
        {preceptorTab === 'jobs' && (
          <PreceptorJobsScreen
            onCreateJob={handleCreateJob}
            onViewJob={(job) => showAlert(job.title, job.description)}
          />
        )}
        {preceptorTab === 'profile' && (
          <MyProfileScreen
            onLogout={async () => {
              await resetOnboarding();
              setScreen('splash');
            }}
            onEditProfile={() => showAlert('Edit Profile', 'Profile editor coming soon!')}
          />
        )}
        <PreceptorBottomTabs
          activeTab={preceptorTab}
          onTabChange={setPreceptorTab}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-schedule-interview') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <ScheduleInterviewScreen
          onBack={() => setScreen('preceptor-main')}
          onComplete={() => {
            setScreen('preceptor-main');
            setPreceptorTab('schedule');
          }}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-add-event') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <PreceptorAddEventScreen
          onBack={() => setScreen('preceptor-main')}
          onSave={() => {
            setScreen('preceptor-main');
            setPreceptorTab('schedule');
          }}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-candidate-selection') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <CandidateSelectionScreen
          onBack={() => setScreen('preceptor-main')}
          onSelectCandidate={handleViewCandidate}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-candidate-profile' && selectedCandidate) {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <CandidateProfileScreen
          candidate={selectedCandidate}
          onBack={() => setScreen('preceptor-main')}
          onScheduleInterview={handleScheduleInterview}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-interview-details' && selectedCandidate) {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <InterviewDetailsScreen
          candidateName={`${selectedCandidate.firstName} ${selectedCandidate.lastName}`}
          onBack={() => setScreen('preceptor-candidate-profile')}
          onNext={handleInterviewDetailsNext}
          onCancel={() => setScreen('preceptor-main')}
          onSubmitSuccess={() => {
            setSelectedCandidate(null);
            setScreen('preceptor-main');
            setPreceptorTab('schedule');
          }}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-onboarding-checklist' && selectedCandidate) {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <OnboardingChecklistScreen
          candidate={selectedCandidate}
          onBack={() => setScreen('preceptor-interview-details')}
          onSubmit={handleOnboardingSubmit}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-schedule-confirmation') {
    return (
      <SafeAreaView style={styles.safeAreaConfirmation}>
        <StatusBar barStyle="light-content" backgroundColor="#10B981" />
        <ScheduleConfirmationScreen onDone={handleConfirmationDone} />
      </SafeAreaView>
    );
  }

  if (screen === 'preceptor-create-job') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <CreateJobScreen
          onBack={() => setScreen('preceptor-main')}
          onSubmit={handleJobCreated}
        />
      </SafeAreaView>
    );
  }

  // ============ JOB SEEKER SCREENS ============

  // Assessment Screens
  if (screen === 'assessment-intro') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <AssessmentIntroScreen
          onStart={handleAssessmentIntroStart}
          onBack={() => setScreen('main')}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'assessment-question') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <AssessmentQuestionScreen
          stepNumber={assessmentStep}
          onNext={handleAssessmentNext}
          onBack={handleAssessmentBack}
          onSubmit={handleAssessmentSubmit}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'assessment-result') {
    return (
      <SafeAreaView style={styles.safeAreaResult}>
        <StatusBar barStyle="light-content" backgroundColor="#0052CC" />
        <AssessmentResultScreen
          onBackToHome={handleAssessmentBackToHome}
          onViewJobs={handleAssessmentViewJobs}
        />
      </SafeAreaView>
    );
  }

  // Notifications Screen
  if (screen === 'notifications') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <NotificationsScreen
          onBack={() => setScreen('main')}
          profileCompletion={80}
        />
      </SafeAreaView>
    );
  }

  // Grow Skills Screens
  if (screen === 'grow-skills') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <GrowSkillsScreen
          onBack={() => setScreen('main')}
          onEnroll={handleEnrollCourse}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'grow-skill-form' && selectedCourse) {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <GrowSkillFormScreen
          course={selectedCourse}
          onBack={() => setScreen('grow-skills')}
          onSubmit={handleGrowSkillFormSubmit}
        />
      </SafeAreaView>
    );
  }

  // Schedule Screens
  if (screen === 'schedule-main') {
    return (
      <SafeAreaView style={styles.safeAreaSchedule}>
        <StatusBar barStyle="light-content" backgroundColor="#0066FF" />
        <ScheduleScreen
          onNavigateToPreceptors={handleNavigateToPreceptors}
          onNavigateToAddEvent={handleNavigateToAddEvent}
        />
        <BottomTabs activeTab="schedule" onTabChange={(tab) => {
          if (tab === 'schedule') return;
          setScreen('main');
          setActiveTab(tab);
        }} />
      </SafeAreaView>
    );
  }

  if (screen === 'schedule-add-event') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <AddEventScreen
          onBack={handleBackToSchedule}
          initialDate={addEventDate}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'schedule-preceptors') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <PreceptorListScreen
          onBack={handleBackToSchedule}
          onSelectPreceptor={handleSelectPreceptor}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'schedule-preceptor-profile' && viewingPreceptor) {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <PreceptorProfileScreen
          preceptor={viewingPreceptor}
          onBack={() => setScreen('schedule-preceptors')}
          onSchedule={handleScheduleSession}
        />
      </SafeAreaView>
    );
  }

  if (screen === 'schedule-summary') {
    return (
      <SafeAreaView style={styles.safeAreaLight}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.card} />
        <ScheduleSummaryScreen
          onBack={() => setScreen('schedule-preceptor-profile')}
          onConfirm={handleConfirmBooking}
        />
      </SafeAreaView>
    );
  }

  // Application Wizard Screen
  if (screen === 'apply' && selectedJob) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
        <View style={styles.applyHeader}>
          <TouchableOpacity
            onPress={() => {
              setSelectedJob(null);
              setScreen('main');
            }}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={colors.primaryForeground} />
          </TouchableOpacity>
          <Text style={styles.applyTitle}>Apply for Position</Text>
        </View>
        <ScrollView style={styles.applyContent}>
          <ApplicationWizard
            jobTitle={selectedJob.title}
            companyName={selectedJob.company}
            onComplete={handleApplicationComplete}
            onCancel={() => {
              setSelectedJob(null);
              setScreen('main');
            }}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Loading skeleton
  const LoadingSkeleton = () => (
    <View style={styles.skeleton}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );

  // Main App Screen (Job Seeker)
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      
      <TopBar
        title="Healthcare Hiring"
        initials={mockUser.initials}
        onMenuClick={() => showAlert('Menu', 'Navigation menu would open here.')}
        onNotificationClick={() => setScreen('notifications')}
        onAvatarClick={() => setActiveTab('profile')}
      />

      <View style={styles.content}>
        <ScrollView 
          style={styles.scrollView} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Home Tab */}
          {activeTab === 'home' && (
            <DashboardHome
              userName={mockUser.name}
              stats={{
                openJobs: mockStats.openJobs,
                applications: applications.length,
                interviews: mockStats.interviews,
                companies: mockStats.companies,
              }}
              onGrowSkills={handleGrowSkills}
              onStartAssessment={handleStartAssessment}
              onBrowseJobs={() => setActiveTab('jobs')}
              onViewApplications={() => setActiveTab('applications')}
              onSchedule={() => setScreen('schedule-main')}
            />
          )}

          {/* Jobs Tab */}
          {activeTab === 'jobs' && (
            <>
              <SearchBar
                value={searchValue}
                onChange={setSearchValue}
                placeholder="Search jobs, companies..."
                onFilterClick={() => showAlert('Filters', 'Filter options would open here.')}
              />

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoriesScroll}
                contentContainerStyle={styles.categoriesContent}
              >
                {categories.map((cat) => (
                  <CategoryChip
                    key={cat.id}
                    label={cat.label}
                    iconName={cat.iconName}
                    isActive={activeCategory === cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                  />
                ))}
              </ScrollView>

              <Text style={styles.sectionTitle}>
                {filteredJobs.length} Jobs Found
              </Text>
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onApply={handleApply}
                  onViewDetails={handleViewJobDetails}
                />
              ))}
            </>
          )}

          {/* Applications Tab */}
          {activeTab === 'applications' && (
            <>
              {/* Header with Stats */}
              <View style={styles.applicationsHeader}>
                <Text style={styles.sectionTitle}>Your Applications</Text>
                <View style={styles.applicationsStats}>
                  <View style={styles.appStatItem}>
                    <Text style={styles.appStatValue}>{applications.length}</Text>
                    <Text style={styles.appStatLabel}>Total</Text>
                  </View>
                  <View style={[styles.appStatItem, styles.appStatDivider]}>
                    <Text style={[styles.appStatValue, { color: '#F59E0B' }]}>
                      {applications.filter(a => a.status === 'interview').length}
                    </Text>
                    <Text style={styles.appStatLabel}>Interviews</Text>
                  </View>
                  <View style={styles.appStatItem}>
                    <Text style={[styles.appStatValue, { color: '#10B981' }]}>
                      {applications.filter(a => a.status === 'offered').length}
                    </Text>
                    <Text style={styles.appStatLabel}>Offers</Text>
                  </View>
                </View>
              </View>

              {applications.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="document-text-outline" size={48} color={colors.muted} />
                  <Text style={styles.emptyText}>No applications yet</Text>
                  <TouchableOpacity
                    onPress={() => setActiveTab('jobs')}
                    style={styles.emptyButton}
                  >
                    <Text style={styles.emptyButtonText}>Browse Jobs</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                applications.map((app) => (
                  <ApplicationCard
                    key={app.id}
                    application={app}
                    onView={(id) =>
                      showAlert('Application Details', `Viewing details for application ${id}`)
                    }
                  />
                ))
              )}
            </>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <ProfileSection
              user={mockUser}
              onEdit={() => showAlert('Edit Profile', 'Profile editor would open here.')}
              onSettings={() => showAlert('Settings', 'Settings page would open here.')}
              onLogout={async () => {
                await resetOnboarding();
                setScreen('splash');
              }}
            />
          )}
        </ScrollView>
      </View>

      <BottomTabs activeTab={activeTab} onTabChange={(tab) => {
        if (tab === 'schedule') {
          setScreen('schedule-main');
        } else {
          setActiveTab(tab);
        }
      }} />
    </SafeAreaView>
  );
}

// Main App with Context Providers
export default function MedHireApp() {
  return (
    <OnboardingProvider>
      <AssessmentProvider>
        <ScheduleProvider>
          <MedHireAppContent />
        </ScheduleProvider>
      </AssessmentProvider>
    </OnboardingProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0066FF',
  },
  safeAreaResult: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeAreaLight: {
    flex: 1,
    backgroundColor: colors.card,
  },
  safeAreaSchedule: {
    flex: 1,
    backgroundColor: '#0066FF',
  },
  safeAreaPreceptor: {
    flex: 1,
    backgroundColor: '#0066FF',
  },
  safeAreaConfirmation: {
    flex: 1,
    backgroundColor: '#10B981',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  applicationsHeader: {
    marginBottom: spacing.lg,
  },
  applicationsStats: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  appStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  appStatDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#E5E7EB',
  },
  appStatValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
  },
  appStatLabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  categoriesScroll: {
    marginBottom: spacing.md,
    marginHorizontal: -spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  skeleton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.mutedForeground,
    marginTop: spacing.md,
  },
  emptyButton: {
    marginTop: spacing.md,
  },
  emptyButtonText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '500',
  },
  applyHeader: {
    height: 56,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  backButton: {
    padding: spacing.sm,
  },
  applyTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.primaryForeground,
  },
  applyContent: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
});
