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
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';

interface Notification {
  id: string;
  type: 'interview' | 'application' | 'meeting' | 'reminder' | 'system';
  title: string;
  description: string;
  time: string;
  timeHighlight?: string;
  isRead: boolean;
  actions?: { label: string; primary?: boolean }[];
}

interface Props {
  onBack: () => void;
  profileCompletion?: number;
}

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'recent', label: 'Recent' },
  { id: 'jobs', label: 'All Jobs' },
  { id: 'reminder', label: 'Reminder' },
];

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'interview',
    title: 'Interview Scheduled',
    description: 'with Memorial Hospital',
    time: 'AT 2:00 PM',
    timeHighlight: '45 minutes to go',
    isRead: false,
    actions: [{ label: 'Join', primary: true }, { label: 'Dismiss' }],
  },
  {
    id: '2',
    type: 'application',
    title: 'Application Status Updated',
    description: 'Your application for Registered Nurse - ICU has been reviewed',
    time: '2 hours ago',
    isRead: false,
    actions: [{ label: 'View', primary: true }, { label: 'Dismiss' }],
  },
  {
    id: '3',
    type: 'meeting',
    title: 'You have a meeting Today',
    description: 'with Dr. Sarah Johnson',
    time: 'AT 4:00 PM',
    timeHighlight: '3 hours to go',
    isRead: false,
    actions: [{ label: 'Join', primary: true }, { label: 'Dismiss' }],
  },
  {
    id: '4',
    type: 'reminder',
    title: 'Complete Your Profile',
    description: 'Add your certifications to get better job matches',
    time: '1 day ago',
    isRead: true,
    actions: [{ label: 'Complete', primary: true }],
  },
  {
    id: '5',
    type: 'application',
    title: 'New Job Match',
    description: 'Nurse Practitioner at City Health Clinic matches your profile',
    time: '2 days ago',
    isRead: true,
    actions: [{ label: 'View Job', primary: true }, { label: 'Dismiss' }],
  },
  {
    id: '6',
    type: 'system',
    title: 'Course Completed',
    description: 'Congratulations! You completed "Advanced Patient Care"',
    time: '3 days ago',
    isRead: true,
    actions: [{ label: 'View Certificate', primary: true }],
  },
];

const getNotificationIcon = (type: Notification['type']) => {
  switch (type) {
    case 'interview':
      return { name: 'videocam', color: '#0066FF', bg: '#EBF5FF' };
    case 'application':
      return { name: 'briefcase', color: '#10B981', bg: '#D1FAE5' };
    case 'meeting':
      return { name: 'calendar', color: '#F59E0B', bg: '#FEF3C7' };
    case 'reminder':
      return { name: 'notifications', color: '#8B5CF6', bg: '#EDE9FE' };
    case 'system':
      return { name: 'checkmark-circle', color: '#10B981', bg: '#D1FAE5' };
    default:
      return { name: 'notifications', color: '#6B7280', bg: '#F3F4F6' };
  }
};

export default function NotificationsScreen({ onBack, profileCompletion = 80 }: Props) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const filteredNotifications = notifications.filter(notif => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'recent') return !notif.isRead;
    if (activeFilter === 'jobs') return notif.type === 'application';
    if (activeFilter === 'reminder') return notif.type === 'reminder';
    return true;
  }).filter(notif => 
    searchQuery === '' || 
    notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    notif.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleDismiss = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search notifications..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery !== '' && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={18} color="#9CA3AF" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Profile Completion Banner */}
        {profileCompletion < 100 && (
          <View style={styles.profileBanner}>
            <View style={styles.profileBannerContent}>
              <View style={styles.profileBannerText}>
                <Text style={styles.profileBannerTitle}>Complete Your Profile</Text>
                <Text style={styles.profileBannerDesc}>
                  Your Profile is <Text style={styles.profilePercent}>{profileCompletion}% Complete</Text>
                </Text>
                <Text style={styles.profileBannerHint}>
                  For better job suggestions, complete your profile
                </Text>
              </View>
              <View style={styles.profileBannerIcon}>
                <View style={styles.bellIconContainer}>
                  <Ionicons name="notifications" size={28} color="#F59E0B" />
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.dismissBannerBtn}>
              <Ionicons name="close" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        )}

        {/* Filter Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {FILTER_TABS.map(tab => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.filterTab,
                activeFilter === tab.id && styles.filterTabActive,
              ]}
              onPress={() => setActiveFilter(tab.id)}
            >
              <Text style={[
                styles.filterTabText,
                activeFilter === tab.id && styles.filterTabTextActive,
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Notifications List */}
        <View style={styles.notificationsList}>
          {filteredNotifications.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Ionicons name="notifications-off-outline" size={48} color="#9CA3AF" />
              </View>
              <Text style={styles.emptyTitle}>No notifications</Text>
              <Text style={styles.emptyDesc}>
                You're all caught up! Check back later for updates.
              </Text>
            </View>
          ) : (
            filteredNotifications.map((notif) => {
              const iconConfig = getNotificationIcon(notif.type);
              return (
                <TouchableOpacity
                  key={notif.id}
                  style={[
                    styles.notificationCard,
                    !notif.isRead && styles.notificationCardUnread,
                  ]}
                  onPress={() => handleMarkAsRead(notif.id)}
                  activeOpacity={0.7}
                >
                  {/* Unread indicator */}
                  {!notif.isRead && <View style={styles.unreadDot} />}
                  
                  {/* Icon */}
                  <View style={[styles.notificationIcon, { backgroundColor: iconConfig.bg }]}>
                    <Ionicons name={iconConfig.name as any} size={20} color={iconConfig.color} />
                  </View>

                  {/* Content */}
                  <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{notif.title}</Text>
                    <Text style={styles.notificationDesc} numberOfLines={2}>
                      {notif.time}
                      {notif.timeHighlight && (
                        <Text style={styles.timeHighlight}> ({notif.timeHighlight})</Text>
                      )}
                      {' '}{notif.description}
                    </Text>

                    {/* Actions */}
                    {notif.actions && (
                      <View style={styles.actionButtons}>
                        {notif.actions.map((action, index) => (
                          <TouchableOpacity
                            key={index}
                            style={[
                              styles.actionBtn,
                              action.primary && styles.actionBtnPrimary,
                            ]}
                            onPress={() => {
                              if (action.label === 'Dismiss') {
                                handleDismiss(notif.id);
                              }
                            }}
                          >
                            <Text style={[
                              styles.actionBtnText,
                              action.primary && styles.actionBtnTextPrimary,
                            ]}>
                              {action.label}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: spacing.xs,
    marginRight: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
    flex: 1,
  },
  unreadBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  unreadBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  profileBanner: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    position: 'relative',
  },
  profileBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileBannerText: {
    flex: 1,
  },
  profileBannerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  profileBannerDesc: {
    fontSize: fontSize.sm,
    color: '#6B7280',
  },
  profilePercent: {
    color: '#0066FF',
    fontWeight: '600',
  },
  profileBannerHint: {
    fontSize: fontSize.xs,
    color: '#9CA3AF',
    marginTop: 4,
  },
  profileBannerIcon: {
    marginLeft: spacing.md,
  },
  bellIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dismissBannerBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    padding: spacing.xs,
  },
  filterContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  filterTab: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: spacing.sm,
  },
  filterTabActive: {
    backgroundColor: '#0066FF',
    borderColor: '#0066FF',
  },
  filterTabText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  notificationsList: {
    paddingHorizontal: spacing.lg,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    position: 'relative',
  },
  notificationCardUnread: {
    backgroundColor: '#F8FAFF',
    borderColor: '#0066FF20',
  },
  unreadDot: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.sm,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0066FF',
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  notificationDesc: {
    fontSize: fontSize.sm,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  timeHighlight: {
    color: '#0066FF',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  actionBtnPrimary: {
    backgroundColor: '#0066FF10',
    borderColor: '#0066FF30',
  },
  actionBtnText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: '#6B7280',
  },
  actionBtnTextPrimary: {
    color: '#0066FF',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: spacing.sm,
  },
  emptyDesc: {
    fontSize: fontSize.sm,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
});

