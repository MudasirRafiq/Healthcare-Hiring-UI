import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';

interface ApplicationWizardProps {
  jobTitle: string;
  companyName: string;
  totalSteps?: number;
  onComplete?: (data: ApplicationData) => void;
  onCancel?: () => void;
}

interface ApplicationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  experience: string;
  specialization: string;
  coverLetter: string;
}

const initialData: ApplicationData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  experience: '',
  specialization: '',
  coverLetter: '',
};

export default function ApplicationWizard({
  jobTitle,
  companyName,
  totalSteps = 3,
  onComplete,
  onCancel,
}: ApplicationWizardProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<ApplicationData>(initialData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = (field: keyof ApplicationData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
      onComplete?.(data);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onCancel?.();
    }
  };

  if (isSubmitted) {
    return (
      <View style={styles.card}>
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={32} color={colors.success} />
          </View>
          <Text style={styles.successTitle}>Application Submitted!</Text>
          <Text style={styles.successText}>
            Your application for {jobTitle} at {companyName} has been received.
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={onCancel}>
            <Text style={styles.primaryButtonText}>Back to Jobs</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={1}>Apply: {jobTitle}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Step {step} of {totalSteps}</Text>
            </View>
          </View>

          {step === 1 && (
            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              
              <View style={styles.row}>
                <View style={styles.halfField}>
                  <Text style={styles.label}>First Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="John"
                    placeholderTextColor={colors.mutedForeground}
                    value={data.firstName}
                    onChangeText={(value) => updateField('firstName', value)}
                  />
                </View>
                <View style={styles.halfField}>
                  <Text style={styles.label}>Last Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Doe"
                    placeholderTextColor={colors.mutedForeground}
                    value={data.lastName}
                    onChangeText={(value) => updateField('lastName', value)}
                  />
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  placeholder="john@example.com"
                  placeholderTextColor={colors.mutedForeground}
                  value={data.email}
                  onChangeText={(value) => updateField('email', value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Phone</Text>
                <TextInput
                  style={styles.input}
                  placeholder="(555) 123-4567"
                  placeholderTextColor={colors.mutedForeground}
                  value={data.phone}
                  onChangeText={(value) => updateField('phone', value)}
                  keyboardType="phone-pad"
                />
              </View>
            </View>
          )}

          {step === 2 && (
            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Professional Details</Text>
              
              <View style={styles.field}>
                <Text style={styles.label}>Years of Experience</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={data.experience}
                    onValueChange={(value) => updateField('experience', value)}
                    style={styles.picker}
                  >
                    <Picker.Item label="Select experience" value="" />
                    <Picker.Item label="0-1 years" value="0-1" />
                    <Picker.Item label="1-3 years" value="1-3" />
                    <Picker.Item label="3-5 years" value="3-5" />
                    <Picker.Item label="5-10 years" value="5-10" />
                    <Picker.Item label="10+ years" value="10+" />
                  </Picker>
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Specialization</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={data.specialization}
                    onValueChange={(value) => updateField('specialization', value)}
                    style={styles.picker}
                  >
                    <Picker.Item label="Select specialization" value="" />
                    <Picker.Item label="Nursing" value="nursing" />
                    <Picker.Item label="Physician" value="physician" />
                    <Picker.Item label="Medical Technician" value="technician" />
                    <Picker.Item label="Healthcare Admin" value="admin" />
                    <Picker.Item label="Physical Therapist" value="therapist" />
                    <Picker.Item label="Pharmacy" value="pharmacy" />
                  </Picker>
                </View>
              </View>
            </View>
          )}

          {step === 3 && (
            <View style={styles.form}>
              <Text style={styles.sectionTitle}>Cover Letter</Text>
              
              <View style={styles.field}>
                <Text style={styles.label}>Tell us why you're a great fit</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="I am excited to apply for this position because..."
                  placeholderTextColor={colors.mutedForeground}
                  value={data.coverLetter}
                  onChangeText={(value) => updateField('coverLetter', value)}
                  multiline
                  numberOfLines={6}
                  textAlignVertical="top"
                />
              </View>
            </View>
          )}

          <View style={styles.footer}>
            <TouchableOpacity style={styles.ghostButton} onPress={handleBack}>
              <Text style={styles.ghostButtonText}>
                {step === 1 ? 'Cancel' : 'Back'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
              <Text style={styles.primaryButtonText}>
                {step === totalSteps ? 'Submit' : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    flex: 1,
  },
  badge: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: fontSize.xs,
    color: colors.foreground,
  },
  form: {
    gap: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfField: {
    flex: 1,
  },
  field: {
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSize.base,
    color: colors.foreground,
  },
  textArea: {
    minHeight: 120,
    paddingTop: spacing.md,
  },
  pickerContainer: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  picker: {
    color: colors.foreground,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
  },
  ghostButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  ghostButtonText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.full,
  },
  primaryButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primaryForeground,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  successIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.successLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  successTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  successText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
