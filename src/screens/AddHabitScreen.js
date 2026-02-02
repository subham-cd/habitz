// src/screens/AddHabitScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { HABIT_ICONS } from '../constants/icons';
import { saveHabits, loadHabits } from '../utils/storage';
import { scheduleHabitReminder, cancelHabitReminder } from '../utils/notifications';

const AddHabitScreen = ({ navigation, route }) => {
  const { colors } = useTheme();
  const { habit: editingHabit, isEditing } = route.params || {};
  
  const [habitName, setHabitName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(HABIT_ICONS[0].icon);
  const [selectedColor, setSelectedColor] = useState(0);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderHour, setReminderHour] = useState(9);
  const [reminderMinute, setReminderMinute] = useState(0);
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    if (isEditing && editingHabit) {
      setHabitName(editingHabit.name);
      setSelectedIcon(editingHabit.icon);
      setSelectedColor(editingHabit.colorIndex);
      setReminderEnabled(editingHabit.reminderEnabled || false);
      if (editingHabit.reminderTime) {
        setReminderHour(editingHabit.reminderTime.hour);
        setReminderMinute(editingHabit.reminderTime.minute);
      }
    }
  }, [isEditing, editingHabit]);

  const handleTimeSelection = () => {
    Alert.alert(
      'Set Reminder Time ⏰',
      'Choose how to set your reminder time:',
      [
        {
          text: 'Custom Time',
          onPress: () => setShowTimePicker(true),
        },
        {
          text: 'Morning (6:00 AM)',
          onPress: () => {
            setReminderHour(6);
            setReminderMinute(0);
          },
        },
        {
          text: 'Mid-Morning (9:00 AM)',
          onPress: () => {
            setReminderHour(9);
            setReminderMinute(0);
          },
        },
        {
          text: 'Afternoon (2:00 PM)',
          onPress: () => {
            setReminderHour(14);
            setReminderMinute(0);
          },
        },
        {
          text: 'Evening (6:00 PM)',
          onPress: () => {
            setReminderHour(18);
            setReminderMinute(0);
          },
        },
        {
          text: 'Night (8:00 PM)',
          onPress: () => {
            setReminderHour(20);
            setReminderMinute(0);
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleTimeChange = (event, selectedDate) => {
    setShowTimePicker(Platform.OS === 'ios'); // Keep open on iOS
    
    if (selectedDate) {
      const hours = selectedDate.getHours();
      const minutes = selectedDate.getMinutes();
      setReminderHour(hours);
      setReminderMinute(minutes);
    }
  };

  const getTimePickerDate = () => {
    const date = new Date();
    date.setHours(reminderHour);
    date.setMinutes(reminderMinute);
    return date;
  };

  const formatTime = (hour, minute) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
  };

  const handleSave = async () => {
    if (!habitName.trim()) {
      Alert.alert('Oops!', 'Please enter a habit name');
      return;
    }

    const habits = await loadHabits();

    if (isEditing && editingHabit) {
      // Update existing habit
      const updatedHabits = habits.map((h) =>
        h.id === editingHabit.id
          ? {
              ...h,
              name: habitName.trim(),
              icon: selectedIcon,
              colorIndex: selectedColor,
              reminderEnabled,
              reminderTime: reminderEnabled ? { hour: reminderHour, minute: reminderMinute } : null,
            }
          : h
      );
      await saveHabits(updatedHabits);

      // Update notification
      if (reminderEnabled) {
        const notifId = await scheduleHabitReminder(
          editingHabit.id,
          habitName.trim(),
          reminderHour,
          reminderMinute
        );
        
        if (notifId) {
          Alert.alert(
            'Reminder Set! 🔔',
            `You'll be reminded at ${formatTime(reminderHour, reminderMinute)} daily.\n\nNote: Reminders work in the installed APK version.`,
            [{ text: 'Got it!' }]
          );
        } else {
          Alert.alert(
            'Reminder Scheduled',
            'Your reminder has been set. It will work when you install the APK version.',
            [{ text: 'OK' }]
          );
        }
      } else {
        await cancelHabitReminder(editingHabit.id);
      }
    } else {
      // Create new habit
      const newHabit = {
        id: Date.now().toString(),
        name: habitName.trim(),
        icon: selectedIcon,
        colorIndex: selectedColor,
        createdAt: new Date().toISOString(),
        reminderEnabled,
        reminderTime: reminderEnabled ? { hour: reminderHour, minute: reminderMinute } : null,
      };
      habits.push(newHabit);
      await saveHabits(habits);

      // Schedule notification if enabled
      if (reminderEnabled) {
        const notifId = await scheduleHabitReminder(
          newHabit.id,
          newHabit.name,
          reminderHour,
          reminderMinute
        );
        
        if (notifId) {
          Alert.alert(
            'Habit Created! 🎉',
            `Reminder set for ${formatTime(reminderHour, reminderMinute)} daily.\n\nNote: Reminders work best in the installed APK.`,
            [{ text: 'Got it!' }]
          );
        } else {
          Alert.alert(
            'Habit Created!',
            'Reminder will work when you build and install the APK.',
            [{ text: 'OK' }]
          );
        }
      }
    }

    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {isEditing ? 'Edit Habit' : 'New Habit'}
        </Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Habit Name Input */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Habit Name</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.cardBackground, color: colors.text }]}
            placeholder="e.g., Morning workout"
            placeholderTextColor={colors.textSecondary}
            value={habitName}
            onChangeText={setHabitName}
            maxLength={50}
            autoFocus={!isEditing}
          />
        </View>

        {/* Color Picker */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Choose Color</Text>
          <View style={styles.colorGrid}>
            {COLORS.gradients.map((gradient, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.colorOption,
                  {
                    backgroundColor: gradient[0],
                    borderWidth: selectedColor === index ? 3 : 0,
                    borderColor: COLORS.black,
                  },
                ]}
                onPress={() => setSelectedColor(index)}
              >
                {selectedColor === index && (
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Icon Picker */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Choose Icon</Text>
          <View style={styles.iconGrid}>
            {HABIT_ICONS.slice(0, 40).map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.iconOption,
                  {
                    backgroundColor:
                      selectedIcon === item.icon
                        ? COLORS.gradients[selectedColor][0]
                        : colors.cardBackground,
                  },
                ]}
                onPress={() => setSelectedIcon(item.icon)}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={selectedIcon === item.icon ? COLORS.white : colors.textSecondary}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Daily Reminder Section */}
        <View style={styles.section}>
          <View style={styles.reminderHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 4 }]}>
                Daily Reminder
              </Text>
              <Text style={[styles.reminderSubtitle, { color: colors.textSecondary }]}>
                Get notified to complete this habit
              </Text>
            </View>
            <Switch
              value={reminderEnabled}
              onValueChange={setReminderEnabled}
              trackColor={{ false: colors.border, true: COLORS.gradients[2][0] }}
              thumbColor={COLORS.white}
            />
          </View>

          {reminderEnabled && (
            <>
              <View style={[styles.timePickerContainer, { backgroundColor: colors.cardBackground }]}>
                <View style={styles.timeInfo}>
                  <Ionicons name="time-outline" size={24} color={COLORS.gradients[2][0]} />
                  <View style={styles.timeTextContainer}>
                    <Text style={[styles.timeLabel, { color: colors.textSecondary }]}>
                      Reminder at
                    </Text>
                    <Text style={[styles.timeValue, { color: colors.text }]}>
                      {formatTime(reminderHour, reminderMinute)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[styles.changeButton, { backgroundColor: COLORS.gradients[2][0] }]}
                  onPress={handleTimeSelection}
                >
                  <Text style={styles.changeButtonText}>Change</Text>
                </TouchableOpacity>
              </View>

              {/* Time Picker Modal */}
              {showTimePicker && (
                <View style={styles.timePickerModal}>
                  <DateTimePicker
                    value={getTimePickerDate()}
                    mode="time"
                    is24Hour={false}
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleTimeChange}
                  />
                  {Platform.OS === 'ios' && (
                    <TouchableOpacity
                      style={[styles.doneButton, { backgroundColor: COLORS.gradients[2][0] }]}
                      onPress={() => setShowTimePicker(false)}
                    >
                      <Text style={styles.doneButtonText}>Done</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </>
          )}
        </View>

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
  saveButton: {
    fontSize: FONTS.sizes.medium,
    fontWeight: '600',
    color: COLORS.gradients[2][0],
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.medium,
    fontWeight: '600',
    marginBottom: SPACING.md,
  },
  input: {
    borderRadius: 12,
    padding: SPACING.md,
    fontSize: FONTS.sizes.medium,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  colorOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  iconOption: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  reminderSubtitle: {
    fontSize: FONTS.sizes.small,
  },
  timePickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: 12,
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timeTextContainer: {
    marginLeft: SPACING.md,
  },
  timeLabel: {
    fontSize: FONTS.sizes.small,
  },
  timeValue: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
  },
  changeButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
  },
  changeButtonText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.small,
    fontWeight: '600',
  },
  timePickerModal: {
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  doneButton: {
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  doneButtonText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.medium,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 40,
  },
});

export default AddHabitScreen;