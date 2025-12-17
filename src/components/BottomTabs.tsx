import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize } from '../theme/colors';

export type TabId = 'home' | 'jobs' | 'schedule' | 'applications' | 'profile';

interface BottomTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: keyof typeof Ionicons.glyphMap; iconFilled: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'home', label: 'Home', icon: 'home-outline', iconFilled: 'home' },
  { id: 'jobs', label: 'Jobs', icon: 'briefcase-outline', iconFilled: 'briefcase' },
  { id: 'schedule', label: 'Schedule', icon: 'calendar-outline', iconFilled: 'calendar' },
  { id: 'applications', label: 'Applied', icon: 'document-text-outline', iconFilled: 'document-text' },
  { id: 'profile', label: 'Profile', icon: 'person-outline', iconFilled: 'person' },
];

export default function BottomTabs({ activeTab, onTabChange }: BottomTabsProps) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabChange(tab.id)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isActive ? tab.iconFilled : tab.icon}
              size={22}
              color={isActive ? colors.primary : colors.mutedForeground}
            />
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: colors.card,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  label: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  activeLabel: {
    color: colors.primary,
    fontWeight: '500',
  },
});
