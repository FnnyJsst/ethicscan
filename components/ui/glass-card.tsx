import { BlurView } from 'expo-blur';
import { type ViewProps } from 'react-native';
import { StyleSheet, View } from 'react-native';

import { EthicScanColors } from '@/constants/theme';

type GlassCardProps = ViewProps & {
  intensity?: number;
  tint?: 'dark' | 'light' | 'default';
};

export function GlassCard({
  style,
  children,
  intensity = 40,
  tint = 'dark',
  ...props
}: GlassCardProps) {
  return (
    <View style={[styles.container, style]} {...props}>
      <BlurView intensity={intensity} tint={tint} style={StyleSheet.absoluteFill} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: EthicScanColors.glass.border,
    backgroundColor: EthicScanColors.glass.background,
  },
  content: {
    padding: 16,
    overflow: 'hidden',
  },
});
