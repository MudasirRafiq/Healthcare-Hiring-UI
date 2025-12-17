import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { useSchedule } from '../context/ScheduleContext';
import { ScheduleEvent } from '../data/scheduleData';

interface AddEventScreenProps {
  onBack: () => void;
  initialDate?: string;
}

const eventTypes: { id: ScheduleEvent['type']; label: string; color: string }[] = [
  { id: 'personal', label: 'Personal', color: '#A855F7' },
  { id: 'interview', label: 'Interview', color: '#6366F1' },
  { id: 'meeting', label: 'Meeting', color: '#F59E0B' },
];

export default function AddEventScreen({ onBack, initialDate }: AddEventScreenProps) {
  const { addEvent } = useSchedule();
  
  const today = new Date().toISOString().split('T')[0];
  
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(initialDate || today);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [eventType, setEventType] = useState<ScheduleEvent['type']>('personal');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      return;
    }

    addEvent({
      title: title.trim(),
      date,
      startTime,
      endTime,
      type: eventType,
      description: description.trim() || undefined,
    });

    onBack();
  };

  // Time options for picker
  const timeOptions = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
  ];

  const formatTimeDisplay = (time: string): string => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="close" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Event</Text>
        <TouchableOpacity
          style={[styles.saveButton, !title.trim() && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!title.trim()}
        >
          <Text style={[styles.saveButtonText, !title.trim() && styles.saveButtonTextDisabled]}>
            Save
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Title Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Event Title</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter event title"
            placeholderTextColor={colors.mutedForeground}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* Event Type */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Event Type</Text>
          <View style={styles.typeContainer}>
            {eventTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeChip,
                  eventType === type.id && { backgroundColor: type.color, borderColor: type.color },
                ]}
                onPress={() => setEventType(type.id)}
              >
                <Text
                  style={[
                    styles.typeChipText,
                    eventType === type.id && styles.typeChipTextActive,
                  ]}
                >
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Date</Text>
          <View style={styles.dateInputContainer}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            <TextInput
              style={styles.dateInput}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.mutedForeground}
              value={date}
              onChangeText={setDate}
            />
          </View>
        </View>

        {/* Time Selection */}
        <View style={styles.timeRow}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.inputLabel}>Start Time</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.timeScroll}
            >
              {timeOptions.map((time) => (
                <TouchableOpacity
                  key={`start-${time}`}
                  style={[
                    styles.timeChip,
                    startTime === time && styles.timeChipActive,
                  ]}
                  onPress={() => {
                    setStartTime(time);
                    // Auto-adjust end time if needed
                    const startHour = parseInt(time.split(':')[0]);
                    const endHour = parseInt(endTime.split(':')[0]);
                    if (endHour <= startHour) {
                      setEndTime(`${(startHour + 1).toString().padStart(2, '0')}:00`);
                    }
                  }}
                >
                  <Text
                    style={[
                      styles.timeChipText,
                      startTime === time && styles.timeChipTextActive,
                    ]}
                  >
                    {formatTimeDisplay(time)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        <View style={styles.timeRow}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.inputLabel}>End Time</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.timeScroll}
            >
              {timeOptions.map((time) => (
                <TouchableOpacity
                  key={`end-${time}`}
                  style={[
                    styles.timeChip,
                    endTime === time && styles.timeChipActive,
                  ]}
                  onPress={() => setEndTime(time)}
                >
                  <Text
                    style={[
                      styles.timeChipText,
                      endTime === time && styles.timeChipTextActive,
                    ]}
                  >
                    {formatTimeDisplay(time)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Description (optional)</Text>
          <TextInput
            style={[styles.textInput, styles.textArea]}
            placeholder="Add notes or details..."
            placeholderTextColor={colors.mutedForeground}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onBack}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.confirmButton, !title.trim() && styles.confirmButtonDisabled]}
          onPress={handleSave}
          disabled={!title.trim()}
        >
          <LinearGradient
            colors={title.trim() ? ['#6366F1', '#8B5CF6'] : ['#CCCCCC', '#BBBBBB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.confirmGradient}
          >
            <Ionicons name="checkmark" size={20} color="#FFFFFF" />
            <Text style={styles.confirmButtonText}>Save Event</Text>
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
  saveButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.primary,
  },
  saveButtonTextDisabled: {
    color: colors.mutedForeground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: 120,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  textInput: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.base,
    color: colors.foreground,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    minHeight: 100,
    paddingTop: spacing.md,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeChip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
  },
  typeChipText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    color: colors.mutedForeground,
  },
  typeChipTextActive: {
    color: '#FFFFFF',
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateInput: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.foreground,
  },
  timeRow: {
    marginBottom: spacing.md,
  },
  timeScroll: {
    gap: spacing.sm,
  },
  timeChip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  timeChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeChipText: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
  timeChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelButtonText: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.mutedForeground,
  },
  confirmButton: {
    flex: 2,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  confirmButtonDisabled: {
    opacity: 0.7,
  },
  confirmGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  confirmButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

