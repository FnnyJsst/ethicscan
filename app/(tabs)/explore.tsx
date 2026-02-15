import { useRouter } from 'expo-router';
import { ScanLine } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GlassCard } from '@/components/ui/glass-card';
import { EthicScanColors } from '@/constants/theme';

export default function ScanScreen() {
  const router = useRouter();

  return (
    <View style={[styles.container, styles.background]}>
      <View style={styles.content}>
        <GlassCard style={styles.scanCard}>
          <View style={styles.scanIconWrapper}>
            <ScanLine size={64} color={EthicScanColors.accent.mint} strokeWidth={2} />
          </View>
          <Text style={styles.title}>Scanner un produit</Text>
          <Text style={styles.subtitle}>
            Utilisez l'appareil photo pour scanner le code-barres d'un produit et découvrir son score éthique.
          </Text>
          <Pressable
            onPress={() => router.push('/product/1')}
            style={({ pressed }) => [styles.scanButton, pressed && styles.scanButtonPressed]}
          >
            <Text style={styles.scanButtonText}>Démo : Voir Nesquik</Text>
          </Pressable>
        </GlassCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    backgroundColor: EthicScanColors.background.primary,
  },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    justifyContent: 'center',
  },
  scanCard: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  scanIconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: EthicScanColors.accent.mint + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: EthicScanColors.text.primary,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: EthicScanColors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  scanButton: {
    backgroundColor: EthicScanColors.accent.mint,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  scanButtonPressed: {
    opacity: 0.9,
  },
  scanButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: EthicScanColors.background.primary,
  },
});
