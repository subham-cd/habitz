// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const HABITS_KEY = '@habits';
const COMPLETIONS_KEY = '@completions';

// Save habits
export const saveHabits = async (habits) => {
  try {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.error('Error saving habits:', error);
    return false;
  }
};

// Load habits
export const loadHabits = async () => {
  try {
    const data = await AsyncStorage.getItem(HABITS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading habits:', error);
    return [];
  }
};

// Save habit reminders mapping
export const saveHabitReminders = async (reminders) => {
  try {
    await AsyncStorage.setItem('@habit_reminders', JSON.stringify(reminders));
    return true;
  } catch (error) {
    console.error('Error saving reminders:', error);
    return false;
  }
};

// Load habit reminders
export const loadHabitReminders = async () => {
  try {
    const data = await AsyncStorage.getItem('@habit_reminders');
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error loading reminders:', error);
    return {};
  }
};

// Save completion (date-wise tracking)
export const saveCompletion = async (habitId, date) => {
  try {
    const completions = await loadCompletions();
    const dateKey = date.toISOString().split('T')[0]; // YYYY-MM-DD
    
    if (!completions[habitId]) {
      completions[habitId] = [];
    }
    
    if (!completions[habitId].includes(dateKey)) {
      completions[habitId].push(dateKey);
    }
    
    await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
    return true;
  } catch (error) {
    console.error('Error saving completion:', error);
    return false;
  }
};

// Remove completion
export const removeCompletion = async (habitId, date) => {
  try {
    const completions = await loadCompletions();
    const dateKey = date.toISOString().split('T')[0];
    
    if (completions[habitId]) {
      completions[habitId] = completions[habitId].filter(d => d !== dateKey);
    }
    
    await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
    return true;
  } catch (error) {
    console.error('Error removing completion:', error);
    return false;
  }
};

// Load all completions
export const loadCompletions = async () => {
  try {
    const data = await AsyncStorage.getItem(COMPLETIONS_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error loading completions:', error);
    return {};
  }
};

// Check if habit completed on specific date
export const isHabitCompleted = async (habitId, date) => {
  try {
    const completions = await loadCompletions();
    const dateKey = date.toISOString().split('T')[0];
    return completions[habitId]?.includes(dateKey) || false;
  } catch (error) {
    console.error('Error checking completion:', error);
    return false;
  }
};

// Calculate streak
export const calculateStreak = async (habitId) => {
  try {
    const completions = await loadCompletions();
    const dates = completions[habitId] || [];
    
    if (dates.length === 0) return 0;
    
    // Sort dates descending
    const sortedDates = dates.sort((a, b) => new Date(b) - new Date(a));
    
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    for (const dateStr of sortedDates) {
      const date = new Date(dateStr);
      const diffDays = Math.floor((currentDate - date) / (1000 * 60 * 60 * 24));
      
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  } catch (error) {
    console.error('Error calculating streak:', error);
    return 0;
  }
};