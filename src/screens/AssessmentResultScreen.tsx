import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { useAssessment } from '../context/AssessmentContext';
import { getRelatedJobs, RelatedJob } from '../data/relatedJobsData';

interface AssessmentResultScreenProps {
  onBackToHome: () => void;
  onViewJobs: () => void;
}

export default function AssessmentResultScreen({
  onBackToHome,
  onViewJobs,
}: AssessmentResultScreenProps) {
  const { state } = useAssessment();
  const result = state.result;
  
  // Get related jobs based on the career result
  const relatedJobs = result ? getRelatedJobs(result.id) : [];

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const celebrateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animations
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(celebrateAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!result) {
    return (
      <View style={styles.container}>
        <Text>Loading results...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Celebration */}
        <Animated.View
          style={[
            styles.headerContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={['#0052CC', '#0066FF', '#00BFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerGradient}
          >
            {/* Decorative elements */}
            <View style={[styles.decorCircle, styles.decorCircle1]} />
            <View style={[styles.decorCircle, styles.decorCircle2]} />

            <Animated.View
              style={[
                styles.celebrateIcon,
                {
                  opacity: celebrateAnim,
                  transform: [
                    {
                      scale: celebrateAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Ionicons name="trophy" size={40} color="#FFD700" />
            </Animated.View>

            <Text style={styles.headerTitle}>
              Here Are Your Personalized{'\n'}Career Insights!
            </Text>
            <Text style={styles.headerSubtitle}>{result.title}</Text>
          </LinearGradient>
        </Animated.View>

        {/* Description */}
        <Animated.View
          style={[
            styles.descriptionCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.descriptionText}>{result.description}</Text>
        </Animated.View>

        {/* Top Strengths */}
        <Animated.View
          style={[
            styles.sectionCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="star" size={20} color={colors.primary} />
            </View>
            <Text style={styles.sectionTitle}>Your Top Strengths</Text>
          </View>
          <View style={styles.bulletList}>
            {result.strengths.map((strength, index) => (
              <View key={index} style={styles.bulletItem}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{strength}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Career Priorities */}
        <Animated.View
          style={[
            styles.sectionCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="flag" size={20} color={colors.primary} />
            </View>
            <Text style={styles.sectionTitle}>Your Career Priorities</Text>
          </View>
          <View style={styles.bulletList}>
            {result.priorities.map((priority, index) => (
              <View key={index} style={styles.bulletItem}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{priority}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Recommended Role Card */}
        <Animated.View
          style={[
            styles.roleCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={['#0066FF', '#0099FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.roleCardGradient}
          >
            <View style={styles.roleCardHeader}>
              <View style={styles.roleIconContainer}>
                <Ionicons name="briefcase" size={24} color="#FFFFFF" />
              </View>
              <View style={styles.roleCardBadge}>
                <Ionicons name="sparkles" size={12} color="#FFD700" />
                <Text style={styles.roleCardBadgeText}>Top Match</Text>
              </View>
            </View>

            <Text style={styles.roleSuggestionLabel}>
              Top Career Suggestion For You
            </Text>
            <Text style={styles.roleTitle}>{result.recommendedRole.title}</Text>
            <Text style={styles.roleDescription}>
              {result.recommendedRole.description}
            </Text>

            <View style={styles.roleTags}>
              <View style={styles.roleTag}>
                <Ionicons name="cash-outline" size={14} color="#FFFFFF" />
                <Text style={styles.roleTagText}>
                  {result.recommendedRole.salary}
                </Text>
              </View>
              <View style={styles.roleTag}>
                <Ionicons name="ribbon-outline" size={14} color="#FFFFFF" />
                <Text style={styles.roleTagText}>
                  {result.recommendedRole.certification}
                </Text>
              </View>
              <View style={styles.roleTag}>
                <Ionicons name="trending-up-outline" size={14} color="#FFFFFF" />
                <Text style={styles.roleTagText}>
                  {result.recommendedRole.demandLevel} Demand
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Related Jobs Section */}
        <Animated.View
          style={[
            styles.relatedJobsSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.relatedJobsHeader}>
            <View style={styles.sectionIconContainer}>
              <Ionicons name="briefcase" size={20} color={colors.primary} />
            </View>
            <View style={styles.relatedJobsHeaderText}>
              <Text style={styles.sectionTitle}>Jobs For You</Text>
              <Text style={styles.relatedJobsSubtitle}>
                Based on your {result?.recommendedRole.title} profile
              </Text>
            </View>
          </View>

          {/* Job Cards */}
          {relatedJobs.slice(0, 4).map((job, index) => (
            <TouchableOpacity
              key={job.id}
              style={styles.jobCard}
              activeOpacity={0.7}
              onPress={onViewJobs}
            >
              <View style={styles.jobCardHeader}>
                <View style={styles.jobCardLeft}>
                  <View style={[
                    styles.companyLogo,
                    { backgroundColor: getCompanyColor(index) }
                  ]}>
                    <Text style={styles.companyLogoText}>
                      {job.company.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.jobCardInfo}>
                    <Text style={styles.jobTitle} numberOfLines={1}>
                      {job.title}
                    </Text>
                    <Text style={styles.jobCompany} numberOfLines={1}>
                      {job.company}
                    </Text>
                  </View>
                </View>
                {job.isUrgent && (
                  <View style={styles.urgentBadge}>
                    <Ionicons name="flash" size={10} color="#EF4444" />
                    <Text style={styles.urgentText}>Urgent</Text>
                  </View>
                )}
                {job.isFeatured && !job.isUrgent && (
                  <View style={styles.featuredBadge}>
                    <Ionicons name="star" size={10} color="#F59E0B" />
                    <Text style={styles.featuredText}>Featured</Text>
                  </View>
                )}
              </View>

              <View style={styles.jobCardMeta}>
                <View style={styles.jobMetaItem}>
                  <Ionicons name="location-outline" size={14} color={colors.mutedForeground} />
                  <Text style={styles.jobMetaText}>{job.location}</Text>
                </View>
                <View style={styles.jobMetaItem}>
                  <Ionicons name="cash-outline" size={14} color={colors.mutedForeground} />
                  <Text style={styles.jobMetaText}>{job.salary}</Text>
                </View>
              </View>

              <View style={styles.jobCardFooter}>
                <View style={styles.jobTags}>
                  {job.tags.slice(0, 2).map((tag, tagIndex) => (
                    <View key={tagIndex} style={styles.jobTag}>
                      <Text style={styles.jobTagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
                <View style={styles.jobTypeBadge}>
                  <Text style={styles.jobTypeText}>{job.type}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {/* View All Jobs Link */}
          <TouchableOpacity
            style={styles.viewAllJobsBtn}
            onPress={onViewJobs}
            activeOpacity={0.7}
          >
            <Text style={styles.viewAllJobsText}>
              View All {relatedJobs.length}+ Matching Jobs
            </Text>
            <Ionicons name="arrow-forward" size={16} color={colors.primary} />
          </TouchableOpacity>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          style={[
            styles.actionsContainer,
            { opacity: fadeAnim },
          ]}
        >
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onViewJobs}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#0066FF', '#0099FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.primaryButtonGradient}
            >
              <Ionicons name="search" size={20} color="#FFFFFF" />
              <Text style={styles.primaryButtonText}>Browse All Jobs</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onBackToHome}
            activeOpacity={0.7}
          >
            <Text style={styles.secondaryButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// Helper function for company logo colors
function getCompanyColor(index: number): string {
  const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'];
  return colors[index % colors.length];
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  headerContainer: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  headerGradient: {
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  decorCircle1: {
    width: 150,
    height: 150,
    top: -50,
    right: -30,
  },
  decorCircle2: {
    width: 100,
    height: 100,
    bottom: -30,
    left: -20,
  },
  celebrateIcon: {
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: spacing.sm,
    lineHeight: 30,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  descriptionCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  descriptionText: {
    fontSize: fontSize.base,
    color: colors.foreground,
    lineHeight: 24,
    textAlign: 'center',
  },
  sectionCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  sectionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  bulletList: {
    gap: spacing.sm,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 8,
  },
  bulletText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.foreground,
    lineHeight: 22,
  },
  roleCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  roleCardGradient: {
    padding: spacing.xl,
  },
  roleCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  roleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleCardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  roleCardBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  roleSuggestionLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  roleDescription: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  roleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  roleTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  roleTagText: {
    fontSize: fontSize.xs,
    color: '#FFFFFF',
  },
  actionsContainer: {
    marginHorizontal: spacing.md,
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  primaryButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  primaryButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  secondaryButtonText: {
    fontSize: fontSize.base,
    color: colors.mutedForeground,
  },
  // Related Jobs Styles
  relatedJobsSection: {
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  relatedJobsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  relatedJobsHeaderText: {
    flex: 1,
  },
  relatedJobsSubtitle: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  jobCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.03)',
  },
  jobCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  jobCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
  },
  companyLogo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyLogoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  jobCardInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 2,
  },
  jobCompany: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  urgentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    gap: 4,
  },
  urgentText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#EF4444',
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    gap: 4,
  },
  featuredText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D97706',
  },
  jobCardMeta: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  jobMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobMetaText: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  jobCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  jobTags: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  jobTag: {
    backgroundColor: `${colors.primary}10`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  jobTagText: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.primary,
  },
  jobTypeBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  jobTypeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#0284C7',
  },
  viewAllJobsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.md,
    marginTop: spacing.xs,
  },
  viewAllJobsText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primary,
  },
});

