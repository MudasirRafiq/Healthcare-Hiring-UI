import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../../theme/colors';
import { mockScheduledInterviews, ScheduledInterview } from '../../data/preceptorData';

const { width } = Dimensions.get('window');
const CALENDAR_PADDING = 24;
const DAY_WIDTH = (width - CALENDAR_PADDING * 2) / 7;

interface Props {
  onScheduleInterview: () => void;
  onAddEvent: () => void;
  onViewInterview: (interview: ScheduledInterview) => void;
}

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 
                'July', 'August', 'September', 'October', 'November', 'December'];

const eventColors = {
  video: '#3B82F6',
  phone: '#F59E0B', 
  'in-person': '#10B981',
};

export default function PreceptorScheduleScreen({ 
  onScheduleInterview, 
  onAddEvent,
  onViewInterview 
}: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeFilter, setActiveFilter] = useState('all');
  const [showFabMenu, setShowFabMenu] = useState(false);
  
  const fabMenuAnim = useRef(new Animated.Value(0)).current;
  const fabRotateAnim = useRef(new Animated.Value(0)).current;

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'my-schedule', label: 'My Schedule' },
    { id: 'interviews', label: 'Interviews', icon: 'videocam' },
    { id: 'preceptor', label: 'Preceptor', icon: 'person' },
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.spring(fabMenuAnim, {
        toValue: showFabMenu ? 1 : 0,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.spring(fabRotateAnim, {
        toValue: showFabMenu ? 1 : 0,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, [showFabMenu]);

  const goToPrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    
    // Fill remaining cells to complete the grid
    while (days.length % 7 !== 0) days.push(null);
    
    return days;
  };

  const getDateStr = (day: number) => 
    `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const isToday = (day: number) => getDateStr(day) === todayStr;
  
  const isSelected = (day: number) => 
    day === selectedDate.getDate() && 
    currentMonth.getMonth() === selectedDate.getMonth() &&
    currentMonth.getFullYear() === selectedDate.getFullYear();

  const getEventsForDay = (day: number) => 
    mockScheduledInterviews.filter(i => i.date === getDateStr(day));

  const selectedDateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
  const selectedEvents = mockScheduledInterviews.filter(i => i.date === selectedDateStr);

  const fabRotate = fabRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  const calendarDays = getDaysInMonth();
  const weeks = [];
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7));
  }

  return (
    <View style={styles.container}>
      {/* Header Card */}
      <TouchableOpacity 
        style={styles.headerCard}
        onPress={onScheduleInterview}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['#3B82F6', '#1E40AF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <View style={styles.headerIcon}>
            <Ionicons name="calendar" size={24} color="#FFF" />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Schedule a Candidate Interview</Text>
            <Text style={styles.headerSubtitle}>Book a session with potential candidates</Text>
          </View>
          <Ionicons name="arrow-forward-circle" size={32} color="rgba(255,255,255,0.8)" />
        </LinearGradient>
      </TouchableOpacity>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Calendar */}
        <View style={styles.calendarContainer}>
          {/* Month Navigation */}
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={goToPrevMonth} style={styles.navArrow}>
              <Ionicons name="chevron-back" size={24} color="#6B7280" />
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </Text>
            <TouchableOpacity onPress={goToNextMonth} style={styles.navArrow}>
              <Ionicons name="chevron-forward" size={24} color="#3B82F6" />
            </TouchableOpacity>
          </View>

          {/* Weekday Headers */}
          <View style={styles.weekdayRow}>
            {WEEKDAYS.map((day, index) => (
              <View key={day} style={styles.weekdayCell}>
                <Text style={[
                  styles.weekdayText,
                  index === 6 && styles.weekdayTextSat,
                  index === 0 && styles.weekdayTextSun,
                ]}>
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          {weeks.map((week, weekIndex) => (
            <View key={weekIndex} style={styles.weekRow}>
              {week.map((day, dayIndex) => {
                if (!day) {
                  return <View key={dayIndex} style={styles.dayCell} />;
                }

                const events = getEventsForDay(day);
                const hasEvents = events.length > 0;
                const dayIsToday = isToday(day);
                const dayIsSelected = isSelected(day);

                return (
                  <TouchableOpacity
                    key={dayIndex}
                    style={styles.dayCell}
                    onPress={() => setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
                    activeOpacity={0.7}
                  >
                    <View style={[
                      styles.dayCircle,
                      dayIsSelected && styles.dayCircleSelected,
                    ]}>
                      <Text style={[
                        styles.dayText,
                        dayIsSelected && styles.dayTextSelected,
                        dayIndex === 6 && !dayIsSelected && styles.dayTextSat,
                      ]}>
                        {day}
                      </Text>
                      {dayIsSelected && hasEvents && (
                        <View style={styles.selectedEventDots}>
                          <Text style={styles.selectedEventCount}>...</Text>
                        </View>
                      )}
                    </View>
                    {hasEvents && !dayIsSelected && (
                      <View style={styles.eventDotRow}>
                        {events.slice(0, 3).map((e, i) => (
                          <View 
                            key={i} 
                            style={[styles.eventDot, { backgroundColor: eventColors[e.type] || '#3B82F6' }]} 
                          />
                        ))}
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}

          {/* Filter Tabs */}
          <View style={styles.filterRow}>
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <TouchableOpacity
                  key={filter.id}
                  style={[styles.filterTab, isActive && styles.filterTabActive]}
                  onPress={() => setActiveFilter(filter.id)}
                >
                  {filter.icon && (
                    <Ionicons 
                      name={filter.icon as any} 
                      size={14} 
                      color={isActive ? '#FFF' : '#6B7280'} 
                      style={{ marginRight: 4 }}
                    />
                  )}
                  <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Selected Date Events */}
        {selectedEvents.length > 0 && (
          <View style={styles.eventsSection}>
            <Text style={styles.eventsTitle}>
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </Text>
            {selectedEvents.map(event => (
              <TouchableOpacity
                key={event.id}
                style={styles.eventCard}
                onPress={() => onViewInterview(event)}
                activeOpacity={0.8}
              >
                <View style={[styles.eventColorBar, { backgroundColor: eventColors[event.type] }]} />
                <View style={styles.eventContent}>
                  <Text style={styles.eventTime}>{event.time}</Text>
                  <Text style={styles.eventName}>{event.candidateName}</Text>
                  <Text style={styles.eventRole}>{event.jobTitle}</Text>
                </View>
                <View style={[styles.eventTypeIcon, { backgroundColor: eventColors[event.type] + '20' }]}>
                  <Ionicons 
                    name={event.type === 'video' ? 'videocam' : event.type === 'phone' ? 'call' : 'person'} 
                    size={18} 
                    color={eventColors[event.type]} 
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Upcoming Booked Sessions */}
        <View style={styles.upcomingSection}>
          <View style={styles.upcomingSectionHeader}>
            <Text style={styles.upcomingSectionTitle}>Upcoming Sessions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {mockScheduledInterviews.slice(0, 4).map((session, index) => (
            <TouchableOpacity
              key={session.id}
              style={styles.upcomingCard}
              onPress={() => onViewInterview(session)}
              activeOpacity={0.8}
            >
              <View style={styles.upcomingDateBox}>
                <Text style={styles.upcomingDay}>{new Date(session.date).getDate()}</Text>
                <Text style={styles.upcomingMonth}>{MONTHS[new Date(session.date).getMonth()].slice(0, 3)}</Text>
              </View>
              <View style={styles.upcomingInfo}>
                <Text style={styles.upcomingName}>{session.candidateName}</Text>
                <Text style={styles.upcomingRole}>{session.jobTitle}</Text>
                <View style={styles.upcomingMeta}>
                  <Ionicons name="time-outline" size={12} color="#9CA3AF" />
                  <Text style={styles.upcomingTime}>{session.time}</Text>
                  <View style={styles.upcomingDot} />
                  <Ionicons 
                    name={session.type === 'video' ? 'videocam' : session.type === 'phone' ? 'call' : 'person'} 
                    size={12} 
                    color="#9CA3AF" 
                  />
                  <Text style={styles.upcomingType}>
                    {session.type === 'video' ? 'Video Call' : session.type === 'phone' ? 'Phone' : 'In-Person'}
                  </Text>
                </View>
              </View>
              <View style={[styles.upcomingStatus, { backgroundColor: index === 0 ? '#DCFCE7' : '#F3F4F6' }]}>
                <Text style={[styles.upcomingStatusText, { color: index === 0 ? '#166534' : '#6B7280' }]}>
                  {index === 0 ? 'Today' : 'Scheduled'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* FAB Overlay */}
      {showFabMenu && (
        <TouchableOpacity 
          style={styles.overlay} 
          onPress={() => setShowFabMenu(false)}
          activeOpacity={1}
        />
      )}

      {/* FAB Menu */}
      <Animated.View style={[styles.fabMenu, { opacity: fabMenuAnim, transform: [{ translateY: fabMenuAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -65] }) }, { scale: fabMenuAnim }] }]}>
        <TouchableOpacity style={styles.fabOption} onPress={() => { setShowFabMenu(false); onScheduleInterview(); }}>
          <Text style={styles.fabOptionLabel}>Schedule Interview</Text>
          <View style={[styles.fabOptionIcon, { backgroundColor: '#3B82F6' }]}>
            <Ionicons name="videocam" size={18} color="#FFF" />
          </View>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View style={[styles.fabMenu, { opacity: fabMenuAnim, transform: [{ translateY: fabMenuAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -120] }) }, { scale: fabMenuAnim }] }]}>
        <TouchableOpacity style={styles.fabOption} onPress={() => { setShowFabMenu(false); onAddEvent(); }}>
          <Text style={styles.fabOptionLabel}>Add Event</Text>
          <View style={[styles.fabOptionIcon, { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E2E8F0' }]}>
            <Ionicons name="add" size={18} color="#3B82F6" />
          </View>
        </TouchableOpacity>
      </Animated.View>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={() => setShowFabMenu(!showFabMenu)} activeOpacity={0.9}>
        <LinearGradient colors={['#3B82F6', '#1E40AF']} style={styles.fabGradient}>
          <Animated.View style={{ transform: [{ rotate: fabRotate }] }}>
            <Ionicons name="add" size={26} color="#FFF" />
          </Animated.View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF',
  },
  
  // Header Card
  headerCard: {
    margin: 0,
  },
  headerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },

  // Scroll
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 100 },

  // Calendar
  calendarContainer: {
    backgroundColor: '#FFF',
    paddingHorizontal: CALENDAR_PADDING,
    paddingTop: 16,
  },
  
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  navArrow: {
    padding: 8,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },

  weekdayRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekdayCell: {
    width: DAY_WIDTH,
    alignItems: 'center',
    paddingVertical: 8,
  },
  weekdayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 0.5,
  },
  weekdayTextSat: {
    color: '#3B82F6',
  },
  weekdayTextSun: {
    color: '#EF4444',
  },

  weekRow: {
    flexDirection: 'row',
  },
  dayCell: {
    width: DAY_WIDTH,
    height: 56,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    backgroundColor: '#3B82F6',
  },
  dayText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#374151',
  },
  dayTextSelected: {
    color: '#FFF',
    fontWeight: '600',
  },
  dayTextSat: {
    color: '#3B82F6',
  },
  selectedEventDots: {
    position: 'absolute',
    bottom: 2,
  },
  selectedEventCount: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: '700',
  },

  eventDotRow: {
    flexDirection: 'row',
    gap: 3,
    marginTop: 2,
  },
  eventDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },

  // Filters
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    marginTop: 16,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
  },
  filterTabActive: {
    backgroundColor: '#3B82F6',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFF',
  },

  // Events Section
  eventsSection: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  eventsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventColorBar: {
    width: 4,
    alignSelf: 'stretch',
  },
  eventContent: {
    flex: 1,
    padding: 14,
  },
  eventTime: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
    marginBottom: 4,
  },
  eventName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  eventRole: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  eventTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  // Upcoming Section
  upcomingSection: {
    padding: 20,
    backgroundColor: '#FFF',
  },
  upcomingSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  upcomingSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#3B82F6',
  },
  upcomingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  upcomingDateBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  upcomingDay: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B82F6',
  },
  upcomingMonth: {
    fontSize: 11,
    fontWeight: '600',
    color: '#3B82F6',
    textTransform: 'uppercase',
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  upcomingRole: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  upcomingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  upcomingTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  upcomingDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 6,
  },
  upcomingType: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  upcomingStatus: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  upcomingStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // FAB
  overlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0,0,0,0.25)' 
  },
  fabMenu: { 
    position: 'absolute', 
    right: 20, 
    bottom: 20, 
    alignItems: 'flex-end' 
  },
  fabOption: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  fabOptionLabel: { 
    backgroundColor: '#FFF', 
    paddingHorizontal: 14, 
    paddingVertical: 10, 
    borderRadius: 10, 
    fontSize: 14, 
    fontWeight: '500', 
    color: '#1E293B', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 4, 
    elevation: 3, 
    overflow: 'hidden' 
  },
  fabOptionIcon: { 
    width: 42, 
    height: 42, 
    borderRadius: 21, 
    alignItems: 'center', 
    justifyContent: 'center', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 3 
  },
  fab: { 
    position: 'absolute', 
    right: 20, 
    bottom: 20, 
    borderRadius: 28, 
    shadowColor: '#3B82F6', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 8, 
    elevation: 6 
  },
  fabGradient: { 
    width: 56, 
    height: 56, 
    borderRadius: 28, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
});
