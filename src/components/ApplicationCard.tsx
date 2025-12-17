import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  location?: string;
  salary?: string;
  appliedAt: string;
  status: 'pending' | 'reviewing' | 'interview' | 'offered' | 'rejected';
  interviewDate?: string;
  logoColor?: string;
}

interface ApplicationCardProps {
  application: Application;
  onView?: (id: string) => void;
}

const statusConfig = {
  pending: { 
    label: 'Pending', 
    color: '#6B7280', 
    bg: '#F3F4F6',
    borderColor: '#9CA3AF',
    icon: 'time-outline' as const,
    step: 1,
  },
  reviewing: { 
    label: 'Under Review', 
    color: '#0066FF', 
    bg: '#EBF5FF',
    borderColor: '#0066FF',
    icon: 'eye-outline' as const,
    step: 2,
  },
  interview: { 
    label: 'Interview', 
    color: '#F59E0B', 
    bg: '#FEF3C7',
    borderColor: '#F59E0B',
    icon: 'videocam-outline' as const,
    step: 3,
  },
  offered: { 
    label: 'Offered', 
    color: '#10B981', 
    bg: '#D1FAE5',
    borderColor: '#10B981',
    icon: 'checkmark-circle-outline' as const,
    step: 4,
  },
  rejected: { 
    label: 'Not Selected', 
    color: '#EF4444', 
    bg: '#FEE2E2',
    borderColor: '#EF4444',
    icon: 'close-circle-outline' as const,
    step: 0,
  },
};

// Progress steps for application
const STEPS = ['Applied', 'Review', 'Interview', 'Offer'];

export default function ApplicationCard({ application, onView }: ApplicationCardProps) {
  const status = statusConfig[application.status];
  const logoColor = application.logoColor || '#0066FF';
  const companyInitial = application.company.charAt(0).toUpperCase();

  return (
    <TouchableOpacity
      style={[styles.container, { borderLeftColor: status.borderColor }]}
      onPress={() => onView?.(application.id)}
      activeOpacity={0.7}
    >
      {/* Header Row */}
      <View style={styles.header}>
        {/* Company Logo */}
        <View style={[styles.companyLogo, { backgroundColor: logoColor }]}>
          <Text style={styles.companyLogoText}>{companyInitial}</Text>
        </View>

        {/* Job Info */}
        <View style={styles.jobInfo}>
          <Text style={styles.jobTitle} numberOfLines={1}>{application.jobTitle}</Text>
          <Text style={styles.company} numberOfLines={1}>{application.company}</Text>
        </View>

        {/* Status Badge */}
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Ionicons name={status.icon} size={12} color={status.color} />
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>

      {/* Meta Info */}
      <View style={styles.metaRow}>
        {application.location && (
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={14} color={colors.mutedForeground} />
            <Text style={styles.metaText}>{application.location}</Text>
          </View>
        )}
        {application.salary && (
          <View style={styles.metaItem}>
            <Ionicons name="cash-outline" size={14} color={colors.mutedForeground} />
            <Text style={styles.metaText}>{application.salary}</Text>
          </View>
        )}
      </View>

      {/* Progress Tracker */}
      {application.status !== 'rejected' && (
        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            {STEPS.map((step, index) => {
              const isCompleted = index < status.step;
              const isCurrent = index === status.step - 1;
              return (
                <React.Fragment key={step}>
                  {/* Step Dot */}
                  <View style={styles.stepContainer}>
                    <View style={[
                      styles.stepDot,
                      isCompleted && styles.stepDotCompleted,
                      isCurrent && styles.stepDotCurrent,
                    ]}>
                      {isCompleted && (
                        <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                      )}
                      {isCurrent && !isCompleted && (
                        <View style={styles.stepDotInner} />
                      )}
                    </View>
                    <Text style={[
                      styles.stepLabel,
                      (isCompleted || isCurrent) && styles.stepLabelActive,
                    ]}>
                      {step}
                    </Text>
                  </View>
                  {/* Connector Line */}
                  {index < STEPS.length - 1 && (
                    <View style={[
                      styles.connector,
                      isCompleted && styles.connectorCompleted,
                    ]} />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.dateContainer}>
          <Ionicons name="calendar-outline" size={14} color={colors.mutedForeground} />
          <Text style={styles.dateText}>Applied {application.appliedAt}</Text>
        </View>

        {/* Interview Date if scheduled */}
        {application.status === 'interview' && application.interviewDate && (
          <View style={styles.interviewBadge}>
            <Ionicons name="videocam" size={12} color="#F59E0B" />
            <Text style={styles.interviewText}>{application.interviewDate}</Text>
          </View>
        )}

        {/* Action Arrow */}
        <View style={styles.arrowContainer}>
          <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  companyLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  companyLogoText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  jobInfo: {
    flex: 1,
    marginRight: spacing.sm,
  },
  jobTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 2,
  },
  company: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.md,
    paddingLeft: 56,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  progressContainer: {
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    marginBottom: spacing.sm,
  },
  progressTrack: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  stepContainer: {
    alignItems: 'center',
    width: 50,
  },
  stepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepDotCompleted: {
    backgroundColor: '#10B981',
  },
  stepDotCurrent: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#0066FF',
  },
  stepDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0066FF',
  },
  stepLabel: {
    fontSize: 10,
    color: '#94A3B8',
    textAlign: 'center',
  },
  stepLabelActive: {
    color: colors.foreground,
    fontWeight: '500',
  },
  connector: {
    flex: 1,
    height: 2,
    backgroundColor: '#E2E8F0',
    marginTop: 9,
    marginHorizontal: -8,
  },
  connectorCompleted: {
    backgroundColor: '#10B981',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  interviewBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    gap: 4,
  },
  interviewText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#D97706',
  },
  arrowContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
