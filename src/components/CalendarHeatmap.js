// src/components/CalendarHeatmap.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const CalendarHeatmap = ({ completions }) => {
  const { colors } = useTheme();
  
  // Get last 84 days (12 weeks)
  const getDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 83; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      days.push(date);
    }
    
    return days;
  };

  // Get completion count for a date
  const getCompletionCount = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    let count = 0;
    
    Object.keys(completions).forEach((habitId) => {
      if (completions[habitId]?.includes(dateStr)) {
        count++;
      }
    });
    
    return count;
  };

  // Get color intensity based on completion count
  const getColor = (count) => {
    if (count === 0) return colors.cardBackground;
    if (count === 1) return COLORS.gradients[3][0] + '40'; // 25% opacity
    if (count === 2) return COLORS.gradients[3][0] + '80'; // 50% opacity
    if (count === 3) return COLORS.gradients[3][0] + 'B0'; // 70% opacity
    return COLORS.gradients[3][0]; // 100%
  };

  const days = getDays();
  const weeks = [];
  
  // Group days into weeks (7 days each)
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Activity Overview</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Last 12 weeks
      </Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer}>
        <View style={styles.heatmapContainer}>
          {/* Day labels */}
          <View style={styles.dayLabelsContainer}>
            {dayLabels.map((label, index) => (
              <Text key={index} style={[styles.dayLabel, { color: colors.textSecondary }]}>
                {label}
              </Text>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.weeksContainer}>
            {weeks.map((week, weekIndex) => (
              <View key={weekIndex} style={styles.week}>
                {week.map((day, dayIndex) => {
                  const count = getCompletionCount(day);
                  return (
                    <View
                      key={dayIndex}
                      style={[
                        styles.day,
                        {
                          backgroundColor: getColor(count),
                          borderWidth: 1,
                          borderColor: colors.border,
                        },
                      ]}
                    />
                  );
                })}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Legend */}
      <View style={styles.legend}>
        <Text style={[styles.legendText, { color: colors.textSecondary }]}>Less</Text>
        {[0, 1, 2, 3, 4].map((level) => (
          <View
            key={level}
            style={[
              styles.legendBox,
              {
                backgroundColor: getColor(level),
                borderWidth: 1,
                borderColor: colors.border,
              },
            ]}
          />
        ))}
        <Text style={[styles.legendText, { color: colors.textSecondary }]}>More</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.md,
  },
  title: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONTS.sizes.small,
    marginBottom: SPACING.md,
  },
  scrollContainer: {
    marginVertical: SPACING.sm,
  },
  heatmapContainer: {
    flexDirection: 'row',
  },
  dayLabelsContainer: {
    marginRight: SPACING.xs,
    justifyContent: 'space-around',
  },
  dayLabel: {
    fontSize: 10,
    height: 14,
    textAlign: 'center',
  },
  weeksContainer: {
    flexDirection: 'row',
    gap: 3,
  },
  week: {
    gap: 3,
  },
  day: {
    width: 14,
    height: 14,
    borderRadius: 3,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.md,
    gap: 4,
  },
  legendText: {
    fontSize: 10,
  },
  legendBox: {
    width: 14,
    height: 14,
    borderRadius: 3,
  },
});

export default CalendarHeatmap;