import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'full' | 'icon' | 'horizontal';
  showBackground?: boolean;
  lightText?: boolean; // Use white text for dark backgrounds
}

export default function Logo({ 
  size = 'medium', 
  variant = 'full',
  showBackground = false,
  lightText = false,
}: LogoProps) {
  const textColor = lightText ? '#FFFFFF' : '#1A365D';
  const sizes = {
    small: { 
      crossHeight: 24, 
      crossWidth: 6,
      title: 10, 
      gap: 4,
      spacing: 1,
    },
    medium: { 
      crossHeight: 36, 
      crossWidth: 8,
      title: 14, 
      gap: 8,
      spacing: 1.5,
    },
    large: { 
      crossHeight: 52, 
      crossWidth: 12,
      title: 20, 
      gap: 12,
      spacing: 2,
    },
  };

  const s = sizes[size];

  // Healthcare Hiring logo - Teal bar + Red cross (matching exact design)
  const CrossIcon = () => {
    const totalHeight = s.crossHeight;
    const barThickness = s.crossWidth;
    const gap = barThickness * 0.15; // Small gap between teal and red
    
    // Red cross dimensions
    const redCrossHeight = totalHeight;
    const redCrossWidth = totalHeight * 0.75;
    const redBarThickness = barThickness * 1.4;
    
    return (
      <View style={[styles.crossContainer, { 
        width: barThickness + gap + redCrossWidth, 
        height: totalHeight,
        flexDirection: 'row',
        alignItems: 'center',
      }]}>
        {/* Teal vertical bar on the left */}
        <View style={[
          styles.tealBar,
          { 
            width: barThickness, 
            height: totalHeight,
            borderRadius: barThickness / 4,
          }
        ]} />
        
        {/* Red cross container */}
        <View style={{ 
          width: redCrossWidth, 
          height: redCrossHeight, 
          marginLeft: gap,
          position: 'relative',
        }}>
          {/* Red cross - vertical part */}
          <View style={[
            styles.redCrossVertical,
            { 
              width: redBarThickness, 
              height: redCrossHeight,
              borderRadius: redBarThickness / 4,
              left: (redCrossWidth - redBarThickness) / 2,
              top: 0,
            }
          ]} />
          {/* Red cross - horizontal part */}
          <View style={[
            styles.redCrossHorizontal,
            { 
              width: redCrossWidth, 
              height: redBarThickness,
              borderRadius: redBarThickness / 4,
              top: (redCrossHeight - redBarThickness) / 2,
              left: 0,
            }
          ]} />
        </View>
      </View>
    );
  };

  if (variant === 'icon') {
    return (
      <View style={[
        styles.iconContainer,
        showBackground && styles.iconBackground,
      ]}>
        <CrossIcon />
      </View>
    );
  }

  if (variant === 'horizontal') {
    return (
      <View style={[styles.horizontalContainer, showBackground && styles.containerBackground]}>
        <CrossIcon />
        <Text style={[styles.titleText, { fontSize: s.title, letterSpacing: s.spacing, color: textColor, marginLeft: s.gap }]}>
          HEALTHCARE HIRING
        </Text>
      </View>
    );
  }

  // Full vertical logo
  return (
    <View style={[styles.container, showBackground && styles.containerBackground]}>
      <CrossIcon />
      <Text style={[styles.titleText, { fontSize: s.title, letterSpacing: s.spacing, color: textColor, marginTop: s.gap }]}>
        HEALTHCARE HIRING
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerBackground: {
    backgroundColor: 'rgba(42, 157, 143, 0.08)',
    padding: 16,
    borderRadius: 16,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBackground: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#2A9D8F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  crossContainer: {
    position: 'relative',
  },
  tealBar: {
    backgroundColor: '#3D9A8B', // Teal matching the image
  },
  redCrossVertical: {
    backgroundColor: '#E05B5B', // Coral red matching the image
    position: 'absolute',
  },
  redCrossHorizontal: {
    backgroundColor: '#E05B5B', // Coral red matching the image
    position: 'absolute',
  },
  titleText: {
    fontWeight: '800',
    color: '#1A365D', // Dark navy blue
    lineHeight: undefined,
  },
});
