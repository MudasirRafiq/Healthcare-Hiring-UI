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
import Logo from './Logo';

interface DashboardHomeProps {
  userName: string;
  stats: {
    openJobs: number;
    applications: number;
    interviews: number;
    companies: number;
  };
  onGrowSkills: () => void;
  onStartAssessment: () => void;
  onBrowseJobs: () => void;
  onViewApplications: () => void;
  onSchedule: () => void;
}

// Polished Progress Bar Component
const ProgressBar = ({ progress, color, secondaryColor }: { progress: number; color: string; secondaryColor?: string }) => (
  <View style={styles.progressBarContainer}>
    <LinearGradient
      colors={[color, secondaryColor || color]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.progressBarFill, { width: `${Math.min(progress, 100)}%` }]}
    />
  </View>
);

// Polished Feature Card Component
const FeatureCard = ({
  icon,
  iconColor,
  iconGradient,
  title,
  stage,
  stageNumber,
  description,
  stat1Label,
  stat1Value,
  stat2Label,
  stat2Value,
  progress1,
  progress2,
  buttonLabel,
  onPress,
  isComingSoon,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconGradient?: [string, string];
  title: string;
  stage: string;
  stageNumber: number;
  description: string;
  stat1Label: string;
  stat1Value: number | string;
  stat2Label: string;
  stat2Value: number | string;
  progress1: number;
  progress2: number;
  buttonLabel: string;
  onPress: () => void;
  isComingSoon?: boolean;
}) => (
  <View style={styles.featureCard}>
    {/* Stage indicator line */}
    <View style={[styles.stageIndicator, { backgroundColor: iconColor }]} />
    
    {isComingSoon && (
      <View style={styles.comingSoonBadge}>
        <Text style={styles.comingSoonText}>Coming Soon</Text>
      </View>
    )}
    
    <View style={styles.featureCardHeader}>
      <View style={styles.iconWrapper}>
        <LinearGradient
          colors={iconGradient || [iconColor + '20', iconColor + '10']}
          style={styles.featureIcon}
        >
          <Ionicons name={icon} size={18} color={iconColor} />
        </LinearGradient>
      </View>
      <View style={styles.featureCardTitleRow}>
        <Text style={styles.featureCardTitle}>{title}</Text>
        <View style={[styles.stageBadge, { backgroundColor: iconColor + '15' }]}>
          <Text style={[styles.stageBadgeText, { color: iconColor }]}>{stage}</Text>
        </View>
      </View>
    </View>
    
    <Text style={styles.featureCardDescription}>{description}</Text>
    
    <View style={styles.statsContainer}>
      <View style={styles.statRow}>
        <Text style={styles.statLabel}>{stat1Label}</Text>
        <Text style={[styles.statValue, { color: iconColor }]}>{stat1Value}</Text>
      </View>
      <ProgressBar progress={progress1} color={iconColor} secondaryColor={iconColor + 'CC'} />
      
      <View style={[styles.statRow, { marginTop: spacing.sm }]}>
        <Text style={styles.statLabel}>{stat2Label}</Text>
        <Text style={[styles.statValue, { color: iconColor }]}>{stat2Value}</Text>
      </View>
      <ProgressBar progress={progress2} color={iconColor} secondaryColor={iconColor + 'CC'} />
    </View>
    
    <TouchableOpacity
      style={[
        styles.featureButton,
        isComingSoon && styles.featureButtonDisabled,
        { borderColor: iconColor + '30' },
      ]}
      onPress={onPress}
      disabled={isComingSoon}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.featureButtonText,
        isComingSoon && styles.featureButtonTextDisabled,
        { color: iconColor },
      ]}>
        {buttonLabel}
      </Text>
      <Ionicons
        name="arrow-forward"
        size={14}
        color={isComingSoon ? colors.mutedForeground : iconColor}
      />
    </TouchableOpacity>
  </View>
);

export default function DashboardHome({
  userName,
  stats,
  onGrowSkills,
  onStartAssessment,
  onBrowseJobs,
  onViewApplications,
  onSchedule,
}: DashboardHomeProps) {
  const firstName = userName.split(' ')[0];
  
  // Animations for hero banner
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const orb1Anim = useRef(new Animated.Value(0)).current;
  const orb2Anim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // Shimmer animation
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();

    // Floating orb 1
    Animated.loop(
      Animated.sequence([
        Animated.timing(orb1Anim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }),
        Animated.timing(orb1Anim, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Floating orb 2
    Animated.loop(
      Animated.sequence([
        Animated.timing(orb2Anim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(orb2Anim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const shimmerTranslate = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-400, 600],
  });

  const orb1TranslateX = orb1Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30],
  });

  const orb1TranslateY = orb1Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const orb2TranslateX = orb2Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -25],
  });

  const orb2TranslateY = orb2Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 15],
  });

  return (
    <Animated.ScrollView 
      style={[styles.container, { opacity: fadeAnim }]} 
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Logo size="medium" variant="horizontal" />
        </View>
      </View>

      {/* Hero Banner with Animation */}
      <View style={styles.heroBannerWrapper}>
        <LinearGradient
          colors={['#0052CC', '#0066FF', '#0099FF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroBannerGradient}
        >
          {/* Animated floating orbs */}
          <Animated.View
            style={[
              styles.floatingOrb1,
              { transform: [{ translateX: orb1TranslateX }, { translateY: orb1TranslateY }] },
            ]}
          />
          <Animated.View
            style={[
              styles.floatingOrb2,
              { transform: [{ translateX: orb2TranslateX }, { translateY: orb2TranslateY }] },
            ]}
          />
          <Animated.View
            style={[
              styles.floatingOrb3,
              { transform: [{ translateX: orb2TranslateX }, { translateY: orb1TranslateY }] },
            ]}
          />

          {/* Shimmer effect */}
          <Animated.View
            style={[
              styles.shimmerEffect,
              { transform: [{ translateX: shimmerTranslate }] },
            ]}
          >
            <LinearGradient
              colors={['transparent', 'rgba(255,255,255,0.12)', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>

          <View style={styles.heroContentBlue}>
            <View style={styles.heroTextSection}>
              <Text style={styles.heroTitleBlue}>
                Complete Career{'\n'}
                <Text style={styles.heroTitleAccentBlue}>Value Stream.</Text>
              </Text>
              <Text style={styles.heroDescriptionBlue}>
                Transform your healthcare career from exploration to employment with AI-powered insights.
              </Text>
              <TouchableOpacity style={styles.heroButtonBlue} onPress={onBrowseJobs} activeOpacity={0.8}>
                <Text style={styles.heroButtonTextBlue}>Getting Started</Text>
                <View style={styles.heroButtonArrow}>
                  <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Hero Icons Grid */}
            <View style={styles.heroIconsSection}>
              <View style={styles.heroIconsGridBlue}>
                <View style={styles.heroIconItemBlue}>
                  <View style={styles.heroIconBoxBlue}>
                    <Ionicons name="compass" size={18} color="#0066FF" />
                  </View>
                  <Text style={styles.heroIconLabelBlue}>Assessment</Text>
                </View>
                <View style={styles.heroIconItemBlue}>
                  <View style={styles.heroIconBoxBlue}>
                    <Ionicons name="school" size={18} color="#0066FF" />
                  </View>
                  <Text style={styles.heroIconLabelBlue}>Skills</Text>
                </View>
                <View style={styles.heroIconItemBlue}>
                  <View style={styles.heroIconBoxBlue}>
                    <Ionicons name="briefcase" size={18} color="#0066FF" />
                  </View>
                  <Text style={styles.heroIconLabelBlue}>Apply</Text>
                </View>
                <View style={styles.heroIconItemBlue}>
                  <View style={styles.heroIconBoxBlue}>
                    <Ionicons name="calendar" size={18} color="#0066FF" />
                  </View>
                  <Text style={styles.heroIconLabelBlue}>Schedule</Text>
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Feature Cards Grid */}
      <View style={styles.cardsSection}>
        <View style={styles.cardsRow}>
          <FeatureCard
            icon="compass"
            iconColor="#0066FF"
            title="Career Assessment"
            stage="Stage 1"
            stageNumber={1}
            description="Discover your ideal career path"
            stat1Label="Assessment Progress"
            stat1Value="75%"
            stat2Label="Career Matches"
            stat2Value="8"
            progress1={75}
            progress2={80}
            buttonLabel="Start"
            onPress={onStartAssessment}
          />
          <FeatureCard
            icon="school"
            iconColor="#0066FF"
            title="Grow Skills"
            stage="Stage 2"
            stageNumber={2}
            description="Courses & certifications"
            stat1Label="Courses Available"
            stat1Value="10"
            stat2Label="Skills to Develop"
            stat2Value="5"
            progress1={60}
            progress2={50}
            buttonLabel="Browse"
            onPress={onGrowSkills}
          />
        </View>

        <View style={styles.cardsRow}>
          <FeatureCard
            icon="briefcase"
            iconColor="#0066FF"
            title="Apply"
            stage="Stage 3"
            stageNumber={3}
            description="Job search & applications"
            stat1Label="Open Positions"
            stat1Value={stats.openJobs}
            stat2Label="Applications Sent"
            stat2Value={stats.applications}
            progress1={100}
            progress2={(stats.applications / 10) * 100}
            buttonLabel="Find Jobs"
            onPress={onBrowseJobs}
          />
          <FeatureCard
            icon="people"
            iconColor="#0066FF"
            title="Find My Preceptor"
            stage="Stage 4"
            stageNumber={4}
            description="Book mentoring sessions"
            stat1Label="Upcoming Sessions"
            stat1Value={stats.interviews}
            stat2Label="Sessions Booked"
            stat2Value="2"
            progress1={(stats.interviews / 5) * 100}
            progress2={40}
            buttonLabel="View"
            onPress={onSchedule}
          />
        </View>
      </View>

      {/* Quick Stats Footer */}
      <View style={styles.quickStatsWrapper}>
        <View style={styles.quickStats}>
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>{stats.openJobs}+</Text>
            <Text style={styles.quickStatLabel}>Open Jobs</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>{stats.companies}</Text>
            <Text style={styles.quickStatLabel}>Companies</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>6</Text>
            <Text style={styles.quickStatLabel}>Preceptors</Text>
          </View>
          <View style={styles.quickStatDivider} />
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>10</Text>
            <Text style={styles.quickStatLabel}>Courses</Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomPadding} />
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  heroBannerWrapper: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  heroBannerGradient: {
    position: 'relative',
    overflow: 'hidden',
  },
  floatingOrb1: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -40,
    right: -30,
  },
  floatingOrb2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    left: 10,
  },
  floatingOrb3: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: 70,
    right: 80,
  },
  shimmerEffect: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 200,
    zIndex: 1,
  },
  heroContentBlue: {
    flexDirection: 'row',
    padding: spacing.xl,
    paddingVertical: spacing.xl + 4,
    position: 'relative',
    zIndex: 2,
  },
  heroTextSection: {
    flex: 1,
    paddingRight: spacing.lg,
  },
  heroTitleBlue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 32,
    marginBottom: spacing.sm,
    letterSpacing: -0.5,
  },
  heroTitleAccentBlue: {
    color: '#A5D8FF',
  },
  heroDescriptionBlue: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  heroButtonBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingVertical: spacing.sm + 2,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    borderRadius: 25,
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  heroButtonTextBlue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0066FF',
  },
  heroButtonArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#0066FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIconsSection: {
    justifyContent: 'center',
    paddingLeft: spacing.md,
  },
  heroIconsGridBlue: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 130,
    gap: spacing.sm,
    justifyContent: 'center',
  },
  heroIconItemBlue: {
    alignItems: 'center',
    width: 56,
  },
  heroIconBoxBlue: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  heroIconLabelBlue: {
    fontSize: 9,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  cardsSection: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: spacing.md,
    paddingTop: spacing.md + 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  stageIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  comingSoonBadge: {
    position: 'absolute',
    top: spacing.sm + 3,
    right: spacing.sm,
    backgroundColor: '#FEF3C7',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: 10,
    zIndex: 10,
  },
  comingSoonText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#D97706',
  },
  featureCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm + 2,
  },
  iconWrapper: {
    marginRight: spacing.sm,
  },
  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureCardTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  featureCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    letterSpacing: -0.2,
  },
  stageBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  stageBadgeText: {
    fontSize: 9,
    fontWeight: '600',
  },
  featureCardDescription: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: spacing.md,
    lineHeight: 16,
  },
  statsContainer: {
    marginBottom: spacing.md,
    backgroundColor: '#F9FAFB',
    padding: spacing.sm + 2,
    borderRadius: 10,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 10,
    color: '#6B7280',
  },
  statValue: {
    fontSize: 11,
    fontWeight: '700',
  },
  progressBarContainer: {
    height: 5,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  featureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 2,
    borderRadius: 10,
    backgroundColor: '#FAFBFC',
    borderWidth: 1.5,
    gap: spacing.xs,
  },
  featureButtonDisabled: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E5E7EB',
  },
  featureButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  featureButtonTextDisabled: {
    color: colors.mutedForeground,
  },
  quickStatsWrapper: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  quickStats: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  quickStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  quickStatValue: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: '#0066FF',
  },
  quickStatLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 3,
    fontWeight: '500',
  },
  quickStatDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E5E7EB',
  },
  bottomPadding: {
    height: 100,
  },
});
