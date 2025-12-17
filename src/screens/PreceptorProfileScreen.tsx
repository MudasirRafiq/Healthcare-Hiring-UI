import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { Preceptor } from '../data/scheduleData';
import { useSchedule } from '../context/ScheduleContext';

interface PreceptorProfileScreenProps {
  preceptor: Preceptor;
  onBack: () => void;
  onSchedule: () => void;
}

export default function PreceptorProfileScreen({
  preceptor,
  onBack,
  onSchedule,
}: PreceptorProfileScreenProps) {
  const { setSelectedDate, setSelectedTime } = useSchedule();
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleDaySelect = (index: number) => {
    setSelectedDayIndex(index);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    if (selectedDayIndex !== null) {
      setSelectedDate(preceptor.availability[selectedDayIndex].date);
      setSelectedTime(slot);
    }
  };

  const handleSchedule = () => {
    if (selectedDayIndex !== null && selectedSlot) {
      onSchedule();
    }
  };

  const isReadyToSchedule = selectedDayIndex !== null && selectedSlot !== null;

  // Get available slots count for a day
  const getAvailableSlotsCount = (dayIndex: number): number => {
    return preceptor.availability[dayIndex].slots.filter((s) => s.available).length;
  };

  // Separate morning and afternoon slots
  const getMorningSlots = (dayIndex: number) => {
    return preceptor.availability[dayIndex].slots.filter((s) => {
      const hour = parseInt(s.time.split(':')[0]);
      return s.time.includes('AM') || hour < 12;
    });
  };

  const getAfternoonSlots = (dayIndex: number) => {
    return preceptor.availability[dayIndex].slots.filter((s) => {
      return s.time.includes('PM');
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Session</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Preceptor Card */}
        <View style={styles.preceptorCard}>
          <View style={styles.preceptorCardContent}>
            <LinearGradient
              colors={['#6366F1', '#8B5CF6']}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {preceptor.name.split(' ').map((n) => n[0]).join('')}
              </Text>
            </LinearGradient>
            <View style={styles.preceptorInfo}>
              <Text style={styles.preceptorName}>{preceptor.name}</Text>
              <Text style={styles.preceptorTitle}>{preceptor.title}</Text>
              <View style={styles.preceptorMeta}>
                <View style={styles.ratingBadge}>
                  <Ionicons name="star" size={12} color="#F59E0B" />
                  <Text style={styles.ratingBadgeText}>{preceptor.rating}</Text>
                </View>
                <View style={styles.experienceBadge}>
                  <Ionicons name="briefcase" size={12} color="#6366F1" />
                  <Text style={styles.experienceBadgeText}>{preceptor.yearsExperience} yrs</Text>
                </View>
                <View style={styles.priceBadge}>
                  <Text style={styles.priceBadgeText}>${preceptor.hourlyRate}/hr</Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Specialty Tags */}
          <View style={styles.specialtyRow}>
            {preceptor.specialty.map((spec, index) => (
              <View key={index} style={styles.specialtyTag}>
                <Text style={styles.specialtyTagText}>{spec}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Availability Section */}
        <View style={styles.availabilitySection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIcon}>
              <Ionicons name="calendar" size={20} color="#10B981" />
            </View>
            <View>
              <Text style={styles.sectionTitle}>Select Date & Time</Text>
              <Text style={styles.sectionSubtitle}>Choose your preferred session slot</Text>
            </View>
          </View>

          {/* Date Picker */}
          <View style={styles.datePickerContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.datePickerScroll}
            >
              {preceptor.availability.map((day, index) => {
                const isSelected = selectedDayIndex === index;
                const availableCount = getAvailableSlotsCount(index);
                const hasSlots = availableCount > 0;

                return (
                  <TouchableOpacity
                    key={day.date}
                    style={[
                      styles.dateCard,
                      isSelected && styles.dateCardSelected,
                      !hasSlots && styles.dateCardDisabled,
                    ]}
                    onPress={() => hasSlots && handleDaySelect(index)}
                    disabled={!hasSlots}
                    activeOpacity={0.7}
                  >
                    {isSelected && (
                      <LinearGradient
                        colors={['#10B981', '#059669']}
                        style={StyleSheet.absoluteFill}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                      />
                    )}
                    <Text style={[
                      styles.dateDayName,
                      isSelected && styles.dateTextSelected,
                      !hasSlots && styles.dateTextDisabled,
                    ]}>
                      {day.dayName}
                    </Text>
                    <Text style={[
                      styles.dateDayNumber,
                      isSelected && styles.dateTextSelected,
                      !hasSlots && styles.dateTextDisabled,
                    ]}>
                      {day.dayNumber}
                    </Text>
                    <View style={[
                      styles.slotsIndicator,
                      isSelected && styles.slotsIndicatorSelected,
                      !hasSlots && styles.slotsIndicatorDisabled,
                    ]}>
                      <Text style={[
                        styles.slotsIndicatorText,
                        isSelected && styles.slotsIndicatorTextSelected,
                        !hasSlots && styles.slotsIndicatorTextDisabled,
                      ]}>
                        {hasSlots ? `${availableCount} slots` : 'Full'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Time Slots */}
          {selectedDayIndex !== null && (
            <View style={styles.timeSlotsContainer}>
              {/* Morning Slots */}
              <View style={styles.timeSection}>
                <View style={styles.timeSectionHeader}>
                  <Ionicons name="sunny" size={16} color="#F59E0B" />
                  <Text style={styles.timeSectionTitle}>Morning</Text>
                </View>
                <View style={styles.timeSlotsGrid}>
                  {getMorningSlots(selectedDayIndex).map((slot, index) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.timeSlot,
                          !slot.available && styles.timeSlotDisabled,
                          isSelected && styles.timeSlotSelected,
                        ]}
                        onPress={() => slot.available && handleSlotSelect(slot.time)}
                        disabled={!slot.available}
                        activeOpacity={0.7}
                      >
                        {isSelected && (
                          <LinearGradient
                            colors={['#10B981', '#059669']}
                            style={StyleSheet.absoluteFill}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                          />
                        )}
                        {slot.available && !isSelected && (
                          <View style={styles.timeSlotAvailableIndicator} />
                        )}
                        <Text style={[
                          styles.timeSlotText,
                          !slot.available && styles.timeSlotTextDisabled,
                          isSelected && styles.timeSlotTextSelected,
                        ]}>
                          {slot.time}
                        </Text>
                        {isSelected && (
                          <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" style={styles.timeSlotCheck} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Afternoon Slots */}
              <View style={styles.timeSection}>
                <View style={styles.timeSectionHeader}>
                  <Ionicons name="partly-sunny" size={16} color="#F97316" />
                  <Text style={styles.timeSectionTitle}>Afternoon</Text>
                </View>
                <View style={styles.timeSlotsGrid}>
                  {getAfternoonSlots(selectedDayIndex).map((slot, index) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.timeSlot,
                          !slot.available && styles.timeSlotDisabled,
                          isSelected && styles.timeSlotSelected,
                        ]}
                        onPress={() => slot.available && handleSlotSelect(slot.time)}
                        disabled={!slot.available}
                        activeOpacity={0.7}
                      >
                        {isSelected && (
                          <LinearGradient
                            colors={['#10B981', '#059669']}
                            style={StyleSheet.absoluteFill}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                          />
                        )}
                        {slot.available && !isSelected && (
                          <View style={styles.timeSlotAvailableIndicator} />
                        )}
                        <Text style={[
                          styles.timeSlotText,
                          !slot.available && styles.timeSlotTextDisabled,
                          isSelected && styles.timeSlotTextSelected,
                        ]}>
                          {slot.time}
                        </Text>
                        {isSelected && (
                          <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" style={styles.timeSlotCheck} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>
          )}

          {/* Selection Summary */}
          {selectedDayIndex !== null && selectedSlot && (
            <View style={styles.selectionSummary}>
              <LinearGradient
                colors={['#10B98110', '#05966910']}
                style={styles.selectionSummaryGradient}
              >
                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                <View style={styles.selectionSummaryText}>
                  <Text style={styles.selectionSummaryTitle}>Session Selected</Text>
                  <Text style={styles.selectionSummaryDetails}>
                    {preceptor.availability[selectedDayIndex].dayName}, {preceptor.availability[selectedDayIndex].dayNumber} • {selectedSlot}
                  </Text>
                </View>
              </LinearGradient>
            </View>
          )}
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>About {preceptor.name.split(' ')[0]}</Text>
          <Text style={styles.aboutText}>{preceptor.about}</Text>
          
          <Text style={styles.expertiseTitle}>Expertise</Text>
          <View style={styles.expertiseContainer}>
            {preceptor.expertise.map((exp, index) => (
              <View key={index} style={styles.expertiseTag}>
                <Ionicons name="checkmark" size={12} color="#10B981" />
                <Text style={styles.expertiseTagText}>{exp}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceAmount}>${preceptor.hourlyRate}</Text>
            <Text style={styles.pricePer}>/hr</Text>
          </View>
        </View>
        <TouchableOpacity
          style={[
            styles.scheduleButton,
            !isReadyToSchedule && styles.scheduleButtonDisabled,
          ]}
          onPress={handleSchedule}
          disabled={!isReadyToSchedule}
        >
          <LinearGradient
            colors={isReadyToSchedule ? ['#10B981', '#059669'] : ['#D1D5DB', '#9CA3AF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.scheduleGradient}
          >
            {isReadyToSchedule ? (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                <Text style={styles.scheduleButtonText}>Continue to Payment</Text>
              </>
            ) : (
              <>
                <Ionicons name="calendar-outline" size={20} color="#FFFFFF" />
                <Text style={styles.scheduleButtonText}>Select Date & Time</Text>
              </>
            )}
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
    paddingBottom: 120,
  },
  preceptorCard: {
    backgroundColor: colors.card,
    margin: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  preceptorCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  preceptorInfo: {
    flex: 1,
  },
  preceptorName: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: 2,
  },
  preceptorTitle: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.sm,
  },
  preceptorMeta: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  ratingBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D97706',
  },
  experienceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#EEF2FF',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  experienceBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6366F1',
  },
  priceBadge: {
    backgroundColor: '#DCFCE7',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  priceBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16A34A',
  },
  specialtyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  specialtyTag: {
    backgroundColor: '#10B98115',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },
  specialtyTagText: {
    fontSize: fontSize.xs,
    color: '#10B981',
    fontWeight: '600',
  },
  availabilitySection: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#10B98115',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.base,
    fontWeight: '700',
    color: colors.foreground,
  },
  sectionSubtitle: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  datePickerContainer: {
    marginHorizontal: -spacing.lg,
    marginBottom: spacing.lg,
  },
  datePickerScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  dateCard: {
    width: 72,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  dateCardSelected: {
    borderColor: '#10B981',
  },
  dateCardDisabled: {
    opacity: 0.5,
  },
  dateDayName: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.mutedForeground,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  dateDayNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  dateTextSelected: {
    color: '#FFFFFF',
  },
  dateTextDisabled: {
    color: colors.muted,
  },
  slotsIndicator: {
    backgroundColor: '#10B98120',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  slotsIndicatorSelected: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  slotsIndicatorDisabled: {
    backgroundColor: colors.muted,
  },
  slotsIndicatorText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#10B981',
  },
  slotsIndicatorTextSelected: {
    color: '#FFFFFF',
  },
  slotsIndicatorTextDisabled: {
    color: colors.mutedForeground,
  },
  timeSlotsContainer: {
    gap: spacing.lg,
  },
  timeSection: {},
  timeSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  timeSectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.foreground,
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  timeSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 90,
    overflow: 'hidden',
  },
  timeSlotDisabled: {
    backgroundColor: colors.muted,
    borderColor: colors.muted,
  },
  timeSlotSelected: {
    borderColor: '#10B981',
  },
  timeSlotAvailableIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: '#10B981',
  },
  timeSlotText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  timeSlotTextDisabled: {
    color: colors.mutedForeground,
    textDecorationLine: 'line-through',
  },
  timeSlotTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  timeSlotCheck: {
    marginLeft: spacing.xs,
  },
  selectionSummary: {
    marginTop: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  selectionSummaryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  selectionSummaryText: {
    flex: 1,
  },
  selectionSummaryTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: '#10B981',
  },
  selectionSummaryDetails: {
    fontSize: fontSize.xs,
    color: colors.foreground,
    marginTop: 2,
  },
  aboutSection: {
    backgroundColor: colors.card,
    margin: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  aboutTitle: {
    fontSize: fontSize.base,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  aboutText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  expertiseTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  expertiseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  expertiseTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#10B98110',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
  },
  expertiseTagText: {
    fontSize: fontSize.xs,
    color: '#10B981',
    fontWeight: '500',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
  },
  pricePer: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  scheduleButton: {
    flex: 2,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  scheduleButtonDisabled: {
    opacity: 0.9,
  },
  scheduleGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  scheduleButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
