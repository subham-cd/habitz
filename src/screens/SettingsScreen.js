// src/screens/SettingsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  Alert,
  Platform,
  Linking,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import {
  requestNotificationPermissions,
  scheduleDailyReminder,
  cancelAllReminders,
  getNotificationTime,
  areNotificationsEnabled,
  sendTestNotification,
} from '../utils/notifications';

// App Configuration - FINAL VERSION
const APP_CONFIG = {
  appName: 'Habitz',
  version: '1.0.0',
  supportEmail: 'subham0506singh@gmail.com',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.subham.habitz',
  privacyPolicyUrl: 'https://subham-cd.github.io/habitz-privacy/',
  websiteUrl: 'https://github.com/subham-cd/habitz-privacy',
};

const SettingsScreen = ({ navigation }) => {
  const { isDark, toggleTheme, colors } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState({ hour: 9, minute: 0 });

  useEffect(() => {
    checkNotificationStatus();
  }, []);

  // Prevent reloading on screen focus
  const checkNotificationStatus = async () => {
    const enabled = await areNotificationsEnabled();
    setNotificationsEnabled(enabled);
    
    if (enabled) {
      const time = await getNotificationTime();
      // Only set if we have valid stored time
      if (time && time.hour !== undefined && time.minute !== undefined) {
        setReminderTime(time);
      }
    }
  };

  const handleToggleNotifications = async (value) => {
    if (value) {
      const granted = await requestNotificationPermissions();
      
      if (granted) {
        await scheduleDailyReminder(reminderTime.hour, reminderTime.minute);
        setNotificationsEnabled(true);
        Alert.alert('Success! 🎉', 'Daily reminders have been enabled.');
      } else {
        Alert.alert(
          'Permission Required',
          'Please enable notifications in your device settings to use reminders.',
          [{ text: 'OK' }]
        );
      }
    } else {
      await cancelAllReminders();
      setNotificationsEnabled(false);
      Alert.alert('Disabled', 'Daily reminders have been turned off.');
    }
  };

  const handleChangeReminderTime = () => {
    Alert.alert(
      'Change Reminder Time',
      'Select when you want to be reminded:',
      [
        {
          text: 'Morning (9:00 AM)',
          onPress: async () => {
            const newTime = { hour: 9, minute: 0 };
            setReminderTime(newTime);
            if (notificationsEnabled) {
              await scheduleDailyReminder(9, 0);
              Alert.alert('Updated! ✅', 'Reminder set for 9:00 AM daily.');
            }
          },
        },
        {
          text: 'Afternoon (2:00 PM)',
          onPress: async () => {
            const newTime = { hour: 14, minute: 0 };
            setReminderTime(newTime);
            if (notificationsEnabled) {
              await scheduleDailyReminder(14, 0);
              Alert.alert('Updated! ✅', 'Reminder set for 2:00 PM daily.');
            }
          },
        },
        {
          text: 'Evening (8:00 PM)',
          onPress: async () => {
            const newTime = { hour: 20, minute: 0 };
            setReminderTime(newTime);
            if (notificationsEnabled) {
              await scheduleDailyReminder(20, 0);
              Alert.alert('Updated! ✅', 'Reminder set for 8:00 PM daily.');
            }
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleTestNotification = async () => {
    if (!notificationsEnabled) {
      Alert.alert('Enable Notifications', 'Please enable notifications first.');
      return;
    }
    
    await sendTestNotification();
    Alert.alert('Test Sent! 🔔', 'Check your notifications in a few seconds.');
  };

  const formatTime = (hour, minute) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
  };

  const handleRateApp = () => {
    Alert.alert(
      'Rate Habitz ⭐',
      'Enjoying the app? Please rate us on Play Store!',
      [
        {
          text: 'Rate Now',
          onPress: () => {
            Linking.openURL(APP_CONFIG.playStoreUrl).catch(() => {
              Alert.alert('Coming Soon', 'App will be available on Play Store soon!');
            });
          },
        },
        { text: 'Maybe Later', style: 'cancel' },
      ]
    );
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: `Check out ${APP_CONFIG.appName}! 🎯\n\nBuild better habits and track your progress daily.\n\nDownload now: ${APP_CONFIG.playStoreUrl}`,
        title: APP_CONFIG.appName,
      });
    } catch (error) {
      console.error('Error sharing app:', error);
    }
  };

  const handleContactUs = () => {
    Alert.alert(
      'Contact Us 📧',
      'Send us your feedback or get support!',
      [
        {
          text: 'Send Email',
          onPress: () => {
            const subject = encodeURIComponent(`${APP_CONFIG.appName} Support`);
            const body = encodeURIComponent(`Hi Habitz Team,\n\n[Your message here]\n\n---\nApp Version: ${APP_CONFIG.version}\nDevice: ${Platform.OS}\n`);
            Linking.openURL(`mailto:${APP_CONFIG.supportEmail}?subject=${subject}&body=${body}`).catch(() => {
              Alert.alert('Error', 'Unable to open email app. Please email us at: ' + APP_CONFIG.supportEmail);
            });
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handlePrivacyPolicy = () => {
    Linking.openURL(APP_CONFIG.privacyPolicyUrl).catch(() => {
      Alert.alert('Error', 'Unable to open privacy policy. Please check your internet connection.');
    });
  };

  const SettingItem = ({ icon, title, subtitle, onPress, showSwitch, switchValue }) => (
    <TouchableOpacity 
      style={[styles.settingItem, { backgroundColor: colors.cardBackground }]}
      onPress={onPress}
      disabled={showSwitch}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, { backgroundColor: COLORS.gradients[2][0] }]}>
          <Ionicons name={icon} size={24} color={COLORS.white} />
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {showSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onPress}
          trackColor={{ false: colors.border, true: COLORS.gradients[2][0] }}
          thumbColor={COLORS.white}
        />
      ) : (
        <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Appearance Section */}
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          APPEARANCE
        </Text>
        
        <SettingItem
          icon="moon"
          title="Dark Mode"
          subtitle={isDark ? "Enabled" : "Disabled"}
          onPress={toggleTheme}
          showSwitch
          switchValue={isDark}
        />

        {/* Notifications Section */}
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          REMINDERS
        </Text>
        
        <SettingItem
          icon="notifications"
          title="Daily Reminders"
          subtitle={notificationsEnabled ? "Enabled" : "Disabled"}
          onPress={handleToggleNotifications}
          showSwitch
          switchValue={notificationsEnabled}
        />

        {notificationsEnabled && (
          <>
            <SettingItem
              icon="time"
              title="Reminder Time"
              subtitle={formatTime(reminderTime.hour, reminderTime.minute)}
              onPress={handleChangeReminderTime}
            />
            
            <SettingItem
              icon="flash"
              title="Test Notification"
              subtitle="Send a test reminder"
              onPress={handleTestNotification}
            />
          </>
        )}

        {/* App Info Section */}
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          ABOUT
        </Text>
        
        <SettingItem
          icon="information-circle"
          title="App Version"
          subtitle={APP_CONFIG.version}
        />

        <SettingItem
          icon="star"
          title="Rate Us"
          subtitle="Enjoying the app? Leave a review!"
          onPress={handleRateApp}
        />

        <SettingItem
          icon="share-social"
          title="Share App"
          subtitle="Tell your friends about Habitz"
          onPress={handleShareApp}
        />

        {/* Support Section */}
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
          SUPPORT
        </Text>
        
        <SettingItem
          icon="mail"
          title="Contact Us"
          subtitle="Get help or send feedback"
          onPress={handleContactUs}
        />

        <SettingItem
          icon="shield-checkmark"
          title="Privacy Policy"
          subtitle="How we protect your data"
          onPress={handlePrivacyPolicy}
        />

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
  },
  headerTitle: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.small,
    fontWeight: '600',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderRadius: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: FONTS.sizes.medium,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: FONTS.sizes.small,
  },
  bottomPadding: {
    height: 40,
  },
});

export default SettingsScreen;