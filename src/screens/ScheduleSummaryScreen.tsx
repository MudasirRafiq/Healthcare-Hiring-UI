import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { paymentMethods, PaymentMethod, formatTime } from '../data/scheduleData';
import { useSchedule } from '../context/ScheduleContext';

interface ScheduleSummaryScreenProps {
  onBack: () => void;
  onConfirm: () => void;
}

export default function ScheduleSummaryScreen({
  onBack,
  onConfirm,
}: ScheduleSummaryScreenProps) {
  const {
    selectedPreceptor,
    selectedDate,
    selectedTime,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    confirmBooking,
    resetBooking,
  } = useSchedule();

  const [isProcessing, setIsProcessing] = useState(false);

  if (!selectedPreceptor || !selectedDate || !selectedTime) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Schedule Summary</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={colors.muted} />
          <Text style={styles.errorText}>No booking information found</Text>
          <TouchableOpacity style={styles.errorButton} onPress={onBack}>
            <Text style={styles.errorButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Format date for display
  const formatDisplayDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Calculate fees
  const sessionFee = selectedPreceptor.hourlyRate;
  const platformFee = Math.round(sessionFee * 0.05); // 5% platform fee
  const totalAmount = sessionFee + platformFee;

  const handleConfirm = async () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Payment Method Required', 'Please select a payment method to continue.');
      return;
    }

    setIsProcessing(true);

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const success = confirmBooking();

    setIsProcessing(false);

    if (success) {
      resetBooking();
      onConfirm();
    } else {
      Alert.alert('Booking Failed', 'Something went wrong. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Schedule Summary</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Session Details Card */}
        <View style={styles.sessionCard}>
          <Text style={styles.cardTitle}>Session Details</Text>
          
          <View style={styles.preceptorRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {selectedPreceptor.name.split(' ').map((n) => n[0]).join('')}
              </Text>
            </View>
            <View style={styles.preceptorInfo}>
              <Text style={styles.preceptorName}>{selectedPreceptor.name}</Text>
              <Text style={styles.preceptorTitle}>{selectedPreceptor.title}</Text>
              <View style={styles.specialtyRow}>
                {selectedPreceptor.specialty.slice(0, 2).map((spec, index) => (
                  <View key={index} style={styles.specialtyBadge}>
                    <Text style={styles.specialtyBadgeText}>{spec}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Date & Time */}
          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDisplayDate(selectedDate)}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="time-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>{selectedTime}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="hourglass-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>1 Hour</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIconContainer}>
              <Ionicons name="videocam-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Session Type</Text>
              <Text style={styles.detailValue}>Video Call</Text>
            </View>
          </View>
        </View>

        {/* Payment Method Card */}
        <View style={styles.paymentCard}>
          <Text style={styles.cardTitle}>Payment Method</Text>

          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentOption,
                selectedPaymentMethod?.id === method.id && styles.paymentOptionSelected,
              ]}
              onPress={() => setSelectedPaymentMethod(method)}
            >
              <View style={styles.radioOuter}>
                {selectedPaymentMethod?.id === method.id && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <View style={styles.paymentIconContainer}>
                <Ionicons
                  name={method.icon as any}
                  size={24}
                  color={selectedPaymentMethod?.id === method.id ? colors.primary : colors.foreground}
                />
              </View>
              <View style={styles.paymentInfo}>
                <Text
                  style={[
                    styles.paymentName,
                    selectedPaymentMethod?.id === method.id && styles.paymentNameSelected,
                  ]}
                >
                  {method.name}
                </Text>
                <Text style={styles.paymentDetails}>{method.details}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Payment Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Session Fee (1 hour)</Text>
            <Text style={styles.summaryValue}>${sessionFee.toFixed(2)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Platform Fee</Text>
            <Text style={styles.summaryValue}>${platformFee.toFixed(2)}</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* Cancellation Policy */}
        <View style={styles.policyNote}>
          <Ionicons name="information-circle-outline" size={16} color={colors.mutedForeground} />
          <Text style={styles.policyText}>
            Free cancellation up to 24 hours before your session. After that, a 50% fee applies.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={onBack}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.confirmButton,
            (!selectedPaymentMethod || isProcessing) && styles.confirmButtonDisabled,
          ]}
          onPress={handleConfirm}
          disabled={!selectedPaymentMethod || isProcessing}
        >
          <LinearGradient
            colors={selectedPaymentMethod ? ['#10B981', '#059669'] : ['#CCCCCC', '#BBBBBB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.confirmGradient}
          >
            {isProcessing ? (
              <Text style={styles.confirmButtonText}>Processing...</Text>
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                <Text style={styles.confirmButtonText}>Confirm & Schedule</Text>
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
    padding: spacing.md,
    paddingBottom: 120,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  errorText: {
    fontSize: fontSize.base,
    color: colors.mutedForeground,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  errorButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  errorButtonText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '500',
  },
  sessionCard: {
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
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.lg,
  },
  preceptorRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  preceptorInfo: {
    flex: 1,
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
  specialtyRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  specialtyBadge: {
    backgroundColor: '#10B98115',
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  specialtyBadgeText: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  detailIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
  },
  detailValue: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.foreground,
  },
  paymentCard: {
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
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  paymentOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}05`,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  paymentIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.foreground,
  },
  paymentNameSelected: {
    color: colors.primary,
  },
  paymentDetails: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  summaryCard: {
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
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: fontSize.base,
    color: colors.mutedForeground,
  },
  summaryValue: {
    fontSize: fontSize.base,
    color: colors.foreground,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  totalLabel: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.foreground,
  },
  totalValue: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: '#10B981',
  },
  policyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: `${colors.primary}08`,
    borderRadius: borderRadius.lg,
  },
  policyText: {
    flex: 1,
    fontSize: fontSize.xs,
    color: colors.mutedForeground,
    lineHeight: 18,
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

