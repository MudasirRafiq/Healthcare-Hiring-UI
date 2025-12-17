import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { mockPreceptorJobs, interviewTypes } from '../../data/preceptorData';

interface Props {
  candidateName: string;
  onBack: () => void;
  onNext: () => void;
  onCancel: () => void;
  onSubmitSuccess?: () => void; // New prop to handle direct submit
}

const TIME_OPTIONS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
];

export default function InterviewDetailsScreen({ candidateName, onBack, onNext, onCancel, onSubmitSuccess }: Props) {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showJobDropdown, setShowJobDropdown] = useState(false);
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const canProceed = selectedJob && selectedTime && selectedType;

  const handleSubmit = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    if (onSubmitSuccess) {
      onSubmitSuccess();
    } else {
      onCancel(); // Go back to schedule screen
    }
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
          <Text style={styles.headerTitle}>Interview Details</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="calendar" size={24} color="#0066FF" />
            <Text style={styles.cardTitle}>Schedule Interview</Text>
          </View>
          
          <Text style={styles.candidateText}>
            Scheduling interview with <Text style={styles.candidateName}>{candidateName}</Text>
          </Text>

          <Text style={styles.instructions}>
            Add the following details to schedule an interview
          </Text>

          {/* Job Role Dropdown */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Job role applying for</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => {
                setShowJobDropdown(!showJobDropdown);
                setShowTimeDropdown(false);
                setShowTypeDropdown(false);
              }}
            >
              <Text style={[
                styles.dropdownText,
                !selectedJob && styles.dropdownPlaceholder,
              ]}>
                {selectedJob || 'Select job role'}
              </Text>
              <Ionicons 
                name={showJobDropdown ? 'chevron-up' : 'chevron-down'} 
                size={20} 
                color={colors.mutedForeground} 
              />
            </TouchableOpacity>
            {showJobDropdown && (
              <View style={styles.dropdownList}>
                {mockPreceptorJobs.map((job) => (
                  <TouchableOpacity
                    key={job.id}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedJob(job.title);
                      setShowJobDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{job.title}</Text>
                    {selectedJob === job.title && (
                      <Ionicons name="checkmark" size={18} color="#0066FF" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Time Dropdown */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Select time</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => {
                setShowTimeDropdown(!showTimeDropdown);
                setShowJobDropdown(false);
                setShowTypeDropdown(false);
              }}
            >
              <Text style={[
                styles.dropdownText,
                !selectedTime && styles.dropdownPlaceholder,
              ]}>
                {selectedTime || 'Select time slot'}
              </Text>
              <Ionicons 
                name={showTimeDropdown ? 'chevron-up' : 'chevron-down'} 
                size={20} 
                color={colors.mutedForeground} 
              />
            </TouchableOpacity>
            {showTimeDropdown && (
              <View style={styles.dropdownList}>
                <ScrollView style={styles.timeScrollView} nestedScrollEnabled>
                  {TIME_OPTIONS.map((time) => (
                    <TouchableOpacity
                      key={time}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelectedTime(time);
                        setShowTimeDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{time}</Text>
                      {selectedTime === time && (
                        <Ionicons name="checkmark" size={18} color="#0066FF" />
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          {/* Interview Type Dropdown */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Interview type</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => {
                setShowTypeDropdown(!showTypeDropdown);
                setShowJobDropdown(false);
                setShowTimeDropdown(false);
              }}
            >
              <Text style={[
                styles.dropdownText,
                !selectedType && styles.dropdownPlaceholder,
              ]}>
                {selectedType || 'Select interview type'}
              </Text>
              <Ionicons 
                name={showTypeDropdown ? 'chevron-up' : 'chevron-down'} 
                size={20} 
                color={colors.mutedForeground} 
              />
            </TouchableOpacity>
            {showTypeDropdown && (
              <View style={styles.dropdownList}>
                {interviewTypes.map((type) => (
                  <TouchableOpacity
                    key={type.id}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedType(type.label);
                      setShowTypeDropdown(false);
                    }}
                  >
                    <View style={styles.typeItem}>
                      <Ionicons 
                        name={type.id === 'video' ? 'videocam' : type.id === 'phone' ? 'call' : 'person'} 
                        size={18} 
                        color={colors.foreground} 
                      />
                      <Text style={styles.dropdownItemText}>{type.label}</Text>
                    </View>
                    {selectedType === type.label && (
                      <Ionicons name="checkmark" size={18} color="#0066FF" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Summary */}
          {canProceed && (
            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>Interview Summary</Text>
              <View style={styles.summaryRow}>
                <Ionicons name="briefcase-outline" size={16} color={colors.mutedForeground} />
                <Text style={styles.summaryText}>{selectedJob}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Ionicons name="time-outline" size={16} color={colors.mutedForeground} />
                <Text style={styles.summaryText}>{selectedTime}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Ionicons name="videocam-outline" size={16} color={colors.mutedForeground} />
                <Text style={styles.summaryText}>{selectedType}</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.nextBtn, !canProceed && styles.nextBtnDisabled]}
          onPress={handleSubmit}
          disabled={!canProceed}
        >
          <Text style={styles.nextBtnText}>Schedule Interview</Text>
          <Ionicons name="checkmark" size={20} color="#FFFFFF" />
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
                <Ionicons name="checkmark" size={40} color="#FFFFFF" />
              </LinearGradient>
            </View>
            
            <Text style={styles.modalTitle}>Interview Scheduled!</Text>
            <Text style={styles.modalSubtitle}>
              Your interview with {candidateName} has been successfully scheduled.
            </Text>
            
            <View style={styles.modalSummary}>
              <View style={styles.modalSummaryRow}>
                <Ionicons name="briefcase-outline" size={16} color="#10B981" />
                <Text style={styles.modalSummaryText}>{selectedJob}</Text>
              </View>
              <View style={styles.modalSummaryRow}>
                <Ionicons name="time-outline" size={16} color="#10B981" />
                <Text style={styles.modalSummaryText}>{selectedTime}</Text>
              </View>
              <View style={styles.modalSummaryRow}>
                <Ionicons name="videocam-outline" size={16} color="#10B981" />
                <Text style={styles.modalSummaryText}>{selectedType}</Text>
              </View>
            </View>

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
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  candidateText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.sm,
  },
  candidateName: {
    fontWeight: '600',
    color: colors.foreground,
  },
  instructions: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  formGroup: {
    marginBottom: spacing.lg,
    zIndex: 1,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dropdownText: {
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  dropdownPlaceholder: {
    color: colors.mutedForeground,
  },
  dropdownList: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    marginTop: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  timeScrollView: {
    maxHeight: 200,
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dropdownItemText: {
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  typeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  summary: {
    backgroundColor: '#F0F7FF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  summaryTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  summaryText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  footer: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.foreground,
  },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#0066FF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  nextBtnDisabled: {
    backgroundColor: '#9CA3AF',
  },
  nextBtnText: {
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
    maxWidth: 340,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 10,
  },
  successIconContainer: {
    marginBottom: spacing.lg,
  },
  successIconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  modalSummary: {
    backgroundColor: '#F0FDF4',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    width: '100%',
    marginBottom: spacing.lg,
  },
  modalSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  modalSummaryText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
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


