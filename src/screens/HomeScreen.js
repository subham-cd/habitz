// src/screens/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HabitCard from '../components/HabitCard';
import ConfettiEffect from '../components/ConfettiEffect';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import {
  loadHabits,
  loadCompletions,
  saveCompletion,
  removeCompletion,
  calculateStreak,
  saveHabits,
} from '../utils/storage';

const HomeScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState({});
  const [streaks, setStreaks] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [currentDate] = useState(new Date());
  const [showConfetti, setShowConfetti] = useState(false);

  const loadData = async () => {
    const habitsData = await loadHabits();
    const completionsData = await loadCompletions();
    
    setHabits(habitsData);
    setCompletions(completionsData);

    // Calculate streaks for all habits
    const streakData = {};
    for (const habit of habitsData) {
      streakData[habit.id] = await calculateStreak(habit.id);
    }
    setStreaks(streakData);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const isCompletedToday = (habitId) => {
    const today = currentDate.toISOString().split('T')[0];
    return completions[habitId]?.includes(today) || false;
  };

  const toggleHabit = async (habitId) => {
    const completed = isCompletedToday(habitId);
    
    if (completed) {
      await removeCompletion(habitId, currentDate);
    } else {
      await saveCompletion(habitId, currentDate);
      // Show confetti on completion!
      setShowConfetti(true);
    }
    
    await loadData();
  };

  const handleLongPress = (habit) => {
    Alert.alert(
      habit.name,
      'What would you like to do?',
      [
        {
          text: 'Edit',
          onPress: () => navigation.navigate('AddHabit', { habit, isEditing: true }),
        },
        {
          text: 'Delete',
          onPress: () => confirmDelete(habit),
          style: 'destructive',
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };

  const confirmDelete = (habit) => {
    Alert.alert(
      'Delete Habit',
      `Are you sure you want to delete "${habit.name}"? This will also delete all completion history.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: () => deleteHabit(habit.id),
          style: 'destructive',
        },
      ]
    );
  };

  const deleteHabit = async (habitId) => {
    const updatedHabits = habits.filter((h) => h.id !== habitId);
    await saveHabits(updatedHabits);
    await loadData();
  };

  const getMotivationalMessage = () => {
    const hour = currentDate.getHours();
    const completedCount = habits.filter(h => isCompletedToday(h.id)).length;
    const totalCount = habits.length;

    if (totalCount === 0) {
      return "Add your first habit! 🚀";
    }

    if (completedCount === totalCount) {
      return "All done! Amazing! 🎉";
    }

    if (hour < 12) {
      return "Build great habits ☀️";
    } else if (hour < 18) {
      return "Keep going! 💪";
    } else {
      return "Evening check-in 🌙";
    }
  };

  const getDateString = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return `${days[currentDate.getDay()]}, ${months[currentDate.getMonth()]} ${currentDate.getDate()}`;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colors.text === COLORS.white ? 'light-content' : 'dark-content'} />
      
      {/* Confetti Effect */}
      <ConfettiEffect 
        visible={showConfetti} 
        onComplete={() => setShowConfetti(false)} 
      />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.dateText, { color: colors.textSecondary }]}>{getDateString()}</Text>
          <Text style={[styles.motivationText, { color: colors.text }]} numberOfLines={1}>
            {getMotivationalMessage()}
          </Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={[styles.headerButton, { backgroundColor: colors.cardBackground }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.headerButton, { backgroundColor: colors.cardBackground }]}
            onPress={() => navigation.navigate('Stats')}
          >
            <Ionicons name="stats-chart-outline" size={22} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Habits List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {habits.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🎯</Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No habits yet</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Tap the + button below to create your first habit!
            </Text>
          </View>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={() => toggleHabit(habit.id)}
              onLongPress={() => handleLongPress(habit)}
              isCompleted={isCompletedToday(habit.id)}
              streak={streaks[habit.id] || 0}
            />
          ))
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddHabit')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color={COLORS.white} />
      </TouchableOpacity>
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
  },
  headerLeft: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateText: {
    fontSize: FONTS.sizes.small,
    marginBottom: SPACING.xs,
  },
  motivationText: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: SPACING.sm,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    marginTop: 100,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xlarge,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.medium,
    textAlign: 'center',
    lineHeight: 24,
  },
  bottomPadding: {
    height: 100,
  },
  fab: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.md,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.gradients[2][0],
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default HomeScreen;