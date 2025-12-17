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
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { useOnboarding } from '../../context/OnboardingContext';

interface Props {
  onFinish: (isPreceptor: boolean) => void;
  onBack: () => void;
}

const CERTIFICATIONS = [
  'BLS (Basic Life Support)',
  'ACLS (Advanced Cardiac Life Support)',
  'PALS (Pediatric Advanced Life Support)',
  'CST (Certified Surgical Technologist)',
  'CNA (Certified Nursing Assistant)',
  'CPR Certified',
  'OSHA Certified',
  'HIPAA Certified',
];

const WHAT_MATTERS = [
  'Work-life balance',
  'Competitive salary',
  'Career growth',
  'Learning opportunities',
  'Team culture',
  'Location flexibility',
  'Benefits package',
  'Job security',
];

export default function CertificationsScreen({ onFinish, onBack }: Props) {
  const { data, setSection, completeOnboarding } = useOnboarding();
  const isPreceptor = data.preceptorPreferences.interestedInPreceptor;
  const [formData, setFormData] = useState(data.certifications);
  const [newCertification, setNewCertification] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleCertification = (cert: string) => {
    const current = formData.certificationsList;
    if (current.includes(cert)) {
      setFormData(prev => ({
        ...prev,
        certificationsList: current.filter(c => c !== cert),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        certificationsList: [...current, cert],
      }));
    }
  };

  const addCustomCertification = () => {
    if (newCertification.trim() && !formData.certificationsList.includes(newCertification.trim())) {
      setFormData(prev => ({
        ...prev,
        certificationsList: [...prev.certificationsList, newCertification.trim()],
      }));
      setNewCertification('');
    }
  };

  const toggleWhatMatters = (item: string) => {
    const current = formData.whatMatters;
    if (current.includes(item)) {
      setFormData(prev => ({
        ...prev,
        whatMatters: current.filter(i => i !== item),
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        whatMatters: [...current, item],
      }));
    }
  };

  const handleUpload = () => {
    // Mock upload - in real app would use document picker
    setFormData(prev => ({
      ...prev,
      uploadedCertification: 'certification_document.pdf',
    }));
    Alert.alert('Upload Successful', 'Your certification document has been uploaded.');
  };

  const handleFinish = async () => {
    if (!formData.confirmationChecked) {
      Alert.alert('Confirmation Required', 'Please confirm that your information is correct.');
      return;
    }

    setIsSubmitting(true);
    try {
      setSection('certifications', formData);
      await completeOnboarding();
      onFinish(isPreceptor);
    } catch (error) {
      Alert.alert('Error', 'Failed to save profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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
            <Text style={styles.stepIndicator}>Step 5 of 5</Text>
            <Text style={styles.headerTitle}>Certifications & Consent</Text>
          </View>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '100%' }]} />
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
            <Text style={styles.sectionTitle}>Your Certifications</Text>
            <Text style={styles.sectionSubtitle}>
              Select your current certifications or add custom ones.
            </Text>

            <View style={styles.inputGroup}>
              <View style={styles.chipsContainer}>
                {CERTIFICATIONS.map((cert) => {
                  const isSelected = formData.certificationsList.includes(cert);
                  return (
                    <TouchableOpacity
                      key={cert}
                      style={[
                        styles.chip,
                        isSelected && styles.chipSelected,
                      ]}
                      onPress={() => toggleCertification(cert)}
                    >
                      {isSelected && (
                        <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                      )}
                      <Text
                        style={[
                          styles.chipText,
                          isSelected && styles.chipTextSelected,
                        ]}
                      >
                        {cert}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.addCertRow}>
              <TextInput
                style={styles.addCertInput}
                placeholder="Add custom certification..."
                placeholderTextColor={colors.mutedForeground}
                value={newCertification}
                onChangeText={setNewCertification}
                onSubmitEditing={addCustomCertification}
              />
              <TouchableOpacity style={styles.addButton} onPress={addCustomCertification}>
                <Ionicons name="add" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Upload Certification Document</Text>
              <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
                <Ionicons
                  name={formData.uploadedCertification ? 'document-text' : 'cloud-upload'}
                  size={24}
                  color={formData.uploadedCertification ? '#10B981' : '#0066FF'}
                />
                <Text style={styles.uploadText}>
                  {formData.uploadedCertification || 'Tap to upload (PDF, JPG, PNG)'}
                </Text>
                {formData.uploadedCertification && (
                  <Ionicons name="checkmark-circle" size={20} color="#10B981" />
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            <View style={styles.inputGroup}>
              <Text style={styles.label}>What matters most to you?</Text>
              <Text style={styles.sublabel}>Select all that apply</Text>
              <View style={styles.chipsContainer}>
                {WHAT_MATTERS.map((item) => {
                  const isSelected = formData.whatMatters.includes(item);
                  return (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.chip,
                        isSelected && styles.chipSelected,
                      ]}
                      onPress={() => toggleWhatMatters(item)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isSelected && styles.chipTextSelected,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.confirmationRow}
              onPress={() => setFormData(prev => ({
                ...prev,
                confirmationChecked: !prev.confirmationChecked,
              }))}
            >
              <View
                style={[
                  styles.checkbox,
                  formData.confirmationChecked && styles.checkboxChecked,
                ]}
              >
                {formData.confirmationChecked && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </View>
              <Text style={styles.confirmationText}>
                I confirm that all information provided is accurate and I agree to the terms of service and privacy policy.
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
            <Text style={styles.backBtnText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.finishBtn,
              (!formData.confirmationChecked || isSubmitting) && styles.finishBtnDisabled,
            ]}
            onPress={handleFinish}
            disabled={!formData.confirmationChecked || isSubmitting}
          >
            <Text style={styles.finishBtnText}>
              {isSubmitting ? 'Saving...' : 'Finish'}
            </Text>
            <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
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
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  sublabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginBottom: spacing.sm,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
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
  addCertRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  addCertInput: {
    flex: 1,
    height: 50,
    backgroundColor: '#F8FAFC',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    fontSize: fontSize.md,
    color: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.lg,
    backgroundColor: '#0066FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: '#F8FAFC',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  uploadText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  confirmationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  confirmationText: {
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
  finishBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#10B981',
    gap: spacing.xs,
  },
  finishBtnDisabled: {
    backgroundColor: '#9CA3AF',
  },
  finishBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

