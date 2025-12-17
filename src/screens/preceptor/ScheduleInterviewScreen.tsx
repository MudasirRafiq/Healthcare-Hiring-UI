import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { mockCandidates, mockPreceptorJobs, Candidate } from '../../data/preceptorData';

interface Props {
  onBack: () => void;
  onComplete: () => void;
}

const TIME_SLOTS = [
  { time: '9:00 AM', available: true },
  { time: '9:30 AM', available: false },
  { time: '10:00 AM', available: true },
  { time: '10:30 AM', available: true },
  { time: '11:00 AM', available: true },
  { time: '11:30 AM', available: false },
  { time: '1:00 PM', available: true },
  { time: '1:30 PM', available: true },
  { time: '2:00 PM', available: true },
  { time: '2:30 PM', available: true },
  { time: '3:00 PM', available: true },
  { time: '3:30 PM', available: false },
  { time: '4:00 PM', available: true },
];

const INTERVIEW_TYPES = [
  { id: 'video', label: 'Video Call', icon: 'videocam', color: '#0066FF' },
  { id: 'phone', label: 'Phone Call', icon: 'call', color: '#F59E0B' },
  { id: 'in-person', label: 'In-Person', icon: 'person', color: '#10B981' },
];

export default function ScheduleInterviewScreen({ onBack, onComplete }: Props) {
  const [step, setStep] = useState<'candidate' | 'details' | 'confirm'>('candidate');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Generate next 7 days
  const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const nextDays = getNextDays();

  const formatDate = (date: Date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return {
      day: days[date.getDay()],
      date: date.getDate(),
    };
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const handleContinue = () => {
    if (step === 'candidate' && selectedCandidate) {
      setStep('details');
    } else if (step === 'details' && selectedDate && selectedTime && selectedType && selectedJob) {
      setStep('confirm');
    }
  };

  const handleConfirm = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    onComplete();
  };

  const canContinue = () => {
    if (step === 'candidate') return !!selectedCandidate;
    if (step === 'details') return !!selectedDate && !!selectedTime && !!selectedType && !!selectedJob;
    return true;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0066FF', '#0052CC']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Schedule Interview</Text>
            <Text style={styles.headerSubtitle}>
              Step {step === 'candidate' ? '1' : step === 'details' ? '2' : '3'} of 3
            </Text>
          </View>
          <View style={styles.placeholder} />
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill, 
            { width: step === 'candidate' ? '33%' : step === 'details' ? '66%' : '100%' }
          ]} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 1: Select Candidate */}
        {step === 'candidate' && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Select a Candidate</Text>
            <Text style={styles.stepSubtitle}>Choose who you want to interview</Text>

            {mockCandidates.slice(0, 5).map(candidate => (
              <TouchableOpacity
                key={candidate.id}
                style={[
                  styles.candidateCard,
                  selectedCandidate?.id === candidate.id && styles.candidateCardSelected,
                ]}
                onPress={() => setSelectedCandidate(candidate)}
              >
                <View style={styles.candidateAvatar}>
                  <Text style={styles.candidateAvatarText}>{candidate.initials}</Text>
                </View>
                <View style={styles.candidateInfo}>
                  <Text style={styles.candidateName}>
                    {candidate.firstName} {candidate.lastName}
                  </Text>
                  <Text style={styles.candidateRole}>{candidate.role}</Text>
                  <View style={styles.candidateTags}>
                    {candidate.certifications.slice(0, 2).map(cert => (
                      <View key={cert} style={styles.candidateTag}>
                        <Text style={styles.candidateTagText}>{cert}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                {selectedCandidate?.id === candidate.id && (
                  <Ionicons name="checkmark-circle" size={24} color="#0066FF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Step 2: Select Details */}
        {step === 'details' && (
          <View style={styles.stepContent}>
            {/* Selected Candidate Summary */}
            {selectedCandidate && (
              <View style={styles.selectedCandidateCard}>
                <View style={styles.candidateAvatar}>
                  <Text style={styles.candidateAvatarText}>{selectedCandidate.initials}</Text>
                </View>
                <View style={styles.candidateInfo}>
                  <Text style={styles.candidateName}>
                    {selectedCandidate.firstName} {selectedCandidate.lastName}
                  </Text>
                  <Text style={styles.candidateRole}>{selectedCandidate.role}</Text>
                </View>
                <TouchableOpacity onPress={() => setStep('candidate')}>
                  <Text style={styles.changeText}>Change</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Job Selection */}
            <Text style={styles.sectionTitle}>Job Position</Text>
            <View style={styles.jobsGrid}>
              {mockPreceptorJobs.map(job => (
                <TouchableOpacity
                  key={job.id}
                  style={[
                    styles.jobChip,
                    selectedJob === job.id && styles.jobChipSelected,
                  ]}
                  onPress={() => setSelectedJob(job.id)}
                >
                  <Text style={[
                    styles.jobChipText,
                    selectedJob === job.id && styles.jobChipTextSelected,
                  ]}>
                    {job.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Date Selection */}
            <Text style={styles.sectionTitle}>Select Date</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.datesContainer}
            >
              {nextDays.map((date, index) => {
                const { day, date: dateNum } = formatDate(date);
                const isSelected = selectedDate?.toDateString() === date.toDateString();
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dateCard,
                      isSelected && styles.dateCardSelected,
                      isToday(date) && !isSelected && styles.dateCardToday,
                    ]}
                    onPress={() => setSelectedDate(date)}
                  >
                    <Text style={[
                      styles.dateDayText,
                      isSelected && styles.dateDayTextSelected,
                    ]}>
                      {isToday(date) ? 'Today' : day}
                    </Text>
                    <Text style={[
                      styles.dateNumText,
                      isSelected && styles.dateNumTextSelected,
                    ]}>
                      {dateNum}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Time Selection */}
            <Text style={styles.sectionTitle}>Select Time</Text>
            <View style={styles.timeSlotsGrid}>
              {TIME_SLOTS.map((slot) => (
                <TouchableOpacity
                  key={slot.time}
                  style={[
                    styles.timeSlot,
                    selectedTime === slot.time && styles.timeSlotSelected,
                    !slot.available && styles.timeSlotDisabled,
                  ]}
                  onPress={() => slot.available && setSelectedTime(slot.time)}
                  disabled={!slot.available}
                >
                  <Text style={[
                    styles.timeSlotText,
                    selectedTime === slot.time && styles.timeSlotTextSelected,
                    !slot.available && styles.timeSlotTextDisabled,
                  ]}>
                    {slot.time}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Interview Type */}
            <Text style={styles.sectionTitle}>Interview Type</Text>
            <View style={styles.typesGrid}>
              {INTERVIEW_TYPES.map(type => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.typeCard,
                    selectedType === type.id && styles.typeCardSelected,
                  ]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <View style={[
                    styles.typeIcon,
                    { backgroundColor: type.color + '20' },
                    selectedType === type.id && { backgroundColor: type.color },
                  ]}>
                    <Ionicons 
                      name={type.icon as any} 
                      size={24} 
                      color={selectedType === type.id ? '#FFFFFF' : type.color} 
                    />
                  </View>
                  <Text style={[
                    styles.typeLabel,
                    selectedType === type.id && styles.typeLabelSelected,
                  ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Step 3: Confirm */}
        {step === 'confirm' && (
          <View style={styles.stepContent}>
            <View style={styles.confirmCard}>
              <View style={styles.confirmHeader}>
                <View style={styles.confirmIcon}>
                  <Ionicons name="calendar-outline" size={32} color="#0066FF" />
                </View>
                <Text style={styles.confirmTitle}>Review Interview Details</Text>
              </View>

              <View style={styles.confirmItem}>
                <Text style={styles.confirmLabel}>Candidate</Text>
                <View style={styles.confirmValue}>
                  <View style={styles.confirmAvatar}>
                    <Text style={styles.confirmAvatarText}>{selectedCandidate?.initials}</Text>
                  </View>
                  <Text style={styles.confirmValueText}>
                    {selectedCandidate?.firstName} {selectedCandidate?.lastName}
                  </Text>
                </View>
              </View>

              <View style={styles.confirmItem}>
                <Text style={styles.confirmLabel}>Position</Text>
                <Text style={styles.confirmValueText}>
                  {mockPreceptorJobs.find(j => j.id === selectedJob)?.title}
                </Text>
              </View>

              <View style={styles.confirmItem}>
                <Text style={styles.confirmLabel}>Date & Time</Text>
                <Text style={styles.confirmValueText}>
                  {selectedDate?.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })} at {selectedTime}
                </Text>
              </View>

              <View style={styles.confirmItem}>
                <Text style={styles.confirmLabel}>Interview Type</Text>
                <View style={styles.confirmTypeRow}>
                  <Ionicons 
                    name={INTERVIEW_TYPES.find(t => t.id === selectedType)?.icon as any} 
                    size={18} 
                    color={INTERVIEW_TYPES.find(t => t.id === selectedType)?.color} 
                  />
                  <Text style={styles.confirmValueText}>
                    {INTERVIEW_TYPES.find(t => t.id === selectedType)?.label}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.confirmNote}>
              <Ionicons name="information-circle" size={20} color={colors.mutedForeground} />
              <Text style={styles.confirmNoteText}>
                The candidate will receive an email notification with the interview details.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        {step !== 'candidate' && (
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => setStep(step === 'confirm' ? 'details' : 'candidate')}
          >
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
            <Text style={styles.backBtnText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[
            styles.continueBtn,
            step === 'candidate' && styles.continueBtnFull,
            !canContinue() && styles.continueBtnDisabled,
          ]}
          onPress={step === 'confirm' ? handleConfirm : handleContinue}
          disabled={!canContinue()}
        >
          <Text style={styles.continueBtnText}>
            {step === 'confirm' ? 'Confirm Interview' : 'Continue'}
          </Text>
          <Ionicons 
            name={step === 'confirm' ? 'checkmark-circle' : 'arrow-forward'} 
            size={20} 
            color="#FFFFFF" 
          />
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={handleModalClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.successIconContainer}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.successIconGradient}
              >
                <Ionicons name="checkmark" size={48} color="#FFFFFF" />
              </LinearGradient>
            </View>
            
            <Text style={styles.modalTitle}>Interview Scheduled!</Text>
            <Text style={styles.modalSubtitle}>
              Your interview with {selectedCandidate?.firstName} {selectedCandidate?.lastName} has been successfully scheduled.
            </Text>
            
            <View style={styles.modalSummary}>
              <View style={styles.modalSummaryRow}>
                <Ionicons name="calendar-outline" size={18} color="#10B981" />
                <Text style={styles.modalSummaryText}>
                  {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </Text>
              </View>
              <View style={styles.modalSummaryRow}>
                <Ionicons name="time-outline" size={18} color="#10B981" />
                <Text style={styles.modalSummaryText}>{selectedTime}</Text>
              </View>
              <View style={styles.modalSummaryRow}>
                <Ionicons name={INTERVIEW_TYPES.find(t => t.id === selectedType)?.icon as any || 'videocam'} size={18} color="#10B981" />
                <Text style={styles.modalSummaryText}>
                  {INTERVIEW_TYPES.find(t => t.id === selectedType)?.label}
                </Text>
              </View>
            </View>

            <Text style={styles.modalNote}>
              The candidate will receive an email notification with the interview details.
            </Text>

            <TouchableOpacity style={styles.modalButton} onPress={handleModalClose}>
              <Text style={styles.modalButtonText}>OK, Got it!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTextContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: fontSize.xs,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  placeholder: {
    width: 32,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginTop: spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  stepContent: {},
  stepTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  stepSubtitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.lg,
  },
  candidateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  candidateCardSelected: {
    borderColor: '#0066FF',
    backgroundColor: '#F0F7FF',
  },
  selectedCandidateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  candidateAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  candidateAvatarText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#0066FF',
  },
  candidateInfo: {
    flex: 1,
  },
  candidateName: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
  },
  candidateRole: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  candidateTags: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  candidateTag: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  candidateTagText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#0066FF',
  },
  changeText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: '#0066FF',
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  jobsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  jobChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  jobChipSelected: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  jobChipText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  jobChipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  datesContainer: {
    gap: spacing.sm,
  },
  dateCard: {
    width: 65,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  dateCardSelected: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  dateCardToday: {
    borderColor: '#0066FF',
  },
  dateDayText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
    color: colors.mutedForeground,
    marginBottom: 4,
  },
  dateDayTextSelected: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  dateNumText: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.foreground,
  },
  dateNumTextSelected: {
    color: '#FFFFFF',
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  timeSlot: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  timeSlotSelected: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  timeSlotDisabled: {
    backgroundColor: '#F1F5F9',
    borderColor: '#F1F5F9',
  },
  timeSlotText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  timeSlotTextSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  timeSlotTextDisabled: {
    color: colors.muted,
  },
  typesGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  typeCardSelected: {
    borderColor: '#0066FF',
    backgroundColor: '#F0F7FF',
  },
  typeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  typeLabel: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    textAlign: 'center',
  },
  typeLabelSelected: {
    color: '#0066FF',
  },
  confirmCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
  },
  confirmHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  confirmIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  confirmTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  confirmItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  confirmLabel: {
    fontSize: fontSize.xs,
    fontWeight: '500',
    color: colors.mutedForeground,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  confirmValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  confirmAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  confirmAvatarText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: '#0066FF',
  },
  confirmValueText: {
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  confirmTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  confirmNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.lg,
    backgroundColor: '#F8FAFC',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  confirmNoteText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  backBtnText: {
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.foreground,
  },
  continueBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#0066FF',
    gap: spacing.xs,
  },
  continueBtnFull: {
    flex: 1,
  },
  continueBtnDisabled: {
    backgroundColor: '#9CA3AF',
  },
  continueBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 10,
  },
  successIconContainer: {
    marginBottom: spacing.lg,
  },
  successIconGradient: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  modalSummary: {
    backgroundColor: '#F0FDF4',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    width: '100%',
    marginBottom: spacing.md,
  },
  modalSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  modalSummaryText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
    flex: 1,
  },
  modalNote: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    textAlign: 'center',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  modalButton: {
    backgroundColor: '#10B981',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: borderRadius.full,
    width: '100%',
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});


