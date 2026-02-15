import { useRouter } from 'expo-router';
import { Search, ScanLine, History } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { GlassCard } from '@/components/ui/glass-card';
import { EthicScanColors } from '@/constants/theme';

// Données simulées pour l'historique Bento
const BENTO_HISTORY = [
  { id: '1', name: 'Nestlé Nesquik', brand: 'Nestlé', score: 23, boycott: true },
  { id: '2', name: 'Bjorg Petit Déj', brand: 'Bjorg', score: 78, boycott: false },
  { id: '3', name: 'Lactel Bio', brand: 'Lactalis', score: 45, boycott: false },
  { id: '4', name: 'Heinz Ketchup', brand: 'Kraft Heinz', score: 31, boycott: true },
  { id: '5', name: 'Alter Eco Chocolat', brand: 'Alter Eco', score: 89, boycott: false },
  { id: '6', name: 'Coca-Cola Zero', brand: 'The Coca-Cola Company', score: 18, boycott: true },
];

export default function DashboardScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleScan = useCallback(() => {
    // Simulation : naviguer vers un produit scanné
    router.push('/product/1');
  }, [router]);

  const handleProductPress = useCallback(
    (id: string) => {
      router.push(`/product/${id}`);
    },
    [router]
  );

  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - 48 - 12) / 2; // 2 colonnes, padding 24*2, gap 12

  return (
    <View style={[styles.container, styles.background]}>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Barre de recherche épurée */}
          <GlassCard style={styles.searchCard}>
            <View style={styles.searchRow}>
              <Search size={20} color={EthicScanColors.text.muted} strokeWidth={2} />
              <TextInput
                style={styles.searchInput}
                placeholder="Rechercher un produit..."
                placeholderTextColor={EthicScanColors.text.muted}
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
              />
            </View>
          </GlassCard>

          {/* Bouton Scan central avec halo lumineux */}
          <Pressable
            onPress={handleScan}
            style={({ pressed }) => [styles.scanButtonWrapper, pressed && styles.scanButtonPressed]}
          >
            <View style={styles.scanHalo} />
            <View style={styles.scanHaloInner} />
            <View style={styles.scanButton}>
              <ScanLine size={48} color={EthicScanColors.background.primary} strokeWidth={2.5} />
              <Text style={styles.scanText}>Scanner</Text>
            </View>
          </Pressable>

          {/* Section Historique - Grille Bento */}
          <View style={styles.sectionHeader}>
            <History size={20} color={EthicScanColors.accent.mint} strokeWidth={2} />
            <Text style={styles.sectionTitle}>Historique</Text>
          </View>

          <View style={styles.bentoGrid}>
            {BENTO_HISTORY.map((item, index) => (
              <Pressable
                key={item.id}
                onPress={() => handleProductPress(item.id)}
                style={[
                  styles.bentoCard,
                  index === 0 && styles.bentoCardLarge,
                  { width: index === 0 ? '100%' : cardWidth },
                ]}
              >
                <GlassCard style={styles.bentoGlass} intensity={30}>
                  {item.boycott && (
                    <View style={styles.boycottBadge}>
                      <Text style={styles.boycottText}>⚠️ BOYCOTT</Text>
                    </View>
                  )}
                  <Text style={styles.bentoName} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.bentoBrand} numberOfLines={1}>
                    {item.brand}
                  </Text>
                  <View
                    style={[
                      styles.scoreBadge,
                      item.score >= 60
                        ? { backgroundColor: EthicScanColors.accent.mint + '30' }
                        : { backgroundColor: EthicScanColors.accent.neonRed + '30' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.scoreText,
                        { color: item.score >= 60 ? EthicScanColors.accent.mint : EthicScanColors.accent.neonRed },
                      ]}
                    >
                      {item.score}/100
                    </Text>
                  </View>
                </GlassCard>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 120,
  },
  searchCard: {
    marginBottom: 32,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: EthicScanColors.text.primary,
    fontSize: 16,
    paddingVertical: 4,
  },
  scanButtonWrapper: {
    alignSelf: 'center',
    marginBottom: 40,
  },
  scanButtonPressed: {
    opacity: 0.9,
  },
  scanHalo: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: EthicScanColors.accent.mint + '25',
    top: -20,
    left: -20,
  },
  scanHaloInner: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: EthicScanColors.accent.mint + '15',
    top: -10,
    left: -10,
  },
  scanButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: EthicScanColors.accent.mint,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: EthicScanColors.accent.mint,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  scanText: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '700',
    color: EthicScanColors.background.primary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: EthicScanColors.text.primary,
  },
  bentoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  bentoCard: {
    marginBottom: 0,
  },
  bentoCardLarge: {
    width: '100%',
  },
  bentoGlass: {
    minHeight: 110,
  },
  boycottBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: EthicScanColors.accent.neonRed + '40',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  boycottText: {
    fontSize: 10,
    fontWeight: '700',
    color: EthicScanColors.accent.neonRed,
  },
  bentoName: {
    fontSize: 14,
    fontWeight: '600',
    color: EthicScanColors.text.primary,
    marginBottom: 4,
    paddingRight: 80,
  },
  bentoBrand: {
    fontSize: 12,
    color: EthicScanColors.text.secondary,
    marginBottom: 8,
  },
  scoreBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
