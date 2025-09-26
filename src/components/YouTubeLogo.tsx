import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface YouTubeLogoProps {
  size?: 'small' | 'medium' | 'large';
}

export default function YouTubeLogo({ size = 'medium' }: YouTubeLogoProps) {
  const { isDark } = useTheme();

  const fontSize = size === 'small' ? 18 : size === 'large' ? 28 : 22;
  const containerPadding = size === 'small' ? 3 : size === 'large' ? 5 : 4;

  return (
    <View style={styles.container}>
      <View style={[styles.logoContainer, { paddingHorizontal: containerPadding }]}>
        <View style={styles.playButton}>
          <View style={styles.playIcon} />
        </View>
        <Text style={[styles.logoText, { fontSize, color: isDark ? '#fff' : '#000' }]}>
          YouTube
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  playButton: {
    width: 28,
    height: 20,
    backgroundColor: '#FF0000',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 2,
  },
  playIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderTopWidth: 5,
    borderBottomWidth: 5,
    borderLeftColor: '#fff',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  logoText: {
    fontFamily: 'System',
    fontWeight: '700',
    letterSpacing: -1,
  },
});