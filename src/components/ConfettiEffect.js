// src/components/ConfettiEffect.js
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const ConfettiEffect = ({ visible, onComplete }) => {
  const confettiPieces = useRef(
    Array.from({ length: 20 }, () => ({
      x: new Animated.Value(Math.random() * width),
      y: new Animated.Value(-50),
      rotate: new Animated.Value(0),
      scale: new Animated.Value(1),
    }))
  ).current;

  useEffect(() => {
    if (visible) {
      const animations = confettiPieces.map((piece, index) => {
        return Animated.parallel([
          Animated.timing(piece.y, {
            toValue: height + 100,
            duration: 2000 + Math.random() * 1000,
            useNativeDriver: true,
          }),
          Animated.timing(piece.x, {
            toValue: piece.x._value + (Math.random() - 0.5) * 100,
            duration: 2000 + Math.random() * 1000,
            useNativeDriver: true,
          }),
          Animated.timing(piece.rotate, {
            toValue: Math.random() * 720,
            duration: 2000 + Math.random() * 1000,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(piece.scale, {
              toValue: 1.2,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(piece.scale, {
              toValue: 0,
              duration: 1500,
              useNativeDriver: true,
            }),
          ]),
        ]);
      });

      Animated.stagger(50, animations).start(() => {
        // Reset positions
        confettiPieces.forEach((piece) => {
          piece.x.setValue(Math.random() * width);
          piece.y.setValue(-50);
          piece.rotate.setValue(0);
          piece.scale.setValue(1);
        });
        onComplete && onComplete();
      });
    }
  }, [visible]);

  if (!visible) return null;

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];
  const emojis = ['🎉', '⭐', '✨', '🎊', '💫', '🌟'];

  return (
    <View style={styles.container} pointerEvents="none">
      {confettiPieces.map((piece, index) => (
        <Animated.View
          key={index}
          style={[
            styles.confetti,
            {
              backgroundColor: colors[index % colors.length],
              transform: [
                { translateX: piece.x },
                { translateY: piece.y },
                {
                  rotate: piece.rotate.interpolate({
                    inputRange: [0, 720],
                    outputRange: ['0deg', '720deg'],
                  }),
                },
                { scale: piece.scale },
              ],
            },
          ]}
        >
          {index % 3 === 0 && (
            <Animated.Text style={styles.emoji}>
              {emojis[index % emojis.length]}
            </Animated.Text>
          )}
        </Animated.View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
  },
  confetti: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  emoji: {
    fontSize: 20,
  },
});

export default ConfettiEffect;