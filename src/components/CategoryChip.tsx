import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';

interface CategoryChipProps {
  label: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  count?: number;
  isActive?: boolean;
  onClick?: () => void;
}

export default function CategoryChip({
  label,
  iconName,
  isActive,
  onClick,
}: CategoryChipProps) {
  return (
    <TouchableOpacity
      style={[styles.container, isActive && styles.active]}
      onPress={onClick}
      activeOpacity={0.7}
    >
      {iconName && (
        <Ionicons
          name={iconName}
          size={16}
          color={isActive ? colors.primaryForeground : colors.foreground}
        />
      )}
      <Text style={[styles.label, isActive && styles.activeLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.foreground,
  },
  activeLabel: {
    color: colors.primaryForeground,
  },
});
