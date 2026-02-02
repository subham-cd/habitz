// src/components/HabitCard.js
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, SHADOWS } from '../constants/theme';

const HabitCard = ({ habit, onToggle, onLongPress, isCompleted, streak }) => {
  const [scaleAnim] = useState(new Animated.Value(1));
  const [checkAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (isCompleted) {
      Animated.spring(checkAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
      }).start();
    } else {
      checkAnim.setValue(0);
    }
  }, [isCompleted]);

  const handlePress = () => {
    // Bounce animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    onToggle();
  };

  const getGradient = () => {
    return COLORS.gradients[habit.colorIndex % COLORS.gradients.length];
  };

  const getFireEmoji = () => {
    if (streak === 0) return '';
    if (streak < 7) return '🔥';
    if (streak < 30) return '🔥🔥';
    return '🔥🔥🔥✨';
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
        <LinearGradient
          colors={getGradient()}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {/* Three Dots Menu Button */}
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={(e) => {
              e.stopPropagation();
              onLongPress && onLongPress();
            }}
          >
            <Ionicons name="ellipsis-vertical" size={20} color={COLORS.white} />
          </TouchableOpacity>

          {/* Icon */}
          <View style={styles.iconContainer}>
            <Ionicons name={habit.icon} size={32} color={COLORS.white} />
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.habitName} numberOfLines={1}>
              {habit.name}
            </Text>
            
            {isCompleted ? (
              <Animated.View style={[
                styles.statusContainer,
                {
                  opacity: checkAnim,
                  transform: [
                    {
                      scale: checkAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1],
                      }),
                    },
                  ],
                },
              ]}>
                <Ionicons name="checkmark-circle" size={16} color={COLORS.white} />
                <Text style={styles.statusText}>Completed! 🎉</Text>
              </Animated.View>
            ) : (
              <Text style={styles.statusText}>Tap to complete</Text>
            )}
          </View>

          {/* Streak */}
          {streak > 0 && (
            <View style={styles.streakContainer}>
              <Text style={styles.streakEmoji}>{getFireEmoji()}</Text>
              <Text style={styles.streakNumber}>{streak}</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
  },
  gradient: {
    borderRadius: 20,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 90,
    ...SHADOWS.card,
  },
  menuButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  content: {
    flex: 1,
  },
  habitName: {
    fontSize: FONTS.sizes.large,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: FONTS.sizes.small,
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: SPACING.xs,
  },
  streakContainer: {
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  streakEmoji: {
    fontSize: 24,
  },
  streakNumber: {
    fontSize: FONTS.sizes.medium,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 2,
  },
});

export default HabitCard;