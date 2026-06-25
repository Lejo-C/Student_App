import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore, Task } from '@/context/StoreContext';
import { colors } from '@/constants/theme';
import { Coffee, Clock, Unlock, Lock, Target, Calendar, Ban, Settings } from 'lucide-react-native';

export default function TimelineScreen() {
  const router = useRouter();
  const { tasks } = useStore();

  const renderTask = (task: Task) => {
    if (task.type === 'break') {
      return (
        <View key={task.id} style={styles.timelineItem}>
          <View style={[styles.timelineDot, { backgroundColor: colors.neutral }]} />
          <TouchableOpacity style={[styles.card, styles.cardBreak]} activeOpacity={0.9}>
            <View style={styles.cardHeader}>
              <View style={styles.breakLeft}>
                <View style={styles.breakIconContainer}>
                  <Coffee color={colors.textSecondary} size={24} />
                </View>
                <View>
                  <Text style={styles.cardTitle}>{task.title}</Text>
                  <View style={styles.timeRow}>
                    <Clock color={colors.textSecondary} size={14} />
                    <Text style={styles.timeTextSmall}>{task.time}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardRightTopHorizontal}>
                <View style={styles.tagUnlockedContainer}>
                  <Text style={styles.tagUnlockedText}>{task.difficulty}</Text>
                </View>
                <Unlock color={colors.textSecondary} size={18} />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      );
    }

    if (task.type === 'active') {
      return (
        <View key={task.id} style={styles.timelineItem}>
          <View style={[styles.timelineDot, styles.timelineDotActive]} />
          <TouchableOpacity style={[styles.card, styles.cardActive]} activeOpacity={0.9}>
            <View style={styles.cardHeader}>
              <View>
                <View style={styles.tagActiveContainer}>
                  <Text style={styles.tagActiveText}>Active Session</Text>
                </View>
                <Text style={[styles.cardTitle, { color: colors.tertiary }]}>{task.title}</Text>
              </View>
              <View style={styles.cardRightTop}>
                <View style={styles.tagHardContainer}>
                  <Text style={styles.tagHardText}>{task.difficulty}</Text>
                </View>
                <Lock color={colors.tertiary} size={18} />
              </View>
            </View>

            <View style={styles.timeRow}>
              <Clock color={colors.secondary} size={16} />
              <Text style={[styles.timeText, { color: colors.secondary }]}>{task.time}</Text>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressLabels}>
                <Text style={styles.progressLabel}>45 mins remaining</Text>
                <Text style={styles.progressLabel}>50%</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '50%' }]} />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View key={task.id} style={styles.timelineItem}>
        <View style={styles.timelineDot} />
        <TouchableOpacity style={[styles.card, styles.cardFuture]} activeOpacity={0.9}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>{task.title}</Text>
              <View style={styles.timeRow}>
                <Clock color={colors.textSecondary} size={14} />
                <Text style={styles.timeTextSmall}>{task.time}</Text>
              </View>
            </View>
            <View style={styles.tagEasyContainer}>
              <Text style={styles.tagEasyText}>{task.difficulty}</Text>
            </View>
          </View>
          
          {(task.tag1 || task.tag2) && (
            <View style={styles.hashtags}>
              {task.tag1 && <View style={styles.hashtagContainer}><Text style={styles.hashtagText}>{task.tag1}</Text></View>}
              {task.tag2 && <View style={styles.hashtagContainer}><Text style={styles.hashtagText}>{task.tag2}</Text></View>}
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.profileImageContainer}>
            <Image 
              source={{uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvDiYtfOxmuaEdB3tlCtTnW36uaHp-HzUkOrK_hRB_2bwtcv1qwm2ql5HMEI1hgka0Az5qq0mv1UbdobgNY6W566-i711UNFr6SZnrfc58vDWKPJY6wVT2mCBqv2sfIieXd9Vxr3__lXr5I3s4maNdgTml_oGEdzErIVOL9JjYSLyHgBRXp-OnmBGhV0nZbRARZzUVchnWrG4g9eWOjzbwfQVcHQ-ChQ0qc1A3jae-CJVzFpBJ9B6EhLj7oixKOOSqonbl6mmmSTg'}} 
              style={styles.profileImage} 
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Study Sanctuary</Text>
        </View>
        <TouchableOpacity style={styles.iconButton}>
          <Settings color={colors.textSecondary} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* ── Section Header ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.title}>Today's Focus Timeline</Text>
          <Text style={styles.subtitle}>Stay on track with your academic flow.</Text>
        </View>

        {/* ── Timeline Container ── */}
        <View style={styles.timelineContainer}>
          <View style={styles.timelineLine} />

          {tasks.map(renderTask)}
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/dashboard')}>
          <Target color={colors.textSecondary} size={24} />
          <Text style={styles.navItemText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navItemActive}>
            <Calendar color={colors.primary} size={24} />
            <Text style={styles.navItemTextActive}>Timeline</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/app-blocker')}>
          <Ban color={colors.textSecondary} size={24} />
          <Text style={styles.navItemText}>Blocker</Text>
        </TouchableOpacity>
      </View>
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
    paddingVertical: 16,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  profileImageContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: colors.backgroundSelected,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  iconButton: {
    padding: 4,
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 120,
  },
  sectionHeader: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  timelineContainer: {
    paddingLeft: 24,
  },
  timelineLine: {
    position: 'absolute',
    left: 28,
    top: 24,
    bottom: 24,
    width: 2,
    backgroundColor: colors.neutral,
    opacity: 0.3,
  },
  timelineItem: {
    position: 'relative',
    marginBottom: 32,
  },
  timelineDot: {
    position: 'absolute',
    left: -24,
    top: 32,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.neutral,
    zIndex: 1,
    transform: [{ translateX: -4 }],
  },
  timelineDotActive: {
    backgroundColor: colors.primary,
    width: 14,
    height: 14,
    borderRadius: 7,
    left: -26,
    transform: [{ translateX: -4 }],
    borderWidth: 3,
    borderColor: colors.background,
  },
  card: {
    borderRadius: 24,
    padding: 24,
    marginLeft: 24,
  },
  cardBreak: {
    backgroundColor: colors.backgroundElement,
  },
  cardFuture: {
    backgroundColor: colors.backgroundElement,
  },
  cardActive: {
    backgroundColor: colors.primary,
    ...Platform.select({
      ios: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.2, shadowRadius: 24 },
      android: { elevation: 6 },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  breakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  breakIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timeTextSmall: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  timeText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 24,
  },
  cardRightTop: {
    alignItems: 'flex-end',
    gap: 8,
  },
  cardRightTopHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tagActiveContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  tagActiveText: {
    fontSize: 12,
    color: colors.tertiary,
    fontWeight: '700',
  },
  tagHardContainer: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagHardText: {
    fontSize: 12,
    color: colors.tertiary,
    fontWeight: '600',
  },
  tagUnlockedContainer: {
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagUnlockedText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  tagEasyContainer: {
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagEasyText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '600',
  },
  progressTrack: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.tertiary,
    borderRadius: 4,
  },
  hashtags: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  hashtagContainer: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  hashtagText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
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
});
