import { HorizontalCardRow } from '@/components/HorizontalCardRow';
import { QuickExploreCard } from '@/components/QuickExploreCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SectionHeader } from '@/components/SectionHeader';
import { TriviaCard } from '@/components/TriviaCard';
import { colors, layout, spacing, typography } from '@/constants/theme';
import { useFavorites } from '@/context/FavoritesContext';
import {
  getExploreStats,
  getItemsForHomeSection,
  getRandomTrivia,
  getTotalContentCount,
  homeSections,
} from '@/data/content';
import { routes } from '@/lib/routes';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [refreshing, setRefreshing] = useState(false);
  const [dailyTrivia, setDailyTrivia] = useState(getRandomTrivia);
  const exploreStats = useMemo(() => getExploreStats(), []);
  const totalCount = getTotalContentCount();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setDailyTrivia(getRandomTrivia());
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTimeout(() => setRefreshing(false), 600);
  }, []);

  function navigateToBrowse(type: 'vehicle' | 'engine' | 'part') {
    router.push({ pathname: '/(tabs)/browse', params: { type } } as never);
  }

  function openDetail(id: string) {
    router.push(routes.detail(id));
  }

  function toggleFav(id: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(id);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        <ScreenHeader
          title="InfoMakina"
          subtitle="Explore vehicles, engines, and transportation worldwide"
        />
        <Text style={styles.catalogBadge}>{totalCount} items in catalog — pull down to refresh</Text>

        <SectionHeader title="Quick explore" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.exploreRow}
          nestedScrollEnabled
        >
          {exploreStats.map((stat) => (
            <QuickExploreCard
              key={stat.id}
              label={stat.label}
              icon={stat.icon}
              count={stat.count}
              onPress={() => navigateToBrowse(stat.type)}
            />
          ))}
        </ScrollView>

        {dailyTrivia ? (
          <>
            <SectionHeader title="Daily trivia" />
            <View style={styles.triviaWrap}>
              <TriviaCard
                trivia={dailyTrivia.trivia}
                onReveal={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}
              />
            </View>
          </>
        ) : null}

        {homeSections.map((section) => {
          const limit = section.id === 'featured' ? 4 : 3;
          const items = getItemsForHomeSection(section, limit);
          if (!items.length) return null;

          const isFeatured = section.id === 'featured';

          return (
            <View key={section.id}>
              <SectionHeader
                title={section.title}
                onSeeAll={() =>
                  router.push(
                    section.type
                      ? ({ pathname: '/(tabs)/browse', params: { type: section.type } } as never)
                      : ({ pathname: '/(tabs)/browse' } as never),
                  )
                }
              />
              <HorizontalCardRow
                items={items}
                cardWidth={isFeatured ? 280 : 200}
                compact={!isFeatured}
                onPressItem={openDetail}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFav}
              />
            </View>
          );
        })}

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scrollContent: {
    ...(Platform.OS === 'web'
      ? { maxWidth: layout.maxContentWidth, width: '100%', alignSelf: 'center' }
      : {}),
  },
  catalogBadge: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  exploreRow: { paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
  triviaWrap: { paddingHorizontal: spacing.md },
  bottomPad: { height: spacing.xl },
});
