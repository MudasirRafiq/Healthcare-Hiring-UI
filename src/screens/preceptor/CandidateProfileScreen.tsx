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
import { Candidate } from '../../data/preceptorData';

interface Props {
  candidate: Candidate;
  onBack: () => void;
  onScheduleInterview: () => void;
}

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
];

export default function CandidateProfileScreen({ candidate, onBack, onScheduleInterview }: Props) {
  const [activeTab, setActiveTab] = useState<'profile' | 'resume' | 'cover'>('profile');
  const [selectedDate, setSelectedDate] = useState<'today' | 'tomorrow'>('today');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'resume', label: 'Resume' },
    { id: 'cover', label: 'Cover Letter' },
  ];

  const handleSchedule = () => {
    if (selectedTime) {
      onScheduleInterview();
    }
  };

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
          <Text style={styles.headerTitle}>Candidate Profile</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Candidate Card */}
        <View style={styles.candidateCard}>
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
                  <Ionicons name="location-outline" size={14} color={colors.mutedForeground} />
                  <Text style={styles.metaText}>{candidate.location}</Text>
                </View>
              </View>
            </View>
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>{candidate.matchScore}% Match</Text>
            </View>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{candidate.yearsOfExperience}</Text>
              <Text style={styles.statLabel}>Experience</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{candidate.certifications.length}</Text>
              <Text style={styles.statLabel}>Certifications</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{candidate.availability}</Text>
              <Text style={styles.statLabel}>Availability</Text>
            </View>
          </View>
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

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Summary</Text>
              <Text style={styles.summaryText}>{candidate.summary}</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Skills</Text>
              <View style={styles.skillsGrid}>
                {candidate.skills.map((skill) => (
                  <View key={skill} style={styles.skillTag}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Certifications</Text>
              <View style={styles.certList}>
                {candidate.certifications.map((cert) => (
                  <View key={cert} style={styles.certItem}>
                    <Ionicons name="ribbon" size={16} color="#10B981" />
                    <Text style={styles.certText}>{cert}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Education</Text>
              <Text style={styles.educationText}>{candidate.education}</Text>
            </View>
          </View>
        )}

        {activeTab === 'resume' && (
          <View style={styles.tabContent}>
            <View style={styles.documentCard}>
              <Ionicons name="document-text" size={48} color="#0066FF" />
              <Text style={styles.documentTitle}>{candidate.firstName}'s Resume</Text>
              <Text style={styles.documentMeta}>PDF • 2 pages</Text>
              <TouchableOpacity style={styles.viewDocBtn}>
                <Text style={styles.viewDocBtnText}>View Resume</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeTab === 'cover' && (
          <View style={styles.tabContent}>
            <View style={styles.documentCard}>
              <Ionicons name="mail" size={48} color="#0066FF" />
              <Text style={styles.documentTitle}>Cover Letter</Text>
              <Text style={styles.documentMeta}>PDF • 1 page</Text>
              <TouchableOpacity style={styles.viewDocBtn}>
                <Text style={styles.viewDocBtnText}>View Cover Letter</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Schedule Interview Section */}
        <View style={styles.scheduleSection}>
          <Text style={styles.scheduleSectionTitle}>Schedule Interview</Text>

          {/* Date Selection */}
          <View style={styles.dateSelection}>
            <TouchableOpacity
              style={[
                styles.dateBtn,
                selectedDate === 'today' && styles.dateBtnActive,
              ]}
              onPress={() => setSelectedDate('today')}
            >
              <Text style={[
                styles.dateBtnText,
                selectedDate === 'today' && styles.dateBtnTextActive,
              ]}>
                Today
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.dateBtn,
                selectedDate === 'tomorrow' && styles.dateBtnActive,
              ]}
              onPress={() => setSelectedDate('tomorrow')}
            >
              <Text style={[
                styles.dateBtnText,
                selectedDate === 'tomorrow' && styles.dateBtnTextActive,
              ]}>
                Tomorrow
              </Text>
            </TouchableOpacity>
          </View>

          {/* Time Slots */}
          <View style={styles.timeSlots}>
            {TIME_SLOTS.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeSlot,
                  selectedTime === time && styles.timeSlotActive,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[
                  styles.timeSlotText,
                  selectedTime === time && styles.timeSlotTextActive,
                ]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Rating */}
          <View style={styles.ratingSection}>
            <Text style={styles.ratingLabel}>Pre-interview Rating</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)}>
                  <Ionicons
                    name={star <= rating ? 'star' : 'star-outline'}
                    size={28}
                    color={star <= rating ? '#F59E0B' : colors.muted}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Notes */}
          <View style={styles.notesSection}>
            <Text style={styles.notesLabel}>Notes</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add notes about this candidate..."
              placeholderTextColor={colors.mutedForeground}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Attachments */}
          <View style={styles.attachmentSection}>
            <View style={styles.attachmentItem}>
              <Ionicons name="document-attach" size={20} color="#0066FF" />
              <Text style={styles.attachmentText}>My_portfolio.pdf</Text>
              <Ionicons name="close-circle" size={18} color={colors.muted} />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.draftBtn}>
          <Text style={styles.draftBtnText}>Save Draft</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.scheduleBtn, !selectedTime && styles.scheduleBtnDisabled]}
          onPress={handleSchedule}
          disabled={!selectedTime}
        >
          <Text style={styles.scheduleBtnText}>Schedule</Text>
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
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  candidateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  candidateHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E0EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#0066FF',
  },
  candidateInfo: {
    flex: 1,
  },
  candidateName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
  },
  candidateRole: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  candidateMeta: {
    marginTop: spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  matchBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  matchText: {
    fontSize: fontSize.sm,
    color: '#16A34A',
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: 4,
    marginBottom: spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#0066FF',
  },
  tabText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.mutedForeground,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  tabContent: {
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  summaryText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    lineHeight: 20,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  skillTag: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  skillText: {
    fontSize: fontSize.sm,
    color: '#0066FF',
  },
  certList: {
    gap: spacing.sm,
  },
  certItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  certText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  educationText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  documentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  documentTitle: {
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.foreground,
    marginTop: spacing.md,
  },
  documentMeta: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginTop: spacing.xs,
  },
  viewDocBtn: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: '#0066FF',
    borderRadius: borderRadius.full,
  },
  viewDocBtnText: {
    fontSize: fontSize.sm,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  scheduleSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  scheduleSectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  dateSelection: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  dateBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  dateBtnActive: {
    backgroundColor: '#0066FF',
  },
  dateBtnText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  dateBtnTextActive: {
    color: '#FFFFFF',
  },
  timeSlots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  timeSlot: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    backgroundColor: '#F1F5F9',
  },
  timeSlotActive: {
    backgroundColor: '#0066FF',
  },
  timeSlotText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  timeSlotTextActive: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  ratingSection: {
    marginBottom: spacing.lg,
  },
  ratingLabel: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  starsRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  notesSection: {
    marginBottom: spacing.lg,
  },
  notesLabel: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  notesInput: {
    backgroundColor: '#F8FAFC',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    fontSize: fontSize.sm,
    color: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  attachmentSection: {
    gap: spacing.sm,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#F8FAFC',
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  attachmentText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  footer: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  draftBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  draftBtnText: {
    fontSize: fontSize.md,
    fontWeight: '500',
    color: colors.foreground,
  },
  scheduleBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: '#0066FF',
    alignItems: 'center',
  },
  scheduleBtnDisabled: {
    backgroundColor: '#9CA3AF',
  },
  scheduleBtnText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});


