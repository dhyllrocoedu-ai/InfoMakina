import { EmptyState } from '@/components/EmptyState';
import { InfoCard } from '@/components/InfoCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SearchInput } from '@/components/SearchInput';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useFavorites } from '@/context/FavoritesContext';
import { searchContent } from '@/data/content';
import { routes } from '@/lib/routes';
import type { ContentType } from '@/types';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const filters: { label: string; value?: ContentType }[] = [
  { label: 'All' },
  { label: 'Cameras', value: 'camera' },
  { label: 'Lenses', value: 'lens' },
  { label: 'Lighting', value: 'lighting' },
  { label: 'Accessories', value: 'accessory' },
];

export default function SearchScreen() {
  const params = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<ContentType | undefined>();
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    if (params.q) setQuery(String(params.q));
  }, [params.q]);

  const results = useMemo(() => searchContent(query, typeFilter), [query, typeFilter]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Search" subtitle="Cameras, lenses, lighting, and gear" />
      <SearchInput value={query} onChangeText={setQuery} />

      <View style={styles.filters}>
        {filters.map((f) => (
          <Pressable
            key={f.value ?? 'all'}
            onPress={() => setTypeFilter(f.value)}
            style={[styles.filterChip, typeFilter === f.value && styles.filterChipActive]}
          >
            <Text
              style={[
                styles.filterLabel,
                (f.value === undefined && typeFilter === undefined) ||
                typeFilter === f.value
                  ? styles.filterLabelActive
                  : null,
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="search"
            title="No matches"
            message="Try a different keyword or filter."
          />
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <InfoCard
              item={item}
              onPress={() => router.push(routes.detail(item.id))}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={() => toggleFavorite(item.id)}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  filterLabelActive: {
    color: colors.text,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  cardWrap: {
    marginBottom: spacing.md,
  },
});
