// src/constants/theme.js

export const COLORS = {
  // Light mode
  white: '#FFFFFF',
  black: '#1A1A1A',
  gray: '#6B7280',
  lightGray: '#F8F9FA',
  
  // Dark mode
  darkBackground: '#0F0F0F',
  darkCard: '#1A1A1A',
  darkText: '#FFFFFF',
  darkTextSecondary: '#9CA3AF',
  darkGray: '#2A2A2A',
  
  // Gradient colors for habit cards
  gradients: [
    ['#FF6B6B', '#FF8E53'], // Red-Orange
    ['#A855F7', '#EC4899'], // Purple-Pink
    ['#3B82F6', '#06B6D4'], // Blue-Cyan
    ['#10B981', '#14B8A6'], // Green-Teal
    ['#F59E0B', '#FBBF24'], // Orange-Yellow
    ['#EC4899', '#F43F5E'], // Pink-Rose
    ['#8B5CF6', '#6366F1'], // Purple-Indigo
    ['#14B8A6', '#06B6D4'], // Teal-Cyan
    ['#6366F1', '#A855F7'], // Electric Indigo
['#F43F5E', '#FB923C'], // Sunset Glow
['#D9F99D', '#22C55E'], // Cyber Lime
['#2563EB', '#7C3AED'], // Deep Ocean
['#F472B6', '#F97316'], // Tropical Punch
['#2DD4BF', '#4ADE80'], // Neon Mint
['#8B5CF6', '#D946EF'], // Royal Berry
['#FACC15', '#F97316'], // Golden Hour
  ],
};

export const FONTS = {
  regular: 'System',
  bold: 'System',
  sizes: {
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 28,
    xxlarge: 34,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
};