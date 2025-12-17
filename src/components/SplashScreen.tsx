import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import Logo from './Logo';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onGetStarted?: () => void;
  onSignIn?: () => void;
}

export default function SplashScreen({ onGetStarted, onSignIn }: SplashScreenProps) {
  // Animated values for gradient transition
  const opacity1 = useRef(new Animated.Value(1)).current;
  const opacity2 = useRef(new Animated.Value(0)).current;
  const opacity3 = useRef(new Animated.Value(0)).current;
  
  // Animated values for floating orbs
  const orb1Y = useRef(new Animated.Value(0)).current;
  const orb2Y = useRef(new Animated.Value(0)).current;
  const orb3Y = useRef(new Animated.Value(0)).current;
  
  // Pulse animation for icon
  const iconScale = useRef(new Animated.Value(1)).current;
  
  // Fade in animation
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Gradient animation
    const gradientDuration = 3000;
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(opacity1, { toValue: 0, duration: gradientDuration, useNativeDriver: true }),
          Animated.timing(opacity2, { toValue: 1, duration: gradientDuration, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(opacity2, { toValue: 0, duration: gradientDuration, useNativeDriver: true }),
          Animated.timing(opacity3, { toValue: 1, duration: gradientDuration, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(opacity3, { toValue: 0, duration: gradientDuration, useNativeDriver: true }),
          Animated.timing(opacity1, { toValue: 1, duration: gradientDuration, useNativeDriver: true }),
        ]),
      ])
    ).start();

    // Floating orbs animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(orb1Y, { toValue: -20, duration: 2000, useNativeDriver: true }),
        Animated.timing(orb1Y, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(orb2Y, { toValue: 15, duration: 2500, useNativeDriver: true }),
        Animated.timing(orb2Y, { toValue: 0, duration: 2500, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(orb3Y, { toValue: -25, duration: 3000, useNativeDriver: true }),
        Animated.timing(orb3Y, { toValue: 0, duration: 3000, useNativeDriver: true }),
      ])
    ).start();

    // Icon pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(iconScale, { toValue: 1.1, duration: 1500, useNativeDriver: true }),
        Animated.timing(iconScale, { toValue: 1, duration: 1500, useNativeDriver: true }),
      ])
    ).start();

    // Content fade in
    Animated.parallel([
      Animated.timing(contentOpacity, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(contentTranslateY, { toValue: 0, duration: 1000, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Animated gradient backgrounds */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity1 }]}>
        <LinearGradient
          colors={['#0033CC', '#0066FF', '#00BFFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity2 }]}>
        <LinearGradient
          colors={['#0052CC', '#0099FF', '#00E5FF']}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity3 }]}>
        <LinearGradient
          colors={['#0066FF', '#00D4FF', '#0099FF']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Floating orbs for futuristic effect */}
      <Animated.View style={[styles.orb, styles.orb1, { transform: [{ translateY: orb1Y }] }]}>
        <LinearGradient
          colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.05)']}
          style={styles.orbGradient}
        />
      </Animated.View>
      <Animated.View style={[styles.orb, styles.orb2, { transform: [{ translateY: orb2Y }] }]}>
        <LinearGradient
          colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.02)']}
          style={styles.orbGradient}
        />
      </Animated.View>
      <Animated.View style={[styles.orb, styles.orb3, { transform: [{ translateY: orb3Y }] }]}>
        <LinearGradient
          colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.02)']}
          style={styles.orbGradient}
        />
      </Animated.View>

      {/* Content */}
      <Animated.View 
        style={[
          styles.content,
          { 
            opacity: contentOpacity,
            transform: [{ translateY: contentTranslateY }]
          }
        ]}
      >
        <Animated.View style={[styles.logoWrapper, { transform: [{ scale: iconScale }] }]}>
          <Logo size="large" variant="full" lightText />
        </Animated.View>
        
        <View style={styles.textContainer}>
          <Text style={styles.subtitle}>Healthcare Careers,</Text>
          <Text style={styles.subtitle}>Made Simple</Text>
        </View>
        
        <View style={styles.tagline}>
          <Text style={styles.taglineText}>Built with </Text>
          <Ionicons name="heart" size={16} color="#FFFFFF" />
          <Text style={styles.taglineText}> for healthcare</Text>
        </View>
      </Animated.View>
      
      <Animated.View 
        style={[
          styles.buttonContainer,
          { 
            opacity: contentOpacity,
          }
        ]}
      >
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onGetStarted}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#FFFFFF', '#F0F8FF']}
            style={styles.buttonGradient}
          />
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={onSignIn}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>Sign In</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  logoWrapper: {
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  iconGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 50,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: fontSize.lg,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  tagline: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
    opacity: 0.8,
  },
  taglineText: {
    fontSize: fontSize.sm,
    color: '#FFFFFF',
  },
  buttonContainer: {
    paddingHorizontal: spacing.xxl,
    paddingBottom: 50,
    gap: spacing.md,
  },
  primaryButton: {
    overflow: 'hidden',
    borderRadius: borderRadius.full,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  primaryButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#0066FF',
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  secondaryButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Floating orbs
  orb: {
    position: 'absolute',
    borderRadius: 999,
    overflow: 'hidden',
  },
  orbGradient: {
    width: '100%',
    height: '100%',
  },
  orb1: {
    width: 200,
    height: 200,
    top: -50,
    right: -50,
  },
  orb2: {
    width: 150,
    height: 150,
    bottom: 100,
    left: -30,
  },
  orb3: {
    width: 100,
    height: 100,
    top: height * 0.3,
    right: 20,
  },
});
