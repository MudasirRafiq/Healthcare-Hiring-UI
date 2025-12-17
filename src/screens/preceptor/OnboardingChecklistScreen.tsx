import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { onboardingChecklistItems, documentCategories, Candidate } from '../../data/preceptorData';

interface Props {
  candidate: Candidate;
  onBack: () => void;
  onSubmit: () => void;
}

export default function OnboardingChecklistScreen({ candidate, onBack, onSubmit }: Props) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleUpload = (id: string) => {
    // Mock upload
    setUploadedDocs(prev => ({
      ...prev,
      [id]: true,
    }));
    Alert.alert('Upload Successful', 'Document uploaded successfully.');
  };

  const requiredItemsChecked = onboardingChecklistItems
    .filter(item => item.required)
    .every(item => checkedItems[item.id]);

  const hasRequiredDocs = uploadedDocs['resume'] && uploadedDocs['id'];

  const canSubmit = requiredItemsChecked && hasRequiredDocs;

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
          <Text style={styles.headerTitle}>Onboarding Checklist</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Candidate Summary */}
        <View style={styles.candidateCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{candidate.initials}</Text>
          </View>
          <View style={styles.candidateInfo}>
            <Text style={styles.candidateName}>
              {candidate.firstName} {candidate.lastName}
            </Text>
            <Text style={styles.candidateRole}>{candidate.role}</Text>
            <View style={styles.startDateRow}>
              <Ionicons name="calendar-outline" size={14} color={colors.mutedForeground} />
              <Text style={styles.startDateText}>Start Date: January 20, 2025</Text>
            </View>
          </View>
        </View>

        {/* Checklist Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pre-Employment Checklist</Text>
          <Text style={styles.sectionSubtitle}>
            Please complete all required items before the start date
          </Text>

          <View style={styles.checklistCard}>
            {onboardingChecklistItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.checklistItem,
                  index < onboardingChecklistItems.length - 1 && styles.checklistItemBorder,
                ]}
                onPress={() => toggleCheck(item.id)}
              >
                <View style={[
                  styles.checkbox,
                  checkedItems[item.id] && styles.checkboxChecked,
                ]}>
                  {checkedItems[item.id] && (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  )}
                </View>
                <View style={styles.checklistContent}>
                  <Text style={[
                    styles.checklistLabel,
                    checkedItems[item.id] && styles.checklistLabelChecked,
                  ]}>
                    {item.label}
                  </Text>
                  {item.required && (
                    <Text style={styles.requiredBadge}>Required</Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Document Upload Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Document Upload</Text>
          <Text style={styles.sectionSubtitle}>
            Upload the required documents for onboarding
          </Text>

          <View style={styles.docsGrid}>
            {documentCategories.map((doc) => {
              const isUploaded = uploadedDocs[doc.id];
              const isRequired = doc.id === 'resume' || doc.id === 'id';

              return (
                <TouchableOpacity
                  key={doc.id}
                  style={[
                    styles.docCard,
                    isUploaded && styles.docCardUploaded,
                  ]}
                  onPress={() => handleUpload(doc.id)}
                >
                  <View style={[
                    styles.docIcon,
                    isUploaded && styles.docIconUploaded,
                  ]}>
                    <Ionicons 
                      name={isUploaded ? 'checkmark-circle' : doc.icon as any} 
                      size={24} 
                      color={isUploaded ? '#10B981' : '#0066FF'} 
                    />
                  </View>
                  <Text style={styles.docLabel}>{doc.label}</Text>
                  {isRequired && !isUploaded && (
                    <Text style={styles.docRequired}>Required</Text>
                  )}
                  {isUploaded && (
                    <Text style={styles.docUploaded}>Uploaded</Text>
                  )}
                  <TouchableOpacity style={styles.uploadBtn}>
                    <Text style={styles.uploadBtnText}>
                      {isUploaded ? 'Replace' : 'Upload'}
                    </Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Progress Summary */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Ionicons name="stats-chart" size={20} color="#0066FF" />
            <Text style={styles.progressTitle}>Completion Progress</Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${(Object.keys(checkedItems).filter(k => checkedItems[k]).length / onboardingChecklistItems.length) * 100}%` }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {Object.keys(checkedItems).filter(k => checkedItems[k]).length} of {onboardingChecklistItems.length} items completed
          </Text>
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={20} color={colors.foreground} />
          <Text style={styles.backBtnText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.submitBtn, !canSubmit && styles.submitBtnDisabled]}
          onPress={onSubmit}
          disabled={!canSubmit}
        >
          <Text style={styles.submitBtnText}>Submit</Text>
          <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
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
  candidateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#0066FF',
  },
  candidateInfo: {
    flex: 1,
  },
  candidateName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  candidateRole: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  startDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: spacing.xs,
  },
  startDateText: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.md,
  },
  checklistCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  checklistItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checklistContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  checklistLabel: {
    fontSize: fontSize.sm,
    color: colors.foreground,
    flex: 1,
  },
  checklistLabelChecked: {
    color: colors.mutedForeground,
    textDecorationLine: 'line-through',
  },
  requiredBadge: {
    fontSize: fontSize.xs,
    color: '#EF4444',
    fontWeight: '500',
  },
  docsGrid: {
    gap: spacing.sm,
  },
  docCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  docCardUploaded: {
    backgroundColor: '#F0FDF4',
    borderColor: '#10B981',
  },
  docIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  docIconUploaded: {
    backgroundColor: '#D1FAE5',
  },
  docLabel: {
    flex: 1,
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  docRequired: {
    fontSize: fontSize.xs,
    color: '#EF4444',
    marginRight: spacing.sm,
  },
  docUploaded: {
    fontSize: fontSize.xs,
    color: '#10B981',
    fontWeight: '500',
    marginRight: spacing.sm,
  },
  uploadBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: '#F1F5F9',
    borderRadius: borderRadius.full,
  },
  uploadBtnText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
    color: '#0066FF',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  progressTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  progressText: {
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
  backBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  backBtnText: {
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.foreground,
  },
  submitBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  submitBtnDisabled: {
    backgroundColor: '#9CA3AF',
  },
  submitBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});


