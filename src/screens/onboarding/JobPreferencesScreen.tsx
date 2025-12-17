import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { useOnboarding } from '../../context/OnboardingContext';

interface Props {
  onNext: () => void;
  onBack: () => void;
}

const JOB_TYPES = [
  { id: 'full-time', label: 'Full-time', icon: 'briefcase' },
  { id: 'part-time', label: 'Part-time', icon: 'time' },
  { id: 'travel', label: 'Travel', icon: 'airplane' },
  { id: 'contract', label: 'Contract', icon: 'document-text' },
  { id: 'per-diem', label: 'Per Diem', icon: 'calendar' },
];

const INCOME_RANGES = [
  '$40,000 - $60,000',
  '$60,000 - $80,000',
  '$80,000 - $100,000',
  '$100,000 - $120,000',
  '$120,000+',
];

const LOCATIONS = [
  'Remote',
  'On-site',
  'Hybrid',
  'Northeast',
  'Southeast',
  'Midwest',
  'Southwest',
  'West Coast',
];

export default function JobPreferencesScreen({ onNext, onBack }: Props) {
  const { data, setSection } = useOnboarding();
  const [formData, setFormData] = useState(data.jobPreferences);

  const toggleJobType = (typeId: string) => {
    const current = formData.preferredJobTypes;
    if (current.includes(typeId)) {
      setFormData(prev => ({
        ...prev,
        preferredJobTypes: current.filter(t => t !== typeId),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        preferredJobTypes: [...current, typeId],
      }));
    }
  };

  const toggleLocation = (location: string) => {
    const current = formData.preferredLocations;
    if (current.includes(location)) {
      setFormData(prev => ({
        ...prev,
        preferredLocations: current.filter(l => l !== location),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        preferredLocations: [...current, location],
      }));
    }
  };

  const handleNext = () => {
    setSection('jobPreferences', formData);
    onNext();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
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
            <Text style={styles.stepIndicator}>Step 3 of 5</Text>
            <Text style={styles.headerTitle}>Job Preferences</Text>
          </View>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
      </LinearGradient>

      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>What are you looking for?</Text>
            <Text style={styles.sectionSubtitle}>
              Help us match you with the right opportunities.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Preferred Job Type</Text>
              <Text style={styles.sublabel}>Select all that apply</Text>
              <View style={styles.jobTypesGrid}>
                {JOB_TYPES.map((type) => {
                  const isSelected = formData.preferredJobTypes.includes(type.id);
                  return (
                    <TouchableOpacity
                      key={type.id}
                      style={[
                        styles.jobTypeCard,
                        isSelected && styles.jobTypeCardSelected,
                      ]}
                      onPress={() => toggleJobType(type.id)}
                    >
                      <View
                        style={[
                          styles.jobTypeIcon,
                          isSelected && styles.jobTypeIconSelected,
                        ]}
                      >
                        <Ionicons
                          name={type.icon as any}
                          size={24}
                          color={isSelected ? '#FFFFFF' : '#0066FF'}
                        />
                      </View>
                      <Text
                        style={[
                          styles.jobTypeLabel,
                          isSelected && styles.jobTypeLabelSelected,
                        ]}
                      >
                        {type.label}
                      </Text>
                      {isSelected && (
                        <View style={styles.checkMark}>
                          <Ionicons name="checkmark-circle" size={20} color="#0066FF" />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Target Income Range</Text>
              <View style={styles.chipsContainer}>
                {INCOME_RANGES.map((range) => (
                  <TouchableOpacity
                    key={range}
                    style={[
                      styles.chip,
                      formData.targetIncomeRange === range && styles.chipSelected,
                    ]}
                    onPress={() => setFormData(prev => ({ ...prev, targetIncomeRange: range }))}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        formData.targetIncomeRange === range && styles.chipTextSelected,
                      ]}
                    >
                      {range}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Preferred Work Locations</Text>
              <Text style={styles.sublabel}>Select all that apply</Text>
              <View style={styles.chipsContainer}>
                {LOCATIONS.map((location) => {
                  const isSelected = formData.preferredLocations.includes(location);
                  return (
                    <TouchableOpacity
                      key={location}
                      style={[
                        styles.chip,
                        isSelected && styles.chipSelected,
                      ]}
                      onPress={() => toggleLocation(location)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isSelected && styles.chipTextSelected,
                        ]}
                      >
                        {location}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
            <Text style={styles.backBtnText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextBtnText}>Next</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  stepIndicator: {
    fontSize: fontSize.xs,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 32,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginTop: spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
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
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  sublabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginBottom: spacing.sm,
  },
  jobTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  jobTypeCard: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  jobTypeCardSelected: {
    backgroundColor: '#F0F7FF',
    borderColor: '#0066FF',
  },
  jobTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  jobTypeIconSelected: {
    backgroundColor: '#0066FF',
  },
  jobTypeLabel: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  jobTypeLabelSelected: {
    color: '#0066FF',
  },
  checkMark: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  chipText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  chipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  backBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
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
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#0066FF',
    gap: spacing.xs,
  },
  nextBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});


