import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { mockCandidates, Candidate } from '../../data/preceptorData';

interface Props {
  onBack: () => void;
  onSelectCandidate: (candidate: Candidate) => void;
}

export default function CandidateSelectionScreen({ onBack, onSelectCandidate }: Props) {
  const [activeTab, setActiveTab] = useState<'selection' | 'interview' | 'onboarding'>('selection');
  const [searchValue, setSearchValue] = useState('');

  const tabs = [
    { id: 'selection', label: 'Selection' },
    { id: 'interview', label: 'Interview' },
    { id: 'onboarding', label: 'Onboarding' },
  ];

  const filteredCandidates = mockCandidates.filter(c => {
    const matchesSearch = searchValue === '' ||
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchValue.toLowerCase()) ||
      c.role.toLowerCase().includes(searchValue.toLowerCase());
    
    if (activeTab === 'selection') return matchesSearch && (c.status === 'new' || c.status === 'reviewing');
    if (activeTab === 'interview') return matchesSearch && c.status === 'interview';
    if (activeTab === 'onboarding') return matchesSearch && (c.status === 'offer' || c.status === 'hired');
    return matchesSearch;
  });

  return (
    <View style={styles.container}>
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
          <Text style={styles.headerTitle}>Select Candidate</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                activeTab === tab.id && styles.tabActive,
              ]}
              onPress={() => setActiveTab(tab.id as any)}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab.id && styles.tabTextActive,
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color={colors.mutedForeground} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search candidates..."
            placeholderTextColor={colors.mutedForeground}
            value={searchValue}
            onChangeText={setSearchValue}
          />
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredCandidates.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={48} color={colors.muted} />
              <Text style={styles.emptyText}>No candidates found</Text>
            </View>
          ) : (
            filteredCandidates.map(candidate => (
              <TouchableOpacity
                key={candidate.id}
                style={styles.candidateCard}
                onPress={() => onSelectCandidate(candidate)}
              >
                <View style={styles.candidateHeader}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{candidate.initials}</Text>
                  </View>
                  <View style={styles.candidateInfo}>
                    <Text style={styles.candidateName}>
                      {candidate.firstName} {candidate.lastName}
                    </Text>
                    <Text style={styles.candidateRole}>{candidate.role}</Text>
                    <View style={styles.candidateMeta}>
                      <View style={styles.metaItem}>
                        <Ionicons name="location-outline" size={12} color={colors.mutedForeground} />
                        <Text style={styles.metaText}>{candidate.location}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Ionicons name="time-outline" size={12} color={colors.mutedForeground} />
                        <Text style={styles.metaText}>{candidate.yearsOfExperience}</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.matchBadge}>
                    <Text style={styles.matchText}>{candidate.matchScore}%</Text>
                  </View>
                </View>

                <View style={styles.candidateTags}>
                  {candidate.certifications.map((cert) => (
                    <View key={cert} style={styles.tag}>
                      <Text style={styles.tagText}>{cert}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.cardFooter}>
                  <Text style={styles.appliedDate}>Applied {candidate.appliedDate}</Text>
                  <View style={[
                    styles.statusBadge,
                    candidate.status === 'new' && styles.statusNew,
                    candidate.status === 'reviewing' && styles.statusReviewing,
                    candidate.status === 'interview' && styles.statusInterview,
                  ]}>
                    <Text style={styles.statusText}>
                      {candidate.status.charAt(0).toUpperCase() + candidate.status.slice(1)}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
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
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 32,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: borderRadius.lg,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  tabTextActive: {
    color: '#0066FF',
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
    marginTop: spacing.md,
  },
  candidateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  candidateHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
    marginTop: 2,
  },
  candidateMeta: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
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
  candidateTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  tag: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  tagText: {
    fontSize: fontSize.xs,
    color: '#0066FF',
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  appliedDate: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    backgroundColor: '#F1F5F9',
  },
  statusNew: {
    backgroundColor: '#DBEAFE',
  },
  statusReviewing: {
    backgroundColor: '#FEF3C7',
  },
  statusInterview: {
    backgroundColor: '#D1FAE5',
  },
  statusText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
    color: colors.foreground,
  },
});


