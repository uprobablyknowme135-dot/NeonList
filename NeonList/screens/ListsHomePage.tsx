import React, { useState } from 'react';
import {
  ActivityIndicator,
  DimensionValue,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import { Theme } from '../theme/AppTheme';
import {
  formatMoney,
  listTotals,
  ShoppingList,
  useApp,
} from '../contexts/AppContext';
import { AppBackground } from '../components/AppBackground';
import { NeonSheet } from '../components/NeonSheet';
import { Field, GlowButton, IconButton, ProgressBar } from '../components/ui';

const LOGO_URI = 'https://snappai.co/api/v3/apps/1795371647546-73xm8a/icon?size=512';

function ListCard({
  list,
  width,
  onOpen,
  onActions,
}: {
  list: ShoppingList;
  width: DimensionValue;
  onOpen: () => void;
  onActions: () => void;
}) {
  const { colors } = useApp();
  const totals = listTotals(list);
  const overBudget = totals.remaining !== null && totals.remaining < 0;
  const itemLabel = `${totals.count} ${totals.count === 1 ? 'item' : 'items'}`;

  return (
    <Pressable
      onPress={onOpen}
      onLongPress={onActions}
      delayLongPress={350}
      accessibilityRole="button"
      accessibilityLabel={`Open ${list.name || 'shopping list'}`}
      style={({ pressed }) => [
        styles.card,
        {
          width,
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowColor: colors.primary,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={[`${colors.primary}24`, 'transparent', `${colors.secondary}1C`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.cardTop}>
        <View
          style={[
            styles.cardIcon,
            { backgroundColor: `${colors.primary}20`, borderColor: `${colors.primary}45` },
          ]}
        >
          <Ionicons name="bag-handle-outline" size={19} color={colors.primary} />
        </View>
        <View style={styles.cardHeading}>
          <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={2}>
            {list.name || 'Untitled list'}
          </Text>
          <Text style={[styles.cardMeta, { color: colors.textSecondary }]} numberOfLines={1}>
            {itemLabel} · {totals.purchasedCount} checked off
          </Text>
        </View>
        <TouchableOpacity
          onPress={onActions}
          accessibilityRole="button"
          accessibilityLabel={`Actions for ${list.name || 'list'}`}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.cardMenu}
        >
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.cardMiddle}>
        <ProgressBar progress={totals.progress} height={7} />
        <View style={styles.cardFooter}>
          <View style={styles.cardStat}>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Est. total</Text>
            <Text style={[styles.statValue, { color: colors.text }]} numberOfLines={1}>
              {formatMoney(totals.total)}
            </Text>
            <Text style={[styles.statHint, { color: colors.textMuted }]} numberOfLines={1}>
              {list.budget !== null ? `of ${formatMoney(list.budget)} budget` : 'No budget set'}
            </Text>
          </View>
          <View style={[styles.cardStat, styles.cardStatRight]}>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              {list.budget !== null ? 'Remaining' : 'Still to buy'}
            </Text>
            <Text
              style={[
                styles.statValue,
                {
                  color:
                    list.budget === null
                      ? colors.text
                      : overBudget
                      ? colors.error
                      : colors.success,
                },
              ]}
              numberOfLines={1}
            >
              {list.budget !== null
                ? overBudget
                  ? `-${formatMoney(Math.abs(totals.remaining ?? 0))}`
                  : formatMoney(totals.remaining ?? 0)
                : `${totals.count - totals.purchasedCount}`}
            </Text>
            <Text style={[styles.statHint, { color: colors.textMuted }]} numberOfLines={1}>
              {list.budget !== null
                ? overBudget
                  ? 'Over budget'
                  : 'Under budget'
                : 'items left'}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export default function ListsHomePage() {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    lists,
    loaded,
    storageError,
    appName,
    colors,
    createList,
    updateListMeta,
    duplicateList,
    deleteList,
  } = useApp();

  const [formOpen, setFormOpen] = useState(false);
  const [editingList, setEditingList] = useState<ShoppingList | null>(null);
  const [actionsList, setActionsList] = useState<ShoppingList | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ShoppingList | null>(null);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [error, setError] = useState('');

  const columns = width >= 1080 ? 3 : width >= 720 ? 2 : 1;
  const horizontalPadding = width >= 720 ? Theme.spacing.xl : Theme.spacing.lg;
  const cardWidth: DimensionValue = columns === 1 ? '100%' : columns === 2 ? '48%' : '31.5%';

  const itemCount = lists.reduce((sum, list) => sum + list.items.length, 0);
  const purchasedCount = lists.reduce(
    (sum, list) => sum + list.items.filter((item) => item.purchased).length,
    0
  );
  const estimatedTotal = lists.reduce((sum, list) => sum + listTotals(list).total, 0);
  const overallProgress = itemCount === 0 ? 0 : purchasedCount / itemCount;

  const openCreate = () => {
    setEditingList(null);
    setName('');
    setBudget('');
    setError('');
    setActionsList(null);
    setFormOpen(true);
  };

  const openEdit = (list: ShoppingList) => {
    setEditingList(list);
    setName(list.name);
    setBudget(list.budget === null ? '' : String(list.budget));
    setError('');
    setActionsList(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setError('');
  };

  const submitForm = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Give your list a name before saving.');
      return;
    }
    const rawBudget = budget.trim().replace(',', '.');
    let budgetValue: number | null = null;
    if (rawBudget) {
      const parsed = Number(rawBudget);
      if (!Number.isFinite(parsed) || parsed < 0) {
        setError('Enter a budget of 0 or more, or leave it blank.');
        return;
      }
      budgetValue = Math.round(parsed * 100) / 100;
    }
    if (editingList) {
      updateListMeta(editingList.id, { name: trimmed, budget: budgetValue });
    } else {
      createList(trimmed, budgetValue);
    }
    setFormOpen(false);
    setEditingList(null);
  };

  const askDelete = (list: ShoppingList) => {
    setActionsList(null);
    setDeleteTarget(list);
  };

  const performDelete = () => {
    if (!deleteTarget) return;
    deleteList(deleteTarget.id);
    setDeleteTarget(null);
  };

  const renderBody = () => {
    if (!loaded) {
      return (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            Loading your lists...
          </Text>
        </View>
      );
    }

    if (lists.length === 0) {
      return (
        <View style={styles.emptyBox}>
          <View
            style={[
              styles.emptyIcon,
              { backgroundColor: `${colors.primary}18`, borderColor: `${colors.primary}45` },
            ]}
          >
            <LinearGradient
              colors={[colors.primary, colors.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.emptyIconInner}
            >
              <Ionicons name="cart-outline" size={42} color="#FFFFFF" />
            </LinearGradient>
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Your shelves are empty</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Create a list for your next shop. Add items, set a budget and watch the progress glow
            as you tick things off.
          </Text>
          <GlowButton
            label="Create your first list"
            icon="add"
            onPress={openCreate}
            style={styles.emptyButton}
          />
        </View>
      );
    }

    return (
      <>
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowColor: colors.secondary,
            },
          ]}
        >
          <LinearGradient
            pointerEvents="none"
            colors={[`${colors.primary}2A`, 'transparent', `${colors.secondary}20`]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.summaryTop}>
            <View style={styles.summaryHead}>
              <Text style={[styles.overline, { color: colors.textSecondary }]}>
                Estimated across all lists
              </Text>
              <Text style={[styles.summaryTotal, { color: colors.text }]} numberOfLines={1}>
                {formatMoney(estimatedTotal)}
              </Text>
            </View>
            <View
              style={[
                styles.summaryBadge,
                { backgroundColor: `${colors.secondary}1F`, borderColor: `${colors.secondary}45` },
              ]}
            >
              <Ionicons name="sparkles" size={16} color={colors.secondary} />
              <Text style={[styles.summaryBadgeText, { color: colors.text }]}>
                {Math.round(overallProgress * 100)}%
              </Text>
            </View>
          </View>
          <View style={styles.summaryBottom}>
            <Text style={[styles.summaryHint, { color: colors.textSecondary }]} numberOfLines={2}>
              {purchasedCount} of {itemCount} items checked off
            </Text>
          </View>
          <ProgressBar progress={overallProgress} height={10} muted />
        </View>

        {storageError ? (
          <View
            style={[
              styles.errorBanner,
              { backgroundColor: `${colors.warning}18`, borderColor: `${colors.warning}55` },
            ]}
          >
            <Ionicons name="warning-outline" size={18} color={colors.warning} />
            <Text style={[styles.errorBannerText, { color: colors.text }]}>{storageError}</Text>
          </View>
        ) : null}

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your lists</Text>
          <Text style={[styles.sectionCount, { color: colors.textMuted }]}>
            {lists.length} {lists.length === 1 ? 'list' : 'lists'}
          </Text>
        </View>

        <View style={styles.cardGrid}>
          {lists.map((list) => (
            <ListCard
              key={list.id}
              list={list}
              width={cardWidth}
              onOpen={() => navigation.navigate('ListDetail', { listId: list.id })}
              onActions={() => setActionsList(list)}
            />
          ))}
        </View>

        <Text style={[styles.hint, { color: colors.textMuted }]}>
          Tip: long-press a list to rename, duplicate or delete it.
        </Text>
      </>
    );
  };

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPadding, paddingBottom: insets.bottom + 130 },
          ]}
        >
          <View style={styles.container}>
            <View style={styles.brandRow}>
              <View style={styles.brandLeft}>
                <Image
                  source={{ uri: LOGO_URI }}
                  contentFit="cover"
                  style={[styles.logo, { borderColor: colors.border }]}
                />
                <View style={styles.brandText}>
                  <Text style={[styles.brandName, { color: colors.text }]} numberOfLines={1}>
                    {appName}
                  </Text>
                  <Text style={[styles.brandTag, { color: colors.primary }]} numberOfLines={1}>
                    SMART SHOPPING
                  </Text>
                </View>
              </View>
              <IconButton
                icon="settings-outline"
                onPress={() => navigation.navigate('Settings')}
                label="Open settings"
              />
            </View>

            <View style={styles.titleBlock}>
              <Text style={[styles.pageTitle, { color: colors.text }]}>My Lists</Text>
              <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>
                {lists.length > 0
                  ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} across ${lists.length} ${
                      lists.length === 1 ? 'list' : 'lists'
                    }`
                  : 'Plan your shop, track every dollar.'}
              </Text>
            </View>

            {renderBody()}
          </View>
        </ScrollView>

        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <View
            pointerEvents="box-none"
            style={[
              styles.fabLayer,
              {
                paddingHorizontal: horizontalPadding,
                paddingBottom: insets.bottom + 20,
              },
            ]}
          >
            <TouchableOpacity
              onPress={openCreate}
              activeOpacity={0.9}
              accessibilityRole="button"
              accessibilityLabel="Create a new shopping list"
              style={[styles.fab, { shadowColor: colors.secondary }]}
            >
              <LinearGradient
                colors={[colors.primary, colors.secondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.fabInner}
              >
                <Ionicons name="add" size={22} color="#FFFFFF" />
                <Text style={styles.fabLabel}>New list</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <NeonSheet
        visible={formOpen}
        onClose={closeForm}
        title={editingList ? 'Edit list' : 'New shopping list'}
        subtitle={
          editingList
            ? 'Rename this list or adjust the spending limit.'
            : 'Name your list and set an optional spending limit.'
        }
      >
        <Field
          label="List name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            if (error) setError('');
          }}
          placeholder="e.g. Weekly groceries"
          autoFocus
          maxLength={60}
        />
        <Field
          label="Budget (optional)"
          value={budget}
          onChangeText={(text) => {
            setBudget(text);
            if (error) setError('');
          }}
          placeholder="No limit"
          keyboardType="decimal-pad"
          prefix="$"
          maxLength={10}
        />
        {error ? (
          <Text style={[styles.formError, { color: colors.error }]}>{error}</Text>
        ) : null}
        <GlowButton
          label={editingList ? 'Save changes' : 'Create list'}
          icon="checkmark"
          onPress={submitForm}
        />
      </NeonSheet>

      <NeonSheet
        visible={!!actionsList}
        onClose={() => setActionsList(null)}
        title={actionsList?.name ?? ''}
        subtitle={`${actionsList?.items.length ?? 0} ${
          actionsList?.items.length === 1 ? 'item' : 'items'
        } in this list`}
      >
        <TouchableOpacity
          style={[styles.actionRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => actionsList && openEdit(actionsList)}
          accessibilityRole="button"
        >
          <Ionicons name="create-outline" size={20} color={colors.primary} />
          <Text style={[styles.actionLabel, { color: colors.text }]}>Rename or edit budget</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => {
            if (actionsList) duplicateList(actionsList.id);
            setActionsList(null);
          }}
          accessibilityRole="button"
        >
          <Ionicons name="copy-outline" size={20} color={colors.secondary} />
          <Text style={[styles.actionLabel, { color: colors.text }]}>Duplicate list</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.actionRow,
            { backgroundColor: `${colors.error}12`, borderColor: `${colors.error}45` },
          ]}
          onPress={() => actionsList && askDelete(actionsList)}
          accessibilityRole="button"
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
          <Text style={[styles.actionLabel, { color: colors.error }]}>Delete list</Text>
        </TouchableOpacity>
      </NeonSheet>

      <NeonSheet
        visible={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete this list?"
        subtitle={
          deleteTarget
            ? `"${deleteTarget.name}" and its ${deleteTarget.items.length} ${
                deleteTarget.items.length === 1 ? 'item' : 'items'
              } will be removed for good.`
            : ''
        }
      >
        <GlowButton
          label="Delete list"
          icon="trash-outline"
          variant="danger"
          onPress={performDelete}
        />
        <GlowButton
          label="Keep list"
          variant="secondary"
          onPress={() => setDeleteTarget(null)}
        />
      </NeonSheet>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Theme.spacing.sm,
  },
  container: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: Theme.spacing.lg,
  },
  brandLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
  },
  brandText: {
    flexShrink: 1,
  },
  brandName: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: Theme.typography.fontSize.xxl,
  },
  brandTag: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: 10,
    letterSpacing: 2.2,
    marginTop: 1,
  },
  titleBlock: {
    marginBottom: Theme.spacing.lg,
    gap: 4,
  },
  pageTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 34,
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.lg,
    lineHeight: 23,
  },
  loadingBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 90,
    gap: 14,
  },
  loadingText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.lg,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: Theme.spacing.sm,
    gap: 14,
  },
  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  emptyIconInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 26,
    textAlign: 'center',
  },
  emptyText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.lg,
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 420,
  },
  emptyButton: {
    marginTop: 14,
    minWidth: 240,
  },
  summaryCard: {
    borderRadius: Theme.borderRadius.xl,
    borderWidth: 1,
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    overflow: 'hidden',
    shadowOpacity: 0.22,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
    gap: 12,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryHead: {
    flex: 1,
    gap: 4,
  },
  overline: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  summaryTotal: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 36,
    letterSpacing: -0.8,
  },
  summaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  summaryBadgeText: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.md,
  },
  summaryBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryHint: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    flexShrink: 1,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
  },
  errorBannerText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    flex: 1,
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: Theme.typography.fontSize.heading,
  },
  sectionCount: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.md,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    overflow: 'hidden',
    gap: 16,
    marginBottom: 2,
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeading: {
    flex: 1,
    gap: 3,
    paddingTop: 1,
  },
  cardTitle: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: 18,
    lineHeight: 23,
  },
  cardMeta: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
  },
  cardMenu: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -2,
    marginRight: -6,
  },
  cardMiddle: {
    gap: 14,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardStat: {
    flex: 1,
    gap: 1,
  },
  cardStatRight: {
    alignItems: 'flex-end',
  },
  statLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  statValue: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 20,
  },
  statHint: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
  },
  hint: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
    textAlign: 'center',
    marginTop: Theme.spacing.lg,
  },
  fabLayer: {
    flex: 1,
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  fab: {
    borderRadius: 999,
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  fabInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    height: 56,
    borderRadius: 999,
  },
  fabLabel: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.lg,
    color: '#FFFFFF',
  },
  formError: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: Theme.spacing.md,
    minHeight: 54,
  },
  actionLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.lg,
    flexShrink: 1,
  },
});
