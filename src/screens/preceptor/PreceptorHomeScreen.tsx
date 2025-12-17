import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { 
  mockPreceptorJobs, 
  mockCandidates, 
  PreceptorJob, 
  Candidate 
} from '../../data/preceptorData';

interface Props {
  onViewAllJobs: () => void;
  onViewCandidate: (candidate: Candidate) => void;
  onCreateJob: () => void;
  onScheduleInterview: (candidate: Candidate) => void;
}

export default function PreceptorHomeScreen({
  onViewAllJobs,
  onViewCandidate,
  onCreateJob,
  onScheduleInterview,
}: Props) {
  const [selectedJob, setSelectedJob] = useState<PreceptorJob | null>(mockPreceptorJobs[0]);

  const matchingCandidates = mockCandidates.filter(c => c.status === 'new' || c.status === 'reviewing');

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0066FF', '#0052CC']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.headerTitle}>Recruiter Dashboard</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockPreceptorJobs.length}</Text>
            <Text style={styles.statLabel}>Active Jobs</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockCandidates.length}</Text>
            <Text style={styles.statLabel}>Candidates</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Interviews</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Your Job Postings Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Job Postings</Text>
            <TouchableOpacity onPress={onViewAllJobs}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.jobsScrollContent}
          >
            {mockPreceptorJobs.map((job) => (
              <TouchableOpacity
                key={job.id}
                style={[
                  styles.jobCard,
                  selectedJob?.id === job.id && styles.jobCardSelected,
                ]}
                onPress={() => setSelectedJob(job)}
              >
                {job.urgency === 'urgent' && (
                  <View style={styles.urgentBadge}>
                    <Text style={styles.urgentText}>Urgent</Text>
                  </View>
                )}
                <Text style={styles.jobTitle}>{job.title}</Text>
                <View style={styles.jobMeta}>
                  <Ionicons name="location-outline" size={14} color={colors.mutedForeground} />
                  <Text style={styles.jobLocation}>{job.location}</Text>
                </View>
                <View style={styles.jobStats}>
                  <View style={styles.jobStatItem}>
                    <Ionicons name="people-outline" size={14} color="#0066FF" />
                    <Text style={styles.jobStatText}>{job.applicantsCount} applicants</Text>
                  </View>
                  <Text style={styles.jobPosted}>{job.postedAt}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Matching Candidates Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Candidates Matching Your Criteria</Text>
          </View>

          {matchingCandidates.map((candidate) => (
            <TouchableOpacity
              key={candidate.id}
              style={styles.candidateCard}
              onPress={() => onViewCandidate(candidate)}
            >
              <View style={styles.candidateLeft}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{candidate.initials}</Text>
                </View>
                <View style={styles.candidateInfo}>
                  <Text style={styles.candidateName}>
                    {candidate.firstName} {candidate.lastName}
                  </Text>
                  <Text style={styles.candidateRole}>{candidate.role}</Text>
                  <View style={styles.candidateTags}>
                    {candidate.certifications.slice(0, 2).map((cert) => (
                      <View key={cert} style={styles.tag}>
                        <Text style={styles.tagText}>{cert}</Text>
                      </View>
                    ))}
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>{candidate.yearsOfExperience}</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.candidateRight}>
                <View style={styles.matchBadge}>
                  <Text style={styles.matchText}>{candidate.matchScore}%</Text>
                </View>
                <TouchableOpacity 
                  style={styles.connectBtn}
                  onPress={() => onScheduleInterview(candidate)}
                >
                  <Text style={styles.connectBtnText}>Connect</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={onCreateJob}>
        <LinearGradient
          colors={['#0066FF', '#0052CC']}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  headerTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  notificationBtn: {
    position: 'relative',
    padding: spacing.xs,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: spacing.sm,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  seeAllText: {
    fontSize: fontSize.sm,
    color: '#0066FF',
    fontWeight: '500',
  },
  jobsScrollContent: {
    gap: spacing.md,
  },
  jobCard: {
    width: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  jobCardSelected: {
    borderColor: '#0066FF',
    backgroundColor: '#F0F7FF',
  },
  urgentBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: '#FEE2E2',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  urgentText: {
    fontSize: fontSize.xs,
    color: '#EF4444',
    fontWeight: '500',
  },
  jobTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  jobMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: spacing.sm,
  },
  jobLocation: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  jobStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobStatText: {
    fontSize: fontSize.xs,
    color: '#0066FF',
    fontWeight: '500',
  },
  jobPosted: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  candidateCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  candidateLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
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
    marginBottom: spacing.xs,
  },
  candidateTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  tagText: {
    fontSize: 10,
    color: '#0066FF',
    fontWeight: '500',
  },
  candidateRight: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  matchBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  matchText: {
    fontSize: fontSize.xs,
    color: '#16A34A',
    fontWeight: '600',
  },
  connectBtn: {
    backgroundColor: '#0066FF',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  connectBtnText: {
    fontSize: fontSize.sm,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    borderRadius: 28,
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});


