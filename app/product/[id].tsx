import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  AlertTriangle,
  Apple,
  ArrowLeft,
  ExternalLink,
  Leaf,
  Sparkles,
} from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  Dimensions,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { GlassCard } from '@/components/ui/glass-card';
import { ProductSkeleton } from '@/components/ui/skeleton';
import { EthicScanColors } from '@/constants/theme';

// Données simulées
const PRODUCTS: Record<string, {
  name: string;
  brand: string;
  image?: string;
  parentCompany: string;
  ethicScore: number;
  boycott: boolean;
  nutriscore: 'A' | 'B' | 'C' | 'D' | 'E';
  carbonFootprint: string;
  sources: { name: string; url: string }[];
  alternatives: { id: string; name: string; brand: string; score: number }[];
}> = {
  '1': {
    name: 'Nesquik Chocolat',
    brand: 'Nestlé',
    parentCompany: 'Nestlé S.A.',
    ethicScore: 23,
    boycott: true,
    nutriscore: 'C',
    carbonFootprint: '0.8 kg CO₂',
    sources: [
      { name: 'Ethique sur l\'étiquette', url: 'https://www.ethique-sur-etiquette.org' },
      { name: 'Foodwatch France', url: 'https://www.foodwatch.org/fr' },
    ],
    alternatives: [
      { id: '2', name: 'Bjorg Petit Déj', brand: 'Bjorg', score: 78 },
      { id: '5', name: 'Alter Eco Chocolat', brand: 'Alter Eco', score: 89 },
    ],
  },
  '2': {
    name: 'Bjorg Petit Déjeuner',
    brand: 'Bjorg',
    parentCompany: 'Wessanen',
    ethicScore: 78,
    boycott: false,
    nutriscore: 'A',
    carbonFootprint: '0.3 kg CO₂',
    sources: [
      { name: 'Ethique sur l\'étiquette', url: 'https://www.ethique-sur-etiquette.org' },
    ],
    alternatives: [
      { id: '5', name: 'Alter Eco Chocolat', brand: 'Alter Eco', score: 89 },
    ],
  },
  '3': {
    name: 'Lactel Bio',
    brand: 'Lactalis',
    parentCompany: 'Groupe Lactalis',
    ethicScore: 45,
    boycott: false,
    nutriscore: 'A',
    carbonFootprint: '0.5 kg CO₂',
    sources: [],
    alternatives: [],
  },
  '4': {
    name: 'Heinz Ketchup',
    brand: 'Kraft Heinz',
    parentCompany: 'Kraft Heinz Company',
    ethicScore: 31,
    boycott: true,
    nutriscore: 'D',
    carbonFootprint: '0.6 kg CO₂',
    sources: [
      { name: 'Ethique sur l\'étiquette', url: 'https://www.ethique-sur-etiquette.org' },
    ],
    alternatives: [],
  },
  '5': {
    name: 'Chocolat Noir 70%',
    brand: 'Alter Eco',
    parentCompany: 'Alter Eco',
    ethicScore: 89,
    boycott: false,
    nutriscore: 'A',
    carbonFootprint: '0.4 kg CO₂',
    sources: [],
    alternatives: [],
  },
  '6': {
    name: 'Coca-Cola Zero',
    brand: 'The Coca-Cola Company',
    parentCompany: 'The Coca-Cola Company',
    ethicScore: 18,
    boycott: true,
    nutriscore: 'B',
    carbonFootprint: '0.2 kg CO₂',
    sources: [
      { name: 'Foodwatch France', url: 'https://www.foodwatch.org/fr' },
    ],
    alternatives: [],
  },
};

const NUTRISCORE_COLORS: Record<string, string> = {
  A: '#038141',
  B: '#85BB2F',
  C: '#FECB02',
  D: '#EE8100',
  E: '#E63E11',
};

function BoycottBadge() {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.5, { duration: 800 }),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.boycottBadge, animatedStyle]}>
      <AlertTriangle size={16} color={EthicScanColors.accent.neonRed} strokeWidth={2.5} />
      <Text style={styles.boycottText}>BOYCOTT ACTIF</Text>
    </Animated.View>
  );
}

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const product = id ? PRODUCTS[id] ?? PRODUCTS['1'] : PRODUCTS['1'];

  useEffect(() => {
    // Simulation du chargement
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [id]);

  const handleSourcePress = useCallback((url: string) => {
    Linking.openURL(url);
  }, []);

  const handleAlternativePress = useCallback(
    (altId: string) => {
      router.replace(`/product/${altId}`);
      setLoading(true);
    },
    [router]
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.background]}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color={EthicScanColors.text.primary} strokeWidth={2} />
          </Pressable>
        </View>
        <ProductSkeleton />
      </View>
    );
  }

  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - 48 - 12) / 2;

  return (
    <View style={[styles.container, styles.background]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header avec bouton retour */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color={EthicScanColors.text.primary} strokeWidth={2} />
          </Pressable>
        </View>

        {/* Photo produit simulée + nom marque */}
        <GlassCard style={styles.productHeader}>
          <View style={styles.productImagePlaceholder}>
            <Sparkles size={48} color={EthicScanColors.text.muted} strokeWidth={1.5} />
          </View>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.brandName}>{product.brand}</Text>
        </GlassCard>

        {/* Bloc Éthique (prioritaire) */}
        <GlassCard style={styles.ethicsBlock}>
          <View style={styles.blockHeader}>
            <Text style={styles.blockTitle}>Éthique</Text>
            {product.boycott && <BoycottBadge />}
          </View>
          <Text style={styles.parentCompany}>Maison-mère : {product.parentCompany}</Text>
          <View
            style={[
              styles.scoreCircle,
              {
                borderColor:
                  product.ethicScore >= 60 ? EthicScanColors.accent.mint : EthicScanColors.accent.neonRed,
              },
            ]}
          >
            <Text
              style={[
                styles.scoreValue,
                {
                  color:
                    product.ethicScore >= 60 ? EthicScanColors.accent.mint : EthicScanColors.accent.neonRed,
                },
              ]}
            >
              {product.ethicScore}
            </Text>
            <Text style={styles.scoreLabel}>/100</Text>
          </View>
          {product.sources.length > 0 && (
            <View style={styles.sourcesSection}>
              <Text style={styles.sourcesTitle}>Sources :</Text>
              {product.sources.map((source) => (
                <Pressable
                  key={source.name}
                  onPress={() => handleSourcePress(source.url)}
                  style={styles.sourceLink}
                >
                  <ExternalLink size={14} color={EthicScanColors.accent.mint} strokeWidth={2} />
                  <Text style={styles.sourceText}>{source.name}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </GlassCard>

        {/* Blocs Santé et Environnement côte à côte */}
        <View style={styles.healthEnvRow}>
          <GlassCard style={[styles.smallBlock, { flex: 1 }]}>
            <View style={styles.smallBlockContent}>
              <Apple size={24} color={EthicScanColors.text.muted} strokeWidth={2} />
              <Text style={styles.smallBlockLabel}>Santé</Text>
              <View
                style={[
                  styles.nutriscoreBadge,
                  { backgroundColor: NUTRISCORE_COLORS[product.nutriscore] + '40' },
                ]}
              >
                <Text
                  style={[
                    styles.nutriscoreLetter,
                    { color: NUTRISCORE_COLORS[product.nutriscore] },
                  ]}
                >
                  {product.nutriscore}
                </Text>
              </View>
            </View>
          </GlassCard>
          <GlassCard style={[styles.smallBlock, { flex: 1 }]}>
            <View style={styles.smallBlockContent}>
              <Leaf size={24} color={EthicScanColors.text.muted} strokeWidth={2} />
              <Text style={styles.smallBlockLabel}>Environnement</Text>
              <Text style={styles.carbonText}>{product.carbonFootprint}</Text>
            </View>
          </GlassCard>
        </View>

        {/* Section Alternatives */}
        {product.alternatives.length > 0 && (
          <View style={styles.alternativesSection}>
            <Text style={styles.alternativesTitle}>Alternatives mieux notées</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.alternativesScroll}
            >
              {product.alternatives.map((alt) => (
                <Pressable
                  key={alt.id}
                  onPress={() => handleAlternativePress(alt.id)}
                  style={[styles.alternativeCard, { width: cardWidth }]}
                >
                  <GlassCard style={styles.alternativeGlass} intensity={25}>
                    <Text style={styles.altName} numberOfLines={2}>
                      {alt.name}
                    </Text>
                    <Text style={styles.altBrand} numberOfLines={1}>
                      {alt.brand}
                    </Text>
                    <View style={styles.altScoreBadge}>
                      <Text style={styles.altScoreText}>{alt.score}/100</Text>
                    </View>
                  </GlassCard>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  productHeader: {
    marginBottom: 20,
    alignItems: 'center',
  },
  productImagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 16,
    backgroundColor: EthicScanColors.glass.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  productName: {
    fontSize: 22,
    fontWeight: '700',
    color: EthicScanColors.text.primary,
    textAlign: 'center',
    marginBottom: 4,
  },
  brandName: {
    fontSize: 16,
    color: EthicScanColors.text.secondary,
  },
  ethicsBlock: {
    marginBottom: 16,
  },
  blockHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  blockTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: EthicScanColors.text.primary,
  },
  boycottBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: EthicScanColors.accent.neonRed + '30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  boycottText: {
    fontSize: 12,
    fontWeight: '700',
    color: EthicScanColors.accent.neonRed,
  },
  parentCompany: {
    fontSize: 14,
    color: EthicScanColors.text.secondary,
    marginBottom: 16,
  },
  scoreCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: '800',
  },
  scoreLabel: {
    fontSize: 14,
    color: EthicScanColors.text.muted,
    position: 'absolute',
    bottom: 12,
  },
  sourcesSection: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: EthicScanColors.glass.border,
  },
  sourcesTitle: {
    fontSize: 12,
    color: EthicScanColors.text.muted,
    marginBottom: 8,
  },
  sourceLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
  },
  sourceText: {
    fontSize: 14,
    color: EthicScanColors.accent.mint,
    textDecorationLine: 'underline',
  },
  healthEnvRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  smallBlock: {
    minHeight: 100,
  },
  smallBlockContent: {
    alignItems: 'center',
    gap: 4,
  },
  smallBlockLabel: {
    fontSize: 12,
    color: EthicScanColors.text.muted,
  },
  nutriscoreBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  nutriscoreLetter: {
    fontSize: 22,
    fontWeight: '800',
  },
  carbonText: {
    fontSize: 16,
    fontWeight: '600',
    color: EthicScanColors.accent.mint,
    marginTop: 4,
  },
  alternativesSection: {
    marginTop: 8,
  },
  alternativesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: EthicScanColors.text.primary,
    marginBottom: 16,
  },
  alternativesScroll: {
    gap: 12,
    paddingRight: 24,
  },
  alternativeCard: {},
  alternativeGlass: {
    minHeight: 100,
  },
  altName: {
    fontSize: 14,
    fontWeight: '600',
    color: EthicScanColors.text.primary,
    marginBottom: 4,
  },
  altBrand: {
    fontSize: 12,
    color: EthicScanColors.text.secondary,
    marginBottom: 8,
  },
  altScoreBadge: {
    alignSelf: 'flex-start',
    backgroundColor: EthicScanColors.accent.mint + '30',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  altScoreText: {
    fontSize: 14,
    fontWeight: '700',
    color: EthicScanColors.accent.mint,
  },
});
