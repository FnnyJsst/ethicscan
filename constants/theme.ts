/**
 * EthicScan - Thème Design 2026
 * Glassmorphism & Bento Design
 * Mode sombre par défaut
 */

import { Platform } from 'react-native';

// Palette EthicScan
export const EthicScanColors = {
  background: {
    primary: '#0f172a',   // Slate-900
    secondary: '#1e293b', // Slate-800
    gradient: ['#0f172a', '#1e293b'] as const,
  },
  accent: {
    mint: '#00F5A0',      // Vert Menthe Électrique - scores positifs
    neonRed: '#FF4D4D',   // Rouge Néon - alertes boycott
    white: 'rgba(255, 255, 255, 0.9)',
  },
  glass: {
    background: 'rgba(255, 255, 255, 0.06)', // 6% opacity pour effet verre
    border: 'rgba(255, 255, 255, 0.2)',     // Bordures cristallines
    backdropOpacity: 0.6,
  },
  text: {
    primary: '#f8fafc',
    secondary: 'rgba(248, 250, 252, 0.7)',
    muted: 'rgba(248, 250, 252, 0.5)',
  },
} as const;

const tintColorLight = '#00F5A0';
const tintColorDark = '#00F5A0';

export const Colors = {
  light: {
    text: '#0f172a',
    background: '#f8fafc',
    tint: tintColorLight,
    icon: '#64748b',
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#f8fafc',
    background: '#0f172a',
    tint: tintColorDark,
    icon: '#94a3b8',
    tabIconDefault: '#94a3b8',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
