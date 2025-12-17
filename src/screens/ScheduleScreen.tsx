import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { useSchedule } from '../context/ScheduleContext';
import {
  scheduleFilters,
  eventTypeColors,
  formatTimeRange,
  getMonthName,
  getDaysInMonth,
  getFirstDayOfMonth,
  ScheduleEvent,
} from '../data/scheduleData';

const { width } = Dimensions.get('window');
const DAY_SIZE = (width - 48) / 7;

interface ScheduleScreenProps {
  onNavigateToPreceptors: () => void;
  onNavigateToAddEvent: (date?: string) => void;
}

export default function ScheduleScreen({
  onNavigateToPreceptors,
  onNavigateToAddEvent,
}: ScheduleScreenProps) {
  const {
    getEventsForDate,
    currentMonth,
    setCurrentMonth,
    calendarSelectedDate,
    setCalendarSelectedDate,
    removeEvent,
    events,
  } = useSchedule();

  const [activeFilter, setActiveFilter] = useState('all');
  const [showFabMenu, setShowFabMenu] = useState(false);

  // Calendar navigation
  const goToPrevMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentMonth(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentMonth(newDate);
  };

  // Get calendar data
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = new Date().toISOString().split('T')[0];

  // Generate calendar days
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  // Check if a date has events and get event types
  const getEventTypesForDate = (day: number): string[] => {
    const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    const dayEvents = getEventsForDate(dateStr);
    return [...new Set(dayEvents.map((e) => e.type))];
  };

  // Get date string from day
  const getDateStr = (day: number): string => {
    return `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  };

  // Get filtered events
  const getDisplayEvents = (): ScheduleEvent[] => {
    const dateEvents = getEventsForDate(calendarSelectedDate);
    if (activeFilter === 'all' || activeFilter === 'my-schedule') {
      return dateEvents;
    }
    return dateEvents.filter((e) => e.type === activeFilter);
  };

  const displayEvents = getDisplayEvents();

  // Count upcoming events
  const upcomingEventsCount = events.filter((e) => e.date >= today).length;
  const preceptorSessionsCount = events.filter((e) => e.type === 'preceptor').length;

  // Render event card
  const renderEventCard = (event: ScheduleEvent) => {
    const typeColor = eventTypeColors[event.type];

    return (
      <View key={event.id} style={styles.eventCard}>
        <LinearGradient
          colors={[typeColor.dot, `${typeColor.dot}CC`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.eventColorBar}
        />
        <View style={styles.eventContent}>
          <View style={styles.eventTimeRow}>
            <View style={styles.eventTimeContainer}>
              <Ionicons name="time" size={14} color={typeColor.dot} />
              <Text style={[styles.eventTimeText, { color: typeColor.dot }]}>
                {formatTimeRange(event.startTime, event.endTime)}
              </Text>
            </View>
            <View style={[styles.eventTypeBadge, { backgroundColor: typeColor.bg }]}>
              <Text style={[styles.eventTypeText, { color: typeColor.text }]}>
                {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
              </Text>
            </View>
          </View>
          
          <Text style={styles.eventTitle}>{event.title}</Text>
          
          {event.description && (
            <Text style={styles.eventDescription} numberOfLines={1}>
              {event.description}
            </Text>
          )}
          
          {(event.type === 'interview' || event.type === 'meeting') && event.isOnline && (
            <View style={styles.eventActions}>
              <TouchableOpacity style={[styles.joinButton, { backgroundColor: typeColor.dot }]}>
                <Ionicons name="videocam" size={14} color="#FFFFFF" />
                <Text style={styles.joinButtonText}>Join Meeting</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dismissButton}
                onPress={() => removeEvent(event.id)}
              >
                <Ionicons name="close" size={16} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>
          )}
          
          {event.type === 'preceptor' && (
            <View style={styles.preceptorInfo}>
              <View style={styles.preceptorAvatar}>
                <Ionicons name="person" size={12} color="#10B981" />
              </View>
              <Text style={styles.preceptorName}>{event.preceptorName}</Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Compact Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>My Schedule</Text>
          <View style={styles.headerStats}>
            <View style={styles.headerStat}>
              <Text style={styles.headerStatValue}>{upcomingEventsCount}</Text>
              <Text style={styles.headerStatLabel}>Upcoming</Text>
            </View>
            <View style={styles.headerStatDivider} />
            <View style={styles.headerStat}>
              <Text style={styles.headerStatValue}>{preceptorSessionsCount}</Text>
              <Text style={styles.headerStatLabel}>Sessions</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Quick Book Session Card */}
        <TouchableOpacity
          style={styles.quickBookCard}
          onPress={onNavigateToPreceptors}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#10B981', '#059669']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.quickBookGradient}
          >
            <View style={styles.quickBookContent}>
              <View style={styles.quickBookIcon}>
                <Ionicons name="person-add" size={24} color="#FFFFFF" />
              </View>
              <View style={styles.quickBookText}>
                <Text style={styles.quickBookTitle}>Book a Preceptor Session</Text>
                <Text style={styles.quickBookSubtitle}>
                  Get personalized mentoring from healthcare experts
                </Text>
              </View>
            </View>
            <View style={styles.quickBookArrow}>
              <Ionicons name="arrow-forward-circle" size={32} color="rgba(255,255,255,0.8)" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          {/* Month Navigation */}
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={goToPrevMonth} style={styles.monthNavButton}>
              <Ionicons name="chevron-back" size={20} color={colors.primary} />
            </TouchableOpacity>
            <View style={styles.monthCenter}>
              <Text style={styles.monthName}>{getMonthName(currentMonth)}</Text>
            </View>
            <TouchableOpacity onPress={goToNextMonth} style={styles.monthNavButton}>
              <Ionicons name="chevron-forward" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Weekday Headers */}
          <View style={styles.weekdayRow}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
              <View key={index} style={styles.weekdayCell}>
                <Text style={[
                  styles.weekdayText,
                  (index === 0 || index === 6) && styles.weekendText
                ]}>
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View style={styles.calendarGrid}>
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <View key={index} style={styles.calendarDayEmpty} />;
              }

              const dateStr = getDateStr(day);
              const isToday = dateStr === today;
              const isSelected = dateStr === calendarSelectedDate;
              const eventTypes = getEventTypesForDate(day);
              const hasEvents = eventTypes.length > 0;

              return (
                <TouchableOpacity
                  key={index}
                  style={styles.calendarDayContainer}
                  onPress={() => setCalendarSelectedDate(dateStr)}
                  activeOpacity={0.7}
                >
                  <View style={[
                    styles.calendarDay,
                    isToday && !isSelected && styles.calendarDayToday,
                    isSelected && styles.calendarDaySelected,
                  ]}>
                    <Text style={[
                      styles.calendarDayText,
                      isToday && !isSelected && styles.calendarDayTextToday,
                      isSelected && styles.calendarDayTextSelected,
                    ]}>
                      {day}
                    </Text>
                  </View>
                  {hasEvents && (
                    <View style={styles.eventDotsContainer}>
                      {eventTypes.slice(0, 3).map((type, i) => (
                        <View
                          key={i}
                          style={[
                            styles.eventDot,
                            { backgroundColor: eventTypeColors[type as keyof typeof eventTypeColors]?.dot || colors.primary }
                          ]}
                        />
                      ))}
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {scheduleFilters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <TouchableOpacity
                  key={filter.id}
                  style={[
                    styles.filterChip,
                    isActive && styles.filterChipActive,
                  ]}
                  onPress={() => setActiveFilter(filter.id)}
                >
                  {filter.id === 'interview' && (
                    <View style={[styles.filterIcon, isActive && styles.filterIconActive]}>
                      <Ionicons name="briefcase" size={12} color={isActive ? '#FFFFFF' : '#6366F1'} />
                    </View>
                  )}
                  {filter.id === 'preceptor' && (
                    <View style={[styles.filterIcon, isActive && styles.filterIconActive, { backgroundColor: isActive ? 'transparent' : '#10B98120' }]}>
                      <Ionicons name="person" size={12} color={isActive ? '#FFFFFF' : '#10B981'} />
                    </View>
                  )}
                  <Text style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                  ]}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Events Section */}
        <View style={styles.eventsSection}>
          <View style={styles.eventsSectionHeader}>
            <Text style={styles.eventsSectionTitle}>
              {new Date(calendarSelectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
            <TouchableOpacity 
              style={styles.addEventButton}
              onPress={() => onNavigateToAddEvent(calendarSelectedDate)}
            >
              <Ionicons name="add" size={18} color={colors.primary} />
              <Text style={styles.addEventText}>Add</Text>
            </TouchableOpacity>
          </View>

          {displayEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconContainer}>
                <Ionicons name="calendar-outline" size={40} color={colors.muted} />
              </View>
              <Text style={styles.emptyText}>No events scheduled</Text>
              <Text style={styles.emptySubtext}>
                Your schedule is clear for this day
              </Text>
              <TouchableOpacity 
                style={styles.emptyButton}
                onPress={() => onNavigateToAddEvent(calendarSelectedDate)}
              >
                <Ionicons name="add-circle" size={18} color="#FFFFFF" />
                <Text style={styles.emptyButtonText}>Add Event</Text>
              </TouchableOpacity>
            </View>
          ) : (
            displayEvents.map(renderEventCard)
          )}
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowFabMenu(true)}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={26} color="#FFFFFF" />
        </LinearGradient>
      </TouchableOpacity>

      {/* FAB Menu Modal */}
      <Modal
        visible={showFabMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFabMenu(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowFabMenu(false)}
        >
          <View style={styles.fabMenu}>
            <Text style={styles.fabMenuHeader}>Quick Actions</Text>
            
            <TouchableOpacity
              style={styles.fabMenuItem}
              onPress={() => {
                setShowFabMenu(false);
                onNavigateToPreceptors();
              }}
            >
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.fabMenuIconGradient}
              >
                <Ionicons name="person" size={20} color="#FFFFFF" />
              </LinearGradient>
              <View style={styles.fabMenuText}>
                <Text style={styles.fabMenuTitle}>Book Preceptor Session</Text>
                <Text style={styles.fabMenuSubtitle}>Find a mentor for guidance</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.fabMenuItem}
              onPress={() => {
                setShowFabMenu(false);
                onNavigateToAddEvent(calendarSelectedDate);
              }}
            >
              <LinearGradient
                colors={['#6366F1', '#8B5CF6']}
                style={styles.fabMenuIconGradient}
              >
                <Ionicons name="calendar" size={20} color="#FFFFFF" />
              </LinearGradient>
              <View style={styles.fabMenuText}>
                <Text style={styles.fabMenuTitle}>Add Personal Event</Text>
                <Text style={styles.fabMenuSubtitle}>Create meeting or reminder</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.fabMenuCancel}
              onPress={() => setShowFabMenu(false)}
            >
              <Text style={styles.fabMenuCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.card,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
  },
  headerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  headerStat: {
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  headerStatValue: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.primary,
  },
  headerStatLabel: {
    fontSize: 10,
    color: colors.mutedForeground,
  },
  headerStatDivider: {
    width: 1,
    height: 24,
    backgroundColor: colors.border,
    marginHorizontal: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  quickBookCard: {
    margin: spacing.md,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  quickBookGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  quickBookContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickBookIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  quickBookText: {
    flex: 1,
  },
  quickBookTitle: {
    fontSize: fontSize.base,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  quickBookSubtitle: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.85)',
  },
  quickBookArrow: {
    marginLeft: spacing.sm,
  },
  calendarCard: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  monthNavButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthCenter: {
    alignItems: 'center',
  },
  monthName: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
  },
  weekdayRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  weekdayCell: {
    flex: 1,
    alignItems: 'center',
  },
  weekdayText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.mutedForeground,
    textTransform: 'uppercase',
  },
  weekendText: {
    color: '#EF4444',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDayEmpty: {
    width: '14.28%',
    height: 52,
  },
  calendarDayContainer: {
    width: '14.28%',
    height: 52,
    alignItems: 'center',
    paddingTop: 4,
  },
  calendarDay: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarDayToday: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  calendarDaySelected: {
    backgroundColor: colors.primary,
  },
  calendarDayText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  calendarDayTextToday: {
    color: colors.primary,
    fontWeight: '700',
  },
  calendarDayTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  eventDotsContainer: {
    flexDirection: 'row',
    marginTop: 2,
    gap: 2,
  },
  eventDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  filterSection: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
  },
  filterScroll: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#6366F115',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIconActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  filterChipText: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  eventsSection: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  eventsSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  eventsSectionTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
  },
  addEventButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: `${colors.primary}10`,
  },
  addEventText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    marginTop: spacing.sm,
  },
  emptyIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
  },
  emptyButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  eventColorBar: {
    width: 4,
  },
  eventContent: {
    flex: 1,
    padding: spacing.md,
  },
  eventTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  eventTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventTimeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  eventTypeBadge: {
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  eventTypeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  eventTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.xs,
  },
  eventDescription: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  eventActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },
  joinButtonText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dismissButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preceptorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  preceptorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B98120',
    alignItems: 'center',
    justifyContent: 'center',
  },
  preceptorName: {
    fontSize: fontSize.sm,
    color: '#10B981',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: spacing.lg,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  fabGradient: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  fabMenu: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    paddingBottom: 40,
  },
  fabMenuHeader: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  fabMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  fabMenuIconGradient: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  fabMenuText: {
    flex: 1,
  },
  fabMenuTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
  },
  fabMenuSubtitle: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    marginTop: 2,
  },
  fabMenuCancel: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginTop: spacing.sm,
  },
  fabMenuCancelText: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.mutedForeground,
  },
});
