import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { 
  coursesData, 
  currentPositions, 
  futurePositions, 
  getRecommendedCourses,
  Course, 
  CareerPosition 
} from '../data/coursesData';

type FlowStep = 'main' | 'current' | 'future' | 'recommended';

interface GrowSkillsScreenProps {
  onBack: () => void;
  onEnroll: (course: Course) => void;
}

export default function GrowSkillsScreen({ onBack, onEnroll }: GrowSkillsScreenProps) {
  const [step, setStep] = useState<FlowStep>('main');
  const [currentPosition, setCurrentPosition] = useState<CareerPosition | null>(null);
  const [futurePosition, setFuturePosition] = useState<CareerPosition | null>(null);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSelectCurrent = (position: CareerPosition) => {
    setCurrentPosition(position);
  };

  const handleSelectFuture = (position: CareerPosition) => {
    setFuturePosition(position);
  };

  const handleContinueToFuture = () => {
    if (currentPosition) {
      setStep('future');
    }
  };

  const handleContinueToCourses = () => {
    if (currentPosition && futurePosition) {
      const courses = getRecommendedCourses(currentPosition.id, futurePosition.id);
      setRecommendedCourses(courses);
      setStep('recommended');
    }
  };

  const handleBackToStep = (targetStep: FlowStep) => {
    setStep(targetStep);
  };

  // Course categories for filtering
  const courseCategories = [
    { id: 'all', label: 'All' },
    { id: 'nursing', label: 'Nursing' },
    { id: 'clinical', label: 'Clinical' },
    { id: 'laboratory', label: 'Lab' },
    { id: 'emergency', label: 'Emergency' },
    { id: 'admin', label: 'Admin' },
  ];

  // Filter courses
  const getFilteredCourses = () => {
    let filtered = [...coursesData];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (course) =>
          course.name.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.skills.some((skill) => skill.toLowerCase().includes(query))
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((course) => {
        const categoryMap: Record<string, string[]> = {
          nursing: ['cna', 'lpn', 'rn', 'nurse_practitioner'],
          clinical: ['ma', 'surgical_tech'],
          laboratory: ['phlebotomist'],
          emergency: ['emt'],
          admin: ['healthcare_admin'],
        };
        return course.targetPositions.some((pos) =>
          categoryMap[selectedCategory]?.includes(pos)
        );
      });
    }
    
    return filtered;
  };

  // Render course card (reusable)
  const renderCourseCard = (course: Course, showMatch: boolean = false) => (
    <View key={course.id} style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <View style={styles.providerBadge}>
          <Ionicons name="school" size={12} color="#6366F1" />
          <Text style={styles.providerText}>{course.provider}</Text>
        </View>
        {showMatch && course.matchPercent > 0 ? (
          <View style={styles.matchBadge}>
            <Text style={styles.matchText}>{course.matchPercent}% Match</Text>
          </View>
        ) : (
          <View style={styles.modalityBadge}>
            <Text style={styles.modalityText}>{course.modality}</Text>
          </View>
        )}
      </View>

      <Text style={styles.courseName}>{course.name}</Text>
      <Text style={styles.courseDescription} numberOfLines={2}>
        {course.description}
      </Text>

      <View style={styles.courseMeta}>
        <View style={styles.courseMetaItem}>
          <Ionicons name="time-outline" size={14} color={colors.primary} />
          <Text style={styles.courseMetaText}>{course.duration}</Text>
        </View>
        <View style={styles.courseMetaItem}>
          <Ionicons name="pricetag-outline" size={14} color={colors.primary} />
          <Text style={styles.courseMetaText}>{course.price}</Text>
        </View>
      </View>

      {/* Skills */}
      <View style={styles.skillsContainer}>
        {course.skills.slice(0, 3).map((skill, index) => (
          <View key={index} style={styles.skillTag}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
        {course.skills.length > 3 && (
          <View style={styles.skillTagMore}>
            <Text style={styles.skillTextMore}>+{course.skills.length - 3}</Text>
          </View>
        )}
      </View>

      <View style={styles.courseActions}>
        <TouchableOpacity style={styles.learnMoreButton}>
          <Text style={styles.learnMoreText}>Details</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.enrollButton}
          onPress={() => onEnroll(course)}
        >
          <LinearGradient
            colors={['#6366F1', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.enrollGradient}
          >
            <Text style={styles.enrollText}>Enroll</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Main screen - Show all courses with personalized recommendations card
  if (step === 'main') {
    const filteredCourses = getFilteredCourses();
    
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Grow Skills</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={colors.mutedForeground} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search courses..."
              placeholderTextColor={colors.mutedForeground}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={colors.mutedForeground} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Category Chips */}
        <View style={styles.categoryContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
            {courseCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.id && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === category.id && styles.categoryChipTextActive,
                  ]}
                >
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {/* Personalized Recommendations Card */}
          <TouchableOpacity
            style={styles.recommendCard}
            onPress={() => setStep('current')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#0066FF', '#0099FF', '#00BFFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.recommendGradient}
            >
              <View style={styles.recommendContent}>
                <View style={styles.recommendIcon}>
                  <Ionicons name="compass" size={24} color="#FFFFFF" />
                </View>
                <View style={styles.recommendTextContainer}>
                  <Text style={styles.recommendTitle}>Get Personalized Picks</Text>
                  <Text style={styles.recommendSubtitle}>
                    Tell us your goals for tailored course recommendations
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Results Count */}
          <Text style={styles.resultsCount}>
            {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} available
          </Text>

          {/* Empty State */}
          {filteredCourses.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="school-outline" size={48} color={colors.muted} />
              <Text style={styles.emptyText}>No courses match your search.</Text>
              <TouchableOpacity
                style={styles.changeButton}
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                <Text style={styles.changeButtonText}>Clear Filters</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* All Course Cards */}
          {filteredCourses.map((course) => renderCourseCard(course, false))}
        </ScrollView>
      </View>
    );
  }

  // Step 1: Select Current Position
  if (step === 'current') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setStep('main')} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your Current Role</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressSteps}>
            <View style={[styles.progressStep, styles.progressStepActive]}>
              <Text style={styles.progressStepText}>1</Text>
            </View>
            <View style={styles.progressLine} />
            <View style={styles.progressStep}>
              <Text style={styles.progressStepTextInactive}>2</Text>
            </View>
          </View>
          <Text style={styles.progressLabel}>Where are you now?</Text>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {/* Position Options */}
          <View style={styles.optionsSection}>
            {currentPositions.map((position) => (
              <TouchableOpacity
                key={position.id}
                style={[
                  styles.optionCard,
                  currentPosition?.id === position.id && styles.optionCardSelected,
                ]}
                onPress={() => handleSelectCurrent(position)}
                activeOpacity={0.7}
              >
                <View style={styles.optionRadio}>
                  {currentPosition?.id === position.id && (
                    <View style={styles.optionRadioInner} />
                  )}
                </View>
                <View style={styles.optionContent}>
                  <Text style={[
                    styles.optionTitle,
                    currentPosition?.id === position.id && styles.optionTitleSelected,
                  ]}>
                    {position.title}
                  </Text>
                  <Text style={styles.optionDescription}>{position.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !currentPosition && styles.continueButtonDisabled,
            ]}
            onPress={handleContinueToFuture}
            disabled={!currentPosition}
          >
            <LinearGradient
              colors={currentPosition ? ['#6366F1', '#8B5CF6'] : ['#CCCCCC', '#BBBBBB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}
            >
              <Text style={styles.continueText}>Next: Choose Your Goal</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Step 2: Select Future Position
  if (step === 'future') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => handleBackToStep('current')} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your Career Goal</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressSteps}>
            <View style={[styles.progressStep, styles.progressStepCompleted]}>
              <Ionicons name="checkmark" size={14} color="#FFFFFF" />
            </View>
            <View style={[styles.progressLine, styles.progressLineCompleted]} />
            <View style={[styles.progressStep, styles.progressStepActive]}>
              <Text style={styles.progressStepText}>2</Text>
            </View>
          </View>
          <Text style={styles.progressLabel}>Where do you want to be?</Text>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {/* Current Selection Summary */}
          <View style={styles.selectionSummary}>
            <Ionicons name="location" size={16} color={colors.primary} />
            <Text style={styles.selectionText}>
              Current: <Text style={styles.selectionBold}>{currentPosition?.title}</Text>
            </Text>
          </View>

          {/* Position Options */}
          <View style={styles.optionsSection}>
            {futurePositions
              .filter((p) => p.id !== currentPosition?.id)
              .map((position) => (
              <TouchableOpacity
                key={position.id}
                style={[
                  styles.optionCard,
                  futurePosition?.id === position.id && styles.optionCardSelectedBlue,
                ]}
                onPress={() => handleSelectFuture(position)}
                activeOpacity={0.7}
              >
                <View style={[
                  styles.optionRadio,
                  futurePosition?.id === position.id && styles.optionRadioBlue,
                ]}>
                  {futurePosition?.id === position.id && (
                    <View style={styles.optionRadioInnerBlue} />
                  )}
                </View>
                <View style={styles.optionContent}>
                  <Text style={[
                    styles.optionTitle,
                    futurePosition?.id === position.id && styles.optionTitleSelectedBlue,
                  ]}>
                    {position.title}
                  </Text>
                  <Text style={styles.optionDescription}>{position.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !futurePosition && styles.continueButtonDisabled,
            ]}
            onPress={handleContinueToCourses}
            disabled={!futurePosition}
          >
            <LinearGradient
              colors={futurePosition ? ['#0066FF', '#0099FF'] : ['#CCCCCC', '#BBBBBB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}
            >
              <Text style={styles.continueText}>See My Recommendations</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Recommended Courses (personalized results)
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setStep('main')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recommended For You</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Path Summary */}
        <View style={styles.pathSummary}>
          <View style={styles.pathItem}>
            <View style={styles.pathDot} />
            <View style={styles.pathContent}>
              <Text style={styles.pathLabel}>Now</Text>
              <Text style={styles.pathTitle}>{currentPosition?.title}</Text>
            </View>
          </View>
          <View style={styles.pathArrow}>
            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
          </View>
          <View style={styles.pathItem}>
            <View style={[styles.pathDot, styles.pathDotGoal]} />
            <View style={styles.pathContent}>
              <Text style={styles.pathLabel}>Goal</Text>
              <Text style={styles.pathTitle}>{futurePosition?.title}</Text>
            </View>
          </View>
        </View>

        {/* Courses Section */}
        <Text style={styles.sectionTitle}>
          {recommendedCourses.length > 0 
            ? `${recommendedCourses.length} Course${recommendedCourses.length > 1 ? 's' : ''} Matched`
            : 'No Matching Courses'}
        </Text>

        {recommendedCourses.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="school-outline" size={48} color={colors.muted} />
            <Text style={styles.emptyText}>
              No direct courses available for this path. Try a different goal.
            </Text>
            <TouchableOpacity 
              style={styles.changeButton}
              onPress={() => handleBackToStep('future')}
            >
              <Text style={styles.changeButtonText}>Change Goal</Text>
            </TouchableOpacity>
          </View>
        )}

        {recommendedCourses.map((course) => renderCourseCard(course, true))}

        {/* Browse all button */}
        {recommendedCourses.length > 0 && (
          <TouchableOpacity 
            style={styles.browseAllButton}
            onPress={() => setStep('main')}
          >
            <Text style={styles.browseAllText}>Browse All Courses</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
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
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.foreground,
    paddingVertical: 4,
  },
  categoryContainer: {
    backgroundColor: colors.card,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoryScroll: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  categoryChip: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryChipText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: 100,
  },
  recommendCard: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  recommendGradient: {
    padding: spacing.md,
  },
  recommendContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  recommendIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recommendTextContainer: {
    flex: 1,
  },
  recommendTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  recommendSubtitle: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.9)',
  },
  resultsCount: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  changeButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  changeButtonText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '500',
  },
  courseCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  providerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366F115',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
    gap: spacing.xs,
  },
  providerText: {
    fontSize: fontSize.xs,
    color: '#6366F1',
    fontWeight: '500',
  },
  matchBadge: {
    backgroundColor: '#10B981',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
  },
  matchText: {
    fontSize: fontSize.xs,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalityBadge: {
    backgroundColor: '#10B98115',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  modalityText: {
    fontSize: fontSize.xs,
    color: '#10B981',
    fontWeight: '500',
  },
  courseName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  courseDescription: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  courseMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  courseMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  courseMetaText: {
    fontSize: fontSize.xs,
    color: colors.foreground,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  skillTag: {
    backgroundColor: colors.background,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  skillText: {
    fontSize: 11,
    color: colors.foreground,
  },
  skillTagMore: {
    backgroundColor: colors.muted,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  skillTextMore: {
    fontSize: 11,
    color: colors.mutedForeground,
  },
  courseActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  learnMoreButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  learnMoreText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  enrollButton: {
    flex: 1,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  enrollGradient: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  enrollText: {
    fontSize: fontSize.sm,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  progressContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    alignItems: 'center',
  },
  progressSteps: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  progressStep: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressStepActive: {
    backgroundColor: '#6366F1',
  },
  progressStepCompleted: {
    backgroundColor: '#10B981',
  },
  progressStepText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressStepTextInactive: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.mutedForeground,
  },
  progressLine: {
    width: 60,
    height: 2,
    backgroundColor: colors.border,
  },
  progressLineCompleted: {
    backgroundColor: '#10B981',
  },
  progressLabel: {
    fontSize: fontSize.sm,
    color: colors.foreground,
    fontWeight: '500',
  },
  selectionSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.primary}10`,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  selectionText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  selectionBold: {
    fontWeight: '600',
  },
  optionsSection: {
    gap: spacing.sm,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    gap: spacing.md,
  },
  optionCardSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#6366F108',
  },
  optionCardSelectedBlue: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}08`,
  },
  optionRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionRadioBlue: {
    borderColor: colors.primary,
  },
  optionRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#6366F1',
  },
  optionRadioInnerBlue: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: 2,
  },
  optionTitleSelected: {
    color: '#6366F1',
  },
  optionTitleSelectedBlue: {
    color: colors.primary,
  },
  optionDescription: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  continueButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  continueButtonDisabled: {
    opacity: 0.7,
  },
  continueGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  continueText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  pathSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  pathItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  pathDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#6366F1',
  },
  pathDotGoal: {
    backgroundColor: '#10B981',
  },
  pathContent: {
    flex: 1,
  },
  pathLabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  pathTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.foreground,
  },
  pathArrow: {
    paddingHorizontal: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  browseAllButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  browseAllText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '500',
  },
});
