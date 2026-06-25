import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Platform, KeyboardAvoidingView } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '@/context/StoreContext';
import { colors } from '@/constants/theme';
import { Calendar, Clock, ChevronDown, Sparkles, X, ToggleLeft } from 'lucide-react-native';

export default function AddTaskScreen() {
  const router = useRouter();
  const { addTask } = useStore();

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('25 mins');
  const [difficulty, setDifficulty] = useState('Medium');

  const handleAddTask = () => {
    if (!title.trim()) return;

    addTask({
      title,
      time: duration,
      difficulty,
    });
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          
          {/* ── Header ── */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
              <X color={colors.textSecondary} size={24} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>New Focus Session</Text>
            <View style={styles.placeholder} />
          </View>

          {/* ── Form ── */}
          <View style={styles.form}>
            
            {/* Task Name Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>What do you want to accomplish?</Text>
              <TextInput 
                style={styles.textInput}
                placeholder="e.g. Write Introduction for Thesis"
                placeholderTextColor={colors.textSecondary}
                value={title}
                onChangeText={setTitle}
                autoFocus
              />
            </View>

            {/* Quick Selectors */}
            <View style={styles.row}>
              {/* Duration Selector */}
              <View style={[styles.inputGroup, styles.flex1]}>
                <Text style={styles.label}>Duration</Text>
                <TouchableOpacity style={styles.selector}>
                  <View style={styles.selectorLeft}>
                    <Clock color={colors.textSecondary} size={18} />
                    <Text style={styles.selectorText}>{duration}</Text>
                  </View>
                  <ChevronDown color={colors.textSecondary} size={20} />
                </TouchableOpacity>
              </View>

              {/* Cognitive Weight Selector */}
              <View style={[styles.inputGroup, styles.flex1]}>
                <Text style={styles.label}>Cognitive Weight</Text>
                <TouchableOpacity style={styles.selector}>
                  <View style={styles.selectorLeft}>
                    <Calendar color={colors.textSecondary} size={18} />
                    <Text style={styles.selectorText}>{difficulty}</Text>
                  </View>
                  <ChevronDown color={colors.textSecondary} size={20} />
                </TouchableOpacity>
              </View>
            </View>

            {/* AI Scheduling Option */}
            <View style={styles.aiToggle}>
              <View style={styles.aiLeft}>
                <View style={styles.aiIconContainer}>
                  <Sparkles color={colors.secondary} size={18} />
                </View>
                <View>
                  <Text style={styles.aiTitle}>Smart Schedule</Text>
                  <Text style={styles.aiSubtitle}>Find the optimal slot in your timeline</Text>
                </View>
              </View>
              <ToggleLeft color={colors.primary} size={32} />
            </View>
          </View>

          {/* ── Footer ── */}
          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.primaryBtn, !title.trim() && styles.primaryBtnDisabled]} 
              activeOpacity={0.8}
              onPress={handleAddTask}
              disabled={!title.trim()}
            >
              <Text style={styles.primaryBtnText}>Optimize & Schedule</Text>
              <Sparkles color={colors.tertiary} size={20} />
            </TouchableOpacity>
          </View>
          
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.backgroundElement,
  },
  closeBtn: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  placeholder: {
    width: 40,
  },
  form: {
    padding: 24,
    flex: 1,
  },
  inputGroup: {
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 12,
  },
  textInput: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    borderBottomWidth: 2,
    borderBottomColor: colors.backgroundElement,
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 20,
  },
  flex1: {
    flex: 1,
  },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.backgroundElement,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 16,
  },
  selectorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  selectorText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  aiToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    padding: 20,
    borderRadius: 20,
    marginTop: 16,
  },
  aiLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  aiIconContainer: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  aiSubtitle: {
    fontSize: 12,
    color: colors.primary,
    opacity: 0.8,
  },

  footer: {
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
  },
  primaryBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 20,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    ...Platform.select({
      ios: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 16 },
      android: { elevation: 4 },
    }),
  },
  primaryBtnDisabled: {
    opacity: 0.5,
  },
  primaryBtnText: {
    color: colors.tertiary,
    fontSize: 18,
    fontWeight: '700',
  },
});
