import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { Sparkles } from 'lucide-react-native';

const heroImage = { uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFh699p2aLz9O1H9_DIt3m24TqjZ2g1B_Z5R2Y0Q9Vz9D2Kj4w9Y5X4Q9L7D7H5Z8W6T3M9P1R3Y4W6T7M9P1R3Y4W6T7M9P1R3Y4W6T7M9P1R3Y4' };

export default function LandingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <Sparkles color={colors.primary} size={28} />
        <Text style={styles.headerTitle}>Digital Sanctuary</Text>
      </View>

      {/* ── Hero card ── */}
      <View style={styles.heroCard}>
        <Image source={heroImage} style={styles.heroImage} resizeMode="contain" />
      </View>

      {/* ── Body ── */}
      <View style={styles.body}>
        <Text style={styles.headline}>Start your focus session</Text>
        <Text style={styles.subheadline}>
          Reclaim your productivity in our quiet digital sanctuary.
        </Text>

        {/* Google sign-in button */}
        <TouchableOpacity style={styles.googleBtn} activeOpacity={0.85} onPress={() => router.push('/dashboard')}>
          <Text style={styles.googleBtnText}>Sign in with Google</Text>
        </TouchableOpacity>

        {/* Create account */}
        <Text style={styles.createAccount}>
          New here?{' '}
          <Text style={styles.createAccountLink} onPress={() => router.push('/dashboard')}>
            Create an account
          </Text>
        </Text>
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
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 32,
    paddingVertical: 24,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  heroCard: {
    flex: 1,
    backgroundColor: colors.backgroundElement,
    marginHorizontal: 32,
    marginTop: 8,
    marginBottom: 40,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  body: {
    paddingHorizontal: 32,
    paddingBottom: 48,
    alignItems: 'center',
  },
  headline: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 16,
  },
  subheadline: {
    fontSize: 18,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 48,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 32,
    width: '100%',
    marginBottom: 24,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 4,
  },
  googleBtnText: {
    color: colors.tertiary,
    fontSize: 18,
    fontWeight: '700',
  },
  createAccount: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  createAccountLink: {
    color: colors.primary,
    fontWeight: '700',
  },
});