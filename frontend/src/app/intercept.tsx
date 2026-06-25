import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/theme';
import { Hourglass, GraduationCap, ArrowRight } from 'lucide-react-native';

export default function InterceptScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* ── Main Content ── */}
        <View style={styles.content}>
          <Hourglass color={colors.textSecondary} size={80} style={styles.icon} />
          <Text style={styles.headline}>
            Bro, you have a Data Structures Assignment to do right now.
          </Text>
          <Text style={styles.subtext}>
            Why are you opening Instagram? Go finish your work. Your next scheduled break is at 4:00 PM.
          </Text>

          {/* ── Primary Action ── */}
          <TouchableOpacity 
            style={styles.primaryButton} 
            activeOpacity={0.9}
            onPress={() => router.back()}
          >
            <GraduationCap color={colors.tertiary} size={24} />
            <Text style={styles.buttonText}>Back to Studying</Text>
            <ArrowRight color={colors.tertiary} size={24} />
          </TouchableOpacity>

          {/* ── Progress Visual ── */}
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '65%' }]} />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabelLeft}>Task progress</Text>
              <Text style={styles.progressLabelRight}>65%</Text>
            </View>
          </View>
        </View>

        {/* ── Secondary Action ── */}
        <View style={styles.secondaryActionContainer}>
          <View style={styles.dragHandle} />
          <TouchableOpacity style={styles.bypassButton}>
            <Text style={styles.bypassText}>Emergency bypass (I really need this)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  icon: {
    opacity: 0.5,
    marginBottom: 32,
  },
  headline: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 24,
  },
  subtext: {
    fontSize: 18,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 48,
    maxWidth: '90%',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 32,
    width: '100%',
    gap: 16,
    ...Platform.select({
      ios: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.2, shadowRadius: 24 },
      android: { elevation: 4 },
    }),
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.tertiary,
  },
  progressContainer: {
    width: '100%',
    marginTop: 48,
  },
  progressTrack: {
    width: '100%',
    height: 10,
    backgroundColor: colors.backgroundSelected,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabelLeft: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  progressLabelRight: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  secondaryActionContainer: {
    alignItems: 'center',
    width: '100%',
    paddingBottom: Platform.OS === 'ios' ? 48 : 32,
  },
  dragHandle: {
    width: 48,
    height: 6,
    backgroundColor: colors.textSecondary,
    opacity: 0.3,
    borderRadius: 3,
    marginBottom: 24,
  },
  bypassButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  bypassText: {
    fontSize: 14,
    color: colors.textSecondary,
    opacity: 0.8,
  },
});
