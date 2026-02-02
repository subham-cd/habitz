// src/screens/StatsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import CalendarHeatmap from '../components/CalendarHeatmap';
import ProgressRing from '../components/ProgressRing';
import { loadHabits, loadCompletions, calculateStreak } from '../utils/storage';

const StatsScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState({});
  const [stats, setStats] = useState({
    totalHabits: 0,
    totalCompletions: 0,
    bestStreak: 0,
    averageCompletion: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const habitsData = await loadHabits();
    const completionsData = await loadCompletions();

    setCompletions(completionsData);

    let totalCompletions = 0;
    let bestStreak = 0;

    for (const habit of habitsData) {
      const streak = await calculateStreak(habit.id);
      if (streak > bestStreak) bestStreak = streak;
      
      const habitCompletions = completionsData[habit.id]?.length || 0;
      totalCompletions += habitCompletions;
    }

    const averageCompletion = habitsData.length > 0 
      ? Math.round((totalCompletions / habitsData.length) * 10) / 10 
      : 0;

    setHabits(habitsData);
    setStats({
      totalHabits: habitsData.length,
      totalCompletions,
      bestStreak,
      averageCompletion,
    });
  };

  const StatCard = ({ icon, title, value, color }) => (
    <View style={[styles.statCard, { backgroundColor: color }]}>
      <Ionicons name={icon} size={32} color={COLORS.white} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const getTodayCompleted = () => {
    const today = new Date().toISOString().split('T')[0];
    let count = 0;
    Object.keys(completions).forEach((habitId) => {
      if (completions[habitId]?.includes(today)) {
        count++;
      }
    });
    return count;
  };

  const getTodayCompletionRate = () => {
    return getTodayCompleted();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Statistics</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Today's Progress Ring */}
        {habits.length > 0 && (
          <View style={styles.progressSection}>
            <ProgressRing
              size={140}
              strokeWidth={14}
              progress={Math.round((getTodayCompletionRate() / habits.length) * 100)}
              color={COLORS.gradients[2][0]}
              text={`${getTodayCompleted()}/${habits.length}`}
              subtext="Today's habits"
              subtextColor={colors.textSecondary}
            />
          </View>
        )}

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="calendar"
            title="Total Habits"
            value={stats.totalHabits}
            color={COLORS.gradients[0][0]}
          />
          <StatCard
            icon="checkmark-done"
            title="Completions"
            value={stats.totalCompletions}
            color={COLORS.gradients[2][0]}
          />
          <StatCard
            icon="flame"
            title="Best Streak"
            value={stats.bestStreak}
            color={COLORS.gradients[4][0]}
          />
          <StatCard
            icon="trophy"
            title="Avg/Habit"
            value={stats.averageCompletion}
            color={COLORS.gradients[5][0]}
          />
        </View>

        {/* Calendar Heatmap */}
        <CalendarHeatmap completions={completions} />

        {/* Motivational Message */}
        <View style={[styles.messageCard, { backgroundColor: colors.cardBackground }]}>
          <Text style={styles.messageEmoji}>🎯</Text>
          <Text style={[styles.messageTitle, { color: colors.text }]}>Keep Going!</Text>
          <Text style={[styles.messageText, { color: colors.textSecondary }]}>
            {stats.totalCompletions === 0
              ? "Start completing habits to see your progress!"
              : stats.bestStreak > 10
              ? "You're on fire! Keep that streak alive! 🔥"
              : "Every day is a new opportunity to grow! 💪"}
          </Text>
        </View>

        {/* Habits List with Streaks */}
        {habits.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Habits</Text>
            {habits.map((habit) => (
              <View key={habit.id} style={[styles.habitItem, { backgroundColor: colors.cardBackground }]}>
                <View style={styles.habitInfo}>
                  <View
                    style={[
                      styles.habitIcon,
                      { backgroundColor: COLORS.gradients[habit.colorIndex][0] },
                    ]}
                  >
                    <Ionicons name={habit.icon} size={20} color={COLORS.white} />
                  </View>
                  <Text style={[styles.habitName, { color: colors.text }]}>{habit.name}</Text>
                </View>
                <Text style={[styles.habitStreak, { color: colors.textSecondary }]}>🔥 Streak tracking</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xl + 20,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  progressSection: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SPACING.md,
    gap: SPACING.md,
  },
  statCard: {
    width: '47%',
    padding: SPACING.lg,
    borderRadius: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONTS.sizes.xxlarge,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: SPACING.sm,
  },
  statTitle: {
    fontSize: FONTS.sizes.small,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: SPACING.xs,
  },
  messageCard: {
    margin: SPACING.md,
    padding: SPACING.lg,
    borderRadius: 16,
    alignItems: 'center',
  },
  messageEmoji: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  messageTitle: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  messageText: {
    fontSize: FONTS.sizes.medium,
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
  },
  habitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },
  habitInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  habitIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  habitName: {
    fontSize: FONTS.sizes.medium,
    fontWeight: '600',
    flex: 1,
  },
  habitStreak: {
    fontSize: FONTS.sizes.small,
  },
  bottomPadding: {
    height: 40,
  },
});

export default StatsScreen;