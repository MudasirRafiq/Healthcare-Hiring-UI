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
import { preceptorsData, preceptorCategories, Preceptor } from '../data/scheduleData';
import { useSchedule } from '../context/ScheduleContext';

interface PreceptorListScreenProps {
  onBack: () => void;
  onSelectPreceptor: (preceptor: Preceptor) => void;
}

export default function PreceptorListScreen({
  onBack,
  onSelectPreceptor,
}: PreceptorListScreenProps) {
  const { setSelectedPreceptor } = useSchedule();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'experience' | 'rating' | 'price'>('rating');

  // Filter and sort preceptors
  const getFilteredPreceptors = (): Preceptor[] => {
    let filtered = [...preceptorsData];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.title.toLowerCase().includes(query) ||
          p.specialty.some((s) => s.toLowerCase().includes(query)) ||
          p.expertise.some((e) => e.toLowerCase().includes(query))
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      const categoryMap: Record<string, string[]> = {
        'medical-assistant': ['Medical Assistant', 'Anatomy'],
        'surgical-tech': ['Surgical Technologist', 'Surgery'],
        'nursing': ['Nursing', 'CNA'],
        'emt': ['EMT', 'Emergency Care'],
        'phlebotomy': ['Phlebotomy', 'Laboratory'],
        'admin': ['Healthcare Administration', 'Management'],
      };
      filtered = filtered.filter((p) =>
        p.specialty.some((s) => categoryMap[selectedCategory]?.includes(s))
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'experience':
          return b.yearsExperience - a.yearsExperience;
        case 'rating':
          return b.rating - a.rating;
        case 'price':
          return a.hourlyRate - b.hourlyRate;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredPreceptors = getFilteredPreceptors();

  const handleSelectPreceptor = (preceptor: Preceptor) => {
    setSelectedPreceptor(preceptor);
    onSelectPreceptor(preceptor);
  };

  // Render preceptor card
  const renderPreceptorCard = (preceptor: Preceptor) => (
    <View key={preceptor.id} style={styles.preceptorCard}>
      {/* Avatar and Name */}
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {preceptor.name.split(' ').map((n) => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.nameContainer}>
          <Text style={styles.preceptorName}>{preceptor.name}</Text>
          <Text style={styles.preceptorTitle}>{preceptor.title}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.ratingText}>
              {preceptor.rating} / 5 ({preceptor.reviewCount} reviews)
            </Text>
          </View>
        </View>
      </View>

      {/* Tags */}
      <View style={styles.tagsContainer}>
        {preceptor.specialty.map((spec, index) => (
          <View key={index} style={styles.specialtyTag}>
            <Text style={styles.specialtyTagText}>{spec}</Text>
          </View>
        ))}
        <View style={styles.experienceTag}>
          <Ionicons name="briefcase-outline" size={12} color="#6366F1" />
          <Text style={styles.experienceTagText}>
            {preceptor.yearsExperience} yrs exp
          </Text>
        </View>
      </View>

      {/* Rate and CTA */}
      <View style={styles.cardFooter}>
        <View style={styles.rateContainer}>
          <Text style={styles.rateAmount}>${preceptor.hourlyRate}</Text>
          <Text style={styles.rateLabel}>/hour</Text>
        </View>
        <TouchableOpacity
          style={styles.scheduleButton}
          onPress={() => handleSelectPreceptor(preceptor)}
        >
          <LinearGradient
            colors={['#6366F1', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.scheduleGradient}
          >
            <Ionicons name="calendar-outline" size={16} color="#FFFFFF" />
            <Text style={styles.scheduleButtonText}>Schedule a Call</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Find Preceptor</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Hero */}
      <LinearGradient
        colors={['#10B981', '#059669']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroSection}
      >
        <View style={styles.heroIcon}>
          <Ionicons name="people" size={24} color="#FFFFFF" />
        </View>
        <Text style={styles.heroTitle}>Let's Find Your Guide</Text>
        <Text style={styles.heroSubtitle}>
          Search, filter, and find the right mentor for your learning needs
        </Text>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.mutedForeground} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for course preceptors..."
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

      {/* Category Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {preceptorCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.filterChip,
                selectedCategory === category.id && styles.filterChipActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedCategory === category.id && styles.filterChipTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sort Options */}
      <View style={styles.sortContainer}>
        <Text style={styles.resultsCount}>
          {filteredPreceptors.length} preceptor{filteredPreceptors.length !== 1 ? 's' : ''} found
        </Text>
        <View style={styles.sortButtons}>
          <Text style={styles.sortLabel}>Sort:</Text>
          {[
            { id: 'rating', label: 'Rating' },
            { id: 'experience', label: 'Exp' },
            { id: 'price', label: 'Price' },
          ].map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.sortButton,
                sortBy === option.id && styles.sortButtonActive,
              ]}
              onPress={() => setSortBy(option.id as typeof sortBy)}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  sortBy === option.id && styles.sortButtonTextActive,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Preceptor List */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {filteredPreceptors.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="person-outline" size={48} color={colors.muted} />
            <Text style={styles.emptyText}>No preceptors match your search</Text>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              <Text style={styles.clearButtonText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredPreceptors.map(renderPreceptorCard)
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
  heroSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  heroIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.9)',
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
  filtersContainer: {
    backgroundColor: colors.card,
    paddingBottom: spacing.sm,
  },
  filterScroll: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  filterChipText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  resultsCount: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  sortButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  sortLabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  sortButton: {
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  sortButtonActive: {
    backgroundColor: `${colors.primary}15`,
  },
  sortButtonText: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  sortButtonTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.mutedForeground,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  clearButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  clearButtonText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '500',
  },
  preceptorCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  nameContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  preceptorName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
  },
  preceptorTitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ratingText: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  specialtyTag: {
    backgroundColor: '#10B98115',
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  specialtyTagText: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '500',
  },
  experienceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#6366F115',
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  experienceTagText: {
    fontSize: 11,
    color: '#6366F1',
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rateContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  rateAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.foreground,
  },
  rateLabel: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  scheduleButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  scheduleGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
  },
  scheduleButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

