import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { Course } from '../data/coursesData';
import { mockUser } from '../data/mockData';

interface GrowSkillFormScreenProps {
  course: Course;
  onBack: () => void;
  onSubmit: () => void;
}

export default function GrowSkillFormScreen({ course, onBack, onSubmit }: GrowSkillFormScreenProps) {
  const [formData, setFormData] = useState({
    firstName: mockUser.name.split(' ')[0] || '',
    lastName: mockUser.name.split(' ')[1] || '',
    phone: mockUser.phone || '',
    email: mockUser.email || '',
    state: mockUser.location?.split(', ')[1] || '',
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, boolean> = {};
    if (!formData.firstName.trim()) newErrors.firstName = true;
    if (!formData.lastName.trim()) newErrors.lastName = true;
    if (!formData.email.trim()) newErrors.email = true;
    if (!formData.phone.trim()) newErrors.phone = true;
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      Alert.alert(
        'Enrollment Submitted!',
        `Your interest in "${course.name}" has been submitted. We'll contact you shortly with next steps.`,
        [{ text: 'OK', onPress: onSubmit }]
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="close" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enroll in Course</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Course Info Card */}
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.courseInfoCard}
        >
          <Text style={styles.courseProvider}>{course.provider}</Text>
          <Text style={styles.courseName}>{course.name}</Text>
          <View style={styles.courseMeta}>
            <View style={styles.courseMetaItem}>
              <Ionicons name="time-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.courseMetaText}>{course.duration}</Text>
            </View>
            <View style={styles.courseMetaItem}>
              <Ionicons name="laptop-outline" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.courseMetaText}>{course.modality}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Form Card */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Your Information</Text>
          <Text style={styles.formSubtitle}>
            Please verify your details below to express interest in this course.
          </Text>

          <View style={styles.formRow}>
            <View style={styles.formFieldHalf}>
              <Text style={styles.label}>First Name *</Text>
              <TextInput
                style={[styles.input, errors.firstName && styles.inputError]}
                placeholder="John"
                placeholderTextColor={colors.mutedForeground}
                value={formData.firstName}
                onChangeText={(v) => updateField('firstName', v)}
              />
            </View>
            <View style={styles.formFieldHalf}>
              <Text style={styles.label}>Last Name *</Text>
              <TextInput
                style={[styles.input, errors.lastName && styles.inputError]}
                placeholder="Doe"
                placeholderTextColor={colors.mutedForeground}
                value={formData.lastName}
                onChangeText={(v) => updateField('lastName', v)}
              />
            </View>
          </View>

          <View style={styles.formField}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="john@example.com"
              placeholderTextColor={colors.mutedForeground}
              value={formData.email}
              onChangeText={(v) => updateField('email', v)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={[styles.input, errors.phone && styles.inputError]}
              placeholder="(555) 123-4567"
              placeholderTextColor={colors.mutedForeground}
              value={formData.phone}
              onChangeText={(v) => updateField('phone', v)}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.label}>State/Region</Text>
            <TextInput
              style={styles.input}
              placeholder="NY"
              placeholderTextColor={colors.mutedForeground}
              value={formData.state}
              onChangeText={(v) => updateField('state', v)}
            />
          </View>

          {/* Disclaimer */}
          <View style={styles.disclaimer}>
            <Ionicons name="information-circle-outline" size={18} color={colors.mutedForeground} />
            <Text style={styles.disclaimerText}>
              Submitting this form expresses your interest and does not guarantee enrollment. 
              A representative will contact you with next steps.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.cancelButton} onPress={onBack}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <LinearGradient
            colors={['#6366F1', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitGradient}
          >
            <Text style={styles.submitText}>Submit</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </LinearGradient>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: 100,
  },
  courseInfoCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  courseProvider: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
  },
  courseName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  courseMeta: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  courseMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  courseMetaText: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.8)',
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  formTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  formSubtitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.lg,
  },
  formRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  formFieldHalf: {
    flex: 1,
  },
  formField: {
    marginBottom: spacing.md,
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
  inputError: {
    borderColor: colors.destructive,
  },
  disclaimer: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  disclaimerText: {
    flex: 1,
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    lineHeight: 18,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelText: {
    fontSize: fontSize.base,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  submitButton: {
    flex: 2,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  submitText: {
    fontSize: fontSize.base,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});


