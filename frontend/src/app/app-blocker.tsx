import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Platform, TextInput, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '@/context/StoreContext';
import { colors } from '@/constants/theme';
import { ShieldAlert, Search, Info, Target, Calendar, Ban, Camera, Music, MessageSquare, PlaySquare, Smile, ToggleLeft, ToggleRight } from 'lucide-react-native';

const IconMap: Record<string, React.ElementType> = {
  Camera,
  Music,
  MessageSquare,
  PlaySquare,
  Smile,
};

export default function AppBlockerScreen() {
  const router = useRouter();
  const { apps, toggleApp } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = apps.filter(app => app.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <SafeAreaView style={styles.safe}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Distraction Shield</Text>
          <Text style={styles.subtitle}>Select apps to block during focus sessions.</Text>
        </View>
        <TouchableOpacity style={styles.shieldIconContainer}>
          <ShieldAlert color={colors.primary} size={28} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* ── Search Bar ── */}
        <View style={styles.searchContainer}>
          <Search color={colors.textSecondary} size={20} style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search apps..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* ── App List ── */}
        <View style={styles.appList}>
          <Text style={styles.sectionTitle}>Installed Apps</Text>

          {filteredApps.map((app) => {
            const AppIcon = IconMap[app.icon] || Smile;
            return (
              <View key={app.id} style={[styles.appItem, { opacity: app.enabled ? 1 : 0.6 }]}>
                <View style={styles.appItemLeft}>
                  <View style={[styles.appIconContainer, { backgroundColor: app.bgColor }]}>
                    <AppIcon color={app.color} size={24} />
                  </View>
                  <View>
                    <Text style={styles.appName}>{app.name}</Text>
                    <Text style={styles.appCategory}>{app.category}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => toggleApp(app.id)}>
                  {app.enabled ? (
                    <ToggleRight color={colors.primary} size={32} />
                  ) : (
                    <ToggleLeft color={colors.textSecondary} size={32} />
                  )}
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* ── Informational Card ── */}
        <View style={styles.infoCard}>
          <Info color={colors.primary} size={24} style={styles.infoIcon} />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>How it works</Text>
            <Text style={styles.infoText}>
              Blocked apps will be inaccessible during your scheduled focus sessions. You can toggle them manually at any time.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/dashboard')}>
          <Target color={colors.textSecondary} size={24} />
          <Text style={styles.navItemText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/timeline')}>
          <Calendar color={colors.textSecondary} size={24} />
          <Text style={styles.navItemText}>Timeline</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItemActive}>
          <Ban color={colors.primary} size={24} />
          <Text style={styles.navItemTextActive}>Blocker</Text>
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
    paddingVertical: 20,
    backgroundColor: colors.background,
  },
  headerLeft: {
    flexDirection: 'column',
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
  },
  shieldIconContainer: {
    padding: 12,
    backgroundColor: colors.secondary,
    borderRadius: 16,
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundElement,
    borderRadius: 16,
    paddingHorizontal: 20,
    height: 56,
    marginBottom: 32,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 16 },
      android: { elevation: 2 },
    }),
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  appList: {
    gap: 16,
    marginBottom: 48,
  },
  appItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.backgroundElement,
    padding: 20,
    borderRadius: 24,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.03, shadowRadius: 16 },
      android: { elevation: 2 },
    }),
  },
  appItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  appIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  appCategory: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: colors.secondary,
    padding: 24,
    borderRadius: 24,
    gap: 20,
    alignItems: 'flex-start',
  },
  infoIcon: {
    marginTop: 2,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: colors.primary,
    opacity: 0.8,
    lineHeight: 22,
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
