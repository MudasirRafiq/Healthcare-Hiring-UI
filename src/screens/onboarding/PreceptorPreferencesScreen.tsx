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

const FACILITY_TYPES = [
  'Hospital',
  'Outpatient Clinic',
  'Surgical Center',
  'Long-term Care',
  'Home Health',
  'Telehealth',
  'Other',
];

const HOURLY_RATES = [
  '$50 - $75',
  '$75 - $100',
  '$100 - $125',
  '$125 - $150',
  '$150+',
];

export default function PreceptorPreferencesScreen({ onNext, onBack }: Props) {
  const { data, setSection } = useOnboarding();
  const [formData, setFormData] = useState(data.preceptorPreferences);

  const updateField = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    setSection('preceptorPreferences', formData);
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
            <Text style={styles.stepIndicator}>Step 4 of 5</Text>
            <Text style={styles.headerTitle}>Preceptor Preferences</Text>
          </View>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '80%' }]} />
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
            <Text style={styles.sectionTitle}>Become a Mentor</Text>
            <Text style={styles.sectionSubtitle}>
              Share your expertise by mentoring the next generation of healthcare professionals.
            </Text>

            <View style={styles.questionCard}>
              <View style={styles.questionHeader}>
                <Ionicons name="school" size={24} color="#0066FF" />
                <Text style={styles.questionText}>
                  Are you interested in becoming a Preceptor?
                </Text>
              </View>
              <View style={styles.toggleContainer}>
                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    formData.interestedInPreceptor && styles.toggleButtonActive,
                  ]}
                  onPress={() => updateField('interestedInPreceptor', true)}
                >
                  <Ionicons
                    name={formData.interestedInPreceptor ? 'checkmark-circle' : 'ellipse-outline'}
                    size={20}
                    color={formData.interestedInPreceptor ? '#FFFFFF' : colors.foreground}
                  />
                  <Text
                    style={[
                      styles.toggleText,
                      formData.interestedInPreceptor && styles.toggleTextActive,
                    ]}
                  >
                    Yes, I'm interested
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    !formData.interestedInPreceptor && styles.toggleButtonInactive,
                  ]}
                  onPress={() => updateField('interestedInPreceptor', false)}
                >
                  <Ionicons
                    name={!formData.interestedInPreceptor ? 'close-circle' : 'ellipse-outline'}
                    size={20}
                    color={!formData.interestedInPreceptor ? '#FFFFFF' : colors.foreground}
                  />
                  <Text
                    style={[
                      styles.toggleText,
                      !formData.interestedInPreceptor && styles.toggleTextActive,
                    ]}
                  >
                    Not right now
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {formData.interestedInPreceptor && (
              <View style={styles.preceptorDetails}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Years of Experience as Preceptor</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., 5 years"
                    placeholderTextColor={colors.mutedForeground}
                    value={formData.preceptorYearsExperience}
                    onChangeText={(text) => updateField('preceptorYearsExperience', text)}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Preferred Facility Type</Text>
                  <View style={styles.chipsContainer}>
                    {FACILITY_TYPES.map((facility) => (
                      <TouchableOpacity
                        key={facility}
                        style={[
                          styles.chip,
                          formData.preferredFacilityType === facility && styles.chipSelected,
                        ]}
                        onPress={() => updateField('preferredFacilityType', facility)}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            formData.preferredFacilityType === facility && styles.chipTextSelected,
                          ]}
                        >
                          {facility}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Expected Hourly Rate</Text>
                  <View style={styles.chipsContainer}>
                    {HOURLY_RATES.map((rate) => (
                      <TouchableOpacity
                        key={rate}
                        style={[
                          styles.chip,
                          formData.expectedHourlyRate === rate && styles.chipSelected,
                        ]}
                        onPress={() => updateField('expectedHourlyRate', rate)}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            formData.expectedHourlyRate === rate && styles.chipTextSelected,
                          ]}
                        >
                          {rate}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            )}

            {!formData.interestedInPreceptor && (
              <View style={styles.skipNote}>
                <Ionicons name="information-circle" size={20} color={colors.mutedForeground} />
                <Text style={styles.skipNoteText}>
                  No problem! You can always become a preceptor later from your profile settings.
                </Text>
              </View>
            )}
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
  questionCard: {
    backgroundColor: '#F0F7FF',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  questionText: {
    flex: 1,
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.foreground,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  toggleButtonActive: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  toggleButtonInactive: {
    backgroundColor: '#6B7280',
    borderColor: '#6B7280',
  },
  toggleText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  preceptorDetails: {
    marginTop: spacing.md,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  input: {
    height: 50,
    backgroundColor: '#F8FAFC',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.md,
    color: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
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
  skipNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: '#F8FAFC',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginTop: spacing.md,
  },
  skipNoteText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    lineHeight: 20,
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


