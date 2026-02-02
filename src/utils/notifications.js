// src/utils/notifications.js
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// Request notification permissions
export const requestNotificationPermissions = async () => {
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      return false;
    }

    // For Android, create notification channel
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('habits', {
        name: 'Habit Reminders',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF6B6B',
      });
    }

    return true;
  } catch (error) {
    console.error('Error requesting notification permissions:', error);
    return false;
  }
};

// Schedule daily reminder
export const scheduleDailyReminder = async (hour = 9, minute = 0) => {
  try {
    // Cancel existing reminders first
    await cancelAllReminders();

    const trigger = {
      hour,
      minute,
      repeats: true,
    };

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Time to build habits! 🎯",
        body: "Check in with your daily habits and keep your streak alive!",
        data: { type: 'daily_reminder' },
        sound: true,
      },
      trigger,
    });

    // Save notification ID and time
    await AsyncStorage.setItem('@notification_id', notificationId);
    await AsyncStorage.setItem('@notification_time', JSON.stringify({ hour, minute }));

    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    return null;
  }
};

// Schedule habit-specific reminder
export const scheduleHabitReminder = async (habitId, habitName, hour, minute) => {
  try {
    const trigger = {
      hour,
      minute,
      repeats: true,
    };

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: `Time for: ${habitName}! 💪`,
        body: "Don't break your streak! Complete your habit now.",
        data: { type: 'habit_reminder', habitId },
        sound: true,
      },
      trigger,
    });

    return notificationId;
  } catch (error) {
    console.error('Error scheduling habit reminder:', error);
    return null;
  }
};

// Update or create habit reminder
export const updateHabitReminder = async (habitId, habitName, hour, minute, notificationId = null) => {
  try {
    // Cancel existing if present
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    }
    
    // Schedule new reminder
    const newNotificationId = await scheduleHabitReminder(habitId, habitName, hour, minute);
    return newNotificationId;
  } catch (error) {
    console.error('Error updating habit reminder:', error);
    return null;
  }
};

// Cancel all reminders
export const cancelAllReminders = async () => {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await AsyncStorage.removeItem('@notification_id');
    await AsyncStorage.removeItem('@notification_time');
    await AsyncStorage.removeItem('@habit_reminders');
  } catch (error) {
    console.error('Error canceling reminders:', error);
  }
};

// Cancel specific habit reminder
export const cancelHabitReminder = async (habitId) => {
  try {
    const reminders = await getHabitReminders();
    
    if (reminders[habitId]) {
      await Notifications.cancelScheduledNotificationAsync(reminders[habitId].notificationId);
      delete reminders[habitId];
      await AsyncStorage.setItem('@habit_reminders', JSON.stringify(reminders));
    }
  } catch (error) {
    console.error('Error canceling habit reminder:', error);
  }
};

// Get saved notification time
export const getNotificationTime = async () => {
  try {
    const timeStr = await AsyncStorage.getItem('@notification_time');
    if (timeStr) {
      return JSON.parse(timeStr);
    }
    // Return default if not set
    return { hour: 9, minute: 0 };
  } catch (error) {
    console.error('Error getting notification time:', error);
    return { hour: 9, minute: 0 };
  }
};

// Get habit reminders
export const getHabitReminders = async () => {
  try {
    const remindersStr = await AsyncStorage.getItem('@habit_reminders');
    return remindersStr ? JSON.parse(remindersStr) : {};
  } catch (error) {
    console.error('Error getting habit reminders:', error);
    return {};
  }
};

// Check if notifications are enabled
export const areNotificationsEnabled = async () => {
  try {
    const { status } = await Notifications.getPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error checking notification status:', error);
    return false;
  }
};

// Send test notification
export const sendTestNotification = async () => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Test Notification 🔔",
        body: "Your reminders are working perfectly!",
        data: { type: 'test' },
      },
      trigger: null, // Send immediately
    });
  } catch (error) {
    console.error('Error sending test notification:', error);
  }
};