import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '@/context/StoreContext';
import { colors } from '@/constants/theme';
import { Target, TrendingUp, Bell, Search, ShieldAlert, Timer, CheckSquare, Calendar, Ban, Sparkles, ArrowRight, Plus } from 'lucide-react-native';

export default function DashboardScreen() {
  const router = useRouter();
  const { tasks } = useStore();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Sparkles color={colors.primary} size={28} />
          <Text style={styles.headerTitle}>Digital Sanctuary</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Bell color={colors.textSecondary} size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Search color={colors.textSecondary} size={24} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* ── Greeting ── */}
        <View style={styles.greetingRow}>
          <Text style={styles.greetingText}>
            Hey User, <Text style={styles.greetingHighlight}>your next break is at 4:00 PM</Text>
          </Text>
          <TouchableOpacity style={styles.profileImageContainer}>
            <Image 
              source={{uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvDiYtfOxmuaEdB3tlCtTnW36uaHp-HzUkOrK_hRB_2bwtcv1qwm2ql5HMEI1hgka0Az5qq0mv1UbdobgNY6W566-i711UNFr6SZnrfc58vDWKPJY6wVT2mCBqv2sfIieXd9Vxr3__lXr5I3s4maNdgTml_oGEdzErIVOL9JjYSLyHgBRXp-OnmBGhV0nZbRARZzUVchnWrG4g9eWOjzbwfQVcHQ-ChQ0qc1A3jae-CJVzFpBJ9B6EhLj7oixKOOSqonbl6mmmSTg'}} 
              style={styles.profileImage} 
            />
            <View style={styles.statusDot} />
          </TouchableOpacity>
        </View>

        {/* ── Metric Card ── */}
        <View style={styles.metricCard}>
          <View style={styles.badge}>
            <ShieldAlert color={colors.textSecondary} size={14} />
            <Text style={styles.badgeText}>5 Intrusions Intercepted</Text>
          </View>
          <Text style={styles.metricPrimary}>45 Minutes</Text>
          <Text style={styles.metricSecondary}>Saved from doomscrolling today</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '65%' }]} />
          </View>
        </View>

        {/* ── Action Cards ── */}
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/add-task')}>
            <Timer color={colors.primary} size={28} style={styles.actionCardIcon} />
            <Text style={styles.actionCardTitle}>Deep Work</Text>
            <Text style={styles.actionCardSubtitle}>Start 25m Pomodoro</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/timeline')}>
            <CheckSquare color={colors.primary} size={28} style={styles.actionCardIcon} />
            <Text style={styles.actionCardTitle}>Daily Goal</Text>
            <Text style={styles.actionCardSubtitle}>{completedTasks}/{totalTasks} Tasks Done</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navItemActive}>
            <Target color={colors.primary} size={24} />
            <Text style={styles.navItemTextActive}>Dashboard</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/timeline')}>
          <Calendar color={colors.textSecondary} size={24} />
          <Text style={styles.navItemText}>Timeline</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/app-blocker')}>
          <Ban color={colors.textSecondary} size={24} />
          <Text style={styles.navItemText}>Blocker</Text>
        </TouchableOpacity>
      </View>

      {/* ── FAB ── */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/add-task')}>
        <Plus color={colors.tertiary} size={32} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 20,
  },
  iconButton: {
    padding: 4,
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 120,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 40,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    maxWidth: '75%',
    lineHeight: 38,
  },
  greetingHighlight: {
    color: colors.primary,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: colors.backgroundSelected,
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.background,
  },
  metricCard: {
    backgroundColor: colors.secondary,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    marginBottom: 32,
    ...Platform.select({
      ios: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.1, shadowRadius: 24 },
      android: { elevation: 4 },
    }),
  },
  badge: {
    position: 'absolute',
    top: 24,
    right: 24,
    backgroundColor: colors.tertiary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  metricPrimary: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 32,
    marginBottom: 8,
  },
  metricSecondary: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  progressTrack: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 5,
    marginTop: 32,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.backgroundElement,
    padding: 24,
    borderRadius: 24,
    ...Platform.select({
      ios: { shadowColor: colors.textSecondary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.05, shadowRadius: 16 },
      android: { elevation: 2 },
    }),
  },
  actionCardIcon: {
    marginBottom: 16,
  },
  actionCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  actionCardSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.backgroundElement,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -10 }, shadowOpacity: 0.05, shadowRadius: 20 },
      android: { elevation: 10 },
    }),
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    width: 80,
  },
  navItemActive: {
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.secondary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  navItemText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 6,
  },
  navItemTextActive: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
  },
  fab: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 120 : 100,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.3, shadowRadius: 20 },
      android: { elevation: 8 },
    }),
  },
});
