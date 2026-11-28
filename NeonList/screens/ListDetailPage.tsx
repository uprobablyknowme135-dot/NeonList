import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Theme } from '../theme/AppTheme';
import {
  formatMoney,
  ItemInput,
  listTotals,
  ShoppingItem,
  useApp,
} from '../contexts/AppContext';
import { CATEGORIES, CategoryDef, getCategory } from '../data/categories';
import { AppBackground } from '../components/AppBackground';
import { NeonSheet } from '../components/NeonSheet';
import { Field, GlowButton, IconButton, ProgressBar } from '../components/ui';

function ItemRow({
  item,
  onToggle,
  onEdit,
  onChangeQuantity,
}: {
  item: ShoppingItem;
  onToggle: () => void;
  onEdit: () => void;
  onChangeQuantity: (delta: number) => void;
}) {
  const { colors } = useApp();
  const subtotal = item.quantity * item.price;
  return (
    <View style={[styles.itemRow, { borderBottomColor: colors.divider }]}>
      <TouchableOpacity
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as ${item.purchased ? 'not purchased' : 'purchased'}`}
        style={styles.checkTouch}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.checkBox,
            {
              borderColor: item.purchased ? colors.success : colors.border,
              backgroundColor: item.purchased ? colors.success : 'transparent',
            },
          ]}
        >
          {item.purchased ? <Ionicons name="checkmark" size={16} color="#FFFFFF" /> : null}
        </View>
      </TouchableOpacity>

      <Pressable
        onPress={onEdit}
        style={styles.itemMain}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.name}`}
      >
        <Text
          style={[
            styles.itemName,
            {
              color: item.purchased ? colors.textMuted : colors.text,
              textDecorationLine: item.purchased ? 'line-through' : 'none',
            },
          ]}
        >
          {item.name}
        </Text>
        <Text style={[styles.itemMeta, { color: colors.textMuted }]} numberOfLines={1}>
          {item.quantity} × {formatMoney(item.price)}
        </Text>
      </Pressable>

      <View style={styles.itemRight}>
        <Text
          style={[
            styles.itemSubtotal,
            { color: item.purchased ? colors.textMuted : colors.text },
          ]}
        >
          {formatMoney(subtotal)}
        </Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity
            onPress={() => onChangeQuantity(-1)}
            disabled={item.quantity <= 1}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
            accessibilityRole="button"
            accessibilityLabel={`Decrease quantity of ${item.name}`}
            accessibilityState={{ disabled: item.quantity <= 1 }}
            style={[
              styles.qtyButton,
              {
                borderColor: colors.border,
                backgroundColor: colors.surface,
                opacity: item.quantity <= 1 ? 0.4 : 1,
              },
            ]}
          >
            <Ionicons name="remove" size={16} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.qtyValue, { color: colors.text }]}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => onChangeQuantity(1)}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
            accessibilityRole="button"
            accessibilityLabel={`Increase quantity of ${item.name}`}
            style={[
              styles.qtyButton,
              { borderColor: colors.border, backgroundColor: colors.surface },
            ]}
          >
            <Ionicons name="add" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function CategorySection({
  category,
  items,
  collapsed,
  onToggleCollapsed,
  onToggleItem,
  onEditItem,
  onChangeQuantity,
}: {
  category: CategoryDef;
  items: ShoppingItem[];
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onToggleItem: (item: ShoppingItem) => void;
  onEditItem: (item: ShoppingItem) => void;
  onChangeQuantity: (item: ShoppingItem, delta: number) => void;
}) {
  const { colors } = useApp();
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const done = items.filter((item) => item.purchased).length;

  return (
    <View
      style={[
        styles.categoryCard,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Pressable
        onPress={onToggleCollapsed}
        style={styles.categoryHeader}
        accessibilityRole="button"
        accessibilityLabel={`${collapsed ? 'Expand' : 'Collapse'} ${category.label}`}
      >
        <View
          style={[
            styles.categoryIcon,
            { backgroundColor: `${category.color}24`, borderColor: `${category.color}4D` },
          ]}
        >
          <Ionicons name={category.icon} size={17} color={category.color} />
        </View>
        <View style={styles.categoryHeading}>
          <Text style={[styles.categoryTitle, { color: colors.text }]} numberOfLines={1}>
            {category.label}
          </Text>
          <Text style={[styles.categoryMeta, { color: colors.textMuted }]}>
            {done}/{items.length} done
          </Text>
        </View>
        <Text style={[styles.categorySubtotal, { color: colors.textSecondary }]}>
          {formatMoney(subtotal)}
        </Text>
        <Ionicons
          name={collapsed ? 'chevron-down' : 'chevron-up'}
          size={18}
          color={colors.textMuted}
        />
      </Pressable>

      {collapsed
        ? null
        : items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onToggle={() => onToggleItem(item)}
              onEdit={() => onEditItem(item)}
              onChangeQuantity={(delta) => onChangeQuantity(item, delta)}
            />
          ))}
    </View>
  );
}

export default function ListDetailPage() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const {
    lists,
    colors,
    addItem,
    updateItem,
    deleteItem,
    togglePurchased,
    changeQuantity,
    updateListMeta,
  } = useApp();

  const listId: string | undefined = route.params?.listId;
  const list = lists.find((entry) => entry.id === listId);

  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [itemFormOpen, setItemFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState('produce');
  const [itemQty, setItemQty] = useState('1');
  const [itemPrice, setItemPrice] = useState('');
  const [itemError, setItemError] = useState('');

  const [budgetOpen, setBudgetOpen] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState('');
  const [budgetError, setBudgetError] = useState('');

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [shareError, setShareError] = useState('');

  const horizontalPadding = width >= 720 ? Theme.spacing.xl : Theme.spacing.lg;

  const totals = list ? listTotals(list) : null;

  const groups = list
    ? CATEGORIES.map((category) => ({
        category,
        items: list.items.filter((item) => getCategory(item.category).key === category.key),
      })).filter((group) => group.items.length > 0)
    : [];

  const openAddItem = () => {
    setEditingItem(null);
    setItemName('');
    setItemCategory('produce');
    setItemQty('1');
    setItemPrice('');
    setItemError('');
    setItemFormOpen(true);
  };

  const openEditItem = (item: ShoppingItem) => {
    setEditingItem(item);
    setItemName(item.name);
    setItemCategory(getCategory(item.category).key);
    setItemQty(String(item.quantity));
    setItemPrice(item.price > 0 ? String(item.price) : '');
    setItemError('');
    setItemFormOpen(true);
  };

  const closeItemForm = () => {
    setItemFormOpen(false);
    setItemError('');
  };

  const submitItem = () => {
    if (!list || !totals) return;
    const trimmed = itemName.trim();
    if (!trimmed) {
      setItemError('Add a name for this item.');
      return;
    }
    const qty = Number(itemQty.trim().replace(',', '.'));
    if (!Number.isFinite(qty) || qty < 1 || Math.floor(qty) !== qty || qty > 999) {
      setItemError('Quantity has to be a whole number between 1 and 999.');
      return;
    }
    const rawPrice = itemPrice.trim().replace(',', '.');
    const price = rawPrice ? Number(rawPrice) : 0;
    if (!Number.isFinite(price) || price < 0) {
      setItemError('Enter a price of 0 or more, or leave it blank.');
      return;
    }
    const input: ItemInput = {
      name: trimmed,
      category: itemCategory,
      quantity: qty,
      price: Math.round(price * 100) / 100,
    };
    if (editingItem) {
      updateItem(list.id, editingItem.id, input);
    } else {
      addItem(list.id, input);
    }
    setItemFormOpen(false);
    setEditingItem(null);
  };

  const askDeleteItem = () => {
    if (!list || !editingItem) return;
    setDeleteOpen(true);
  };

  const performDeleteItem = () => {
    if (!list || !editingItem) return;
    deleteItem(list.id, editingItem.id);
    setDeleteOpen(false);
    setItemFormOpen(false);
    setEditingItem(null);
  };

  const openBudget = () => {
    if (!list) return;
    setBudgetDraft(list.budget === null ? '' : String(list.budget));
    setBudgetError('');
    setBudgetOpen(true);
  };

  const saveBudget = () => {
    if (!list) return;
    const raw = budgetDraft.trim().replace(',', '.');
    if (!raw) {
      updateListMeta(list.id, { budget: null });
      setBudgetOpen(false);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) {
      setBudgetError('Enter a budget of 0 or more, or leave it blank.');
      return;
    }
    updateListMeta(list.id, { budget: Math.round(parsed * 100) / 100 });
    setBudgetOpen(false);
  };

  const shareList = async () => {
    if (!list || !totals) return;
    const lines: string[] = [
      list.name,
      'NeonList shopping list',
      '',
    ];
    groups.forEach((group) => {
      lines.push(group.category.label.toUpperCase());
      group.items.forEach((item) => {
        const subtotal = item.quantity * item.price;
        lines.push(
          `• ${item.quantity} × ${item.name} — ${formatMoney(subtotal)}${
            item.purchased ? ' (purchased)' : ''
          }`
        );
      });
      lines.push('');
    });
    lines.push(`Estimated total: ${formatMoney(totals.total)}`);
    if (list.budget !== null) {
      lines.push(
        `Budget: ${formatMoney(list.budget)} · Remaining: ${formatMoney(totals.remaining ?? 0)}`
      );
    }
    lines.push(`Progress: ${totals.purchasedCount} of ${totals.count} items purchased`);
    try {
      await Share.share({ title: list.name, message: lines.join('\n') });
      setShareError('');
    } catch {
      setShareError('The share sheet could not open on this device. Please try again.');
    }
  };

  const missingView = (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <View style={styles.missingBox}>
          <Ionicons name="bag-remove-outline" size={52} color={colors.textMuted} />
          <Text style={[styles.missingTitle, { color: colors.text }]}>This list is gone</Text>
          <Text style={[styles.missingText, { color: colors.textSecondary }]}>
            It may have been deleted. Head back to see your other lists.
          </Text>
          <GlowButton
            label="Back to my lists"
            icon="arrow-back"
            onPress={() => navigation.goBack()}
            style={styles.missingButton}
          />
        </View>
      </SafeAreaView>
    </AppBackground>
  );

  if (!list || !totals) return missingView;

  const overBudget = totals.remaining !== null && totals.remaining < 0;
  const percent = Math.round(totals.progress * 100);

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        <View
          style={[
            styles.header,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <View style={styles.headerInner}>
            <IconButton icon="arrow-back" onPress={() => navigation.goBack()} label="Go back" />
            <View style={styles.headerTitleBlock}>
              <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={2}>
                {list.name}
              </Text>
              <Text style={[styles.headerMeta, { color: colors.textMuted }]} numberOfLines={1}>
                {totals.count} {totals.count === 1 ? 'item' : 'items'} ·{' '}
                {formatMoney(totals.total)} estimated
              </Text>
            </View>
            <IconButton
              icon="share-social-outline"
              onPress={shareList}
              label="Share this list"
            />
          </View>
        </View>

        <View style={[styles.budgetWrap, { paddingHorizontal: horizontalPadding }]}>
          <View
            style={[
              styles.budgetCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                shadowColor: colors.primary,
              },
            ]}
          >
            <LinearGradient
              pointerEvents="none"
              colors={[`${colors.primary}22`, 'transparent', `${colors.secondary}1C`]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.budgetTop}>
              <View style={styles.budgetLabelRow}>
                <Ionicons name="speedometer-outline" size={15} color={colors.primary} />
                <Text style={[styles.overline, { color: colors.textSecondary }]}>
                  Budget tracker
                </Text>
              </View>
              <TouchableOpacity
                onPress={openBudget}
                accessibilityRole="button"
                accessibilityLabel="Edit budget"
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={styles.editBudget}
              >
                <Text style={[styles.editBudgetText, { color: colors.primary }]}>
                  Edit
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.budgetStats}>
              <View style={styles.budgetStat}>
                <Text style={[styles.budgetStatLabel, { color: colors.textMuted }]}>Limit</Text>
                <Text
                  style={[styles.budgetStatValue, { color: colors.text }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.7}
                >
                  {list.budget !== null ? formatMoney(list.budget) : 'None'}
                </Text>
              </View>
              <View style={[styles.budgetStat, styles.budgetStatMid]}>
                <Text style={[styles.budgetStatLabel, { color: colors.textMuted }]}>Estimated</Text>
                <Text
                  style={[styles.budgetStatValue, { color: colors.text }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.7}
                >
                  {formatMoney(totals.total)}
                </Text>
              </View>
              <View style={[styles.budgetStat, styles.budgetStatRight]}>
                <Text style={[styles.budgetStatLabel, { color: colors.textMuted }]}>Remaining</Text>
                <Text
                  style={[
                    styles.budgetStatValue,
                    {
                      color:
                        list.budget === null
                          ? colors.textMuted
                          : overBudget
                          ? colors.error
                          : colors.success,
                    },
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.7}
                >
                  {list.budget !== null
                    ? overBudget
                      ? `-${formatMoney(Math.abs(totals.remaining ?? 0))}`
                      : formatMoney(totals.remaining ?? 0)
                    : 'No limit'}
                </Text>
              </View>
            </View>

            <ProgressBar progress={totals.progress} height={9} muted={totals.progress >= 1} />
            <View style={styles.budgetBottom}>
              <Text
                style={[styles.budgetHint, { color: colors.textSecondary }]}
                numberOfLines={2}
              >
                {totals.purchasedCount} of {totals.count} purchased · {formatMoney(totals.spent)}{' '}
                spent
              </Text>
              <Text style={[styles.budgetPercent, { color: colors.text }]}>{percent}%</Text>
            </View>
            {overBudget ? (
              <Text style={[styles.overBudgetNote, { color: colors.error }]}>
                You are {formatMoney(Math.abs(totals.remaining ?? 0))} over your limit.
              </Text>
            ) : null}
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPadding, paddingBottom: 32 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {shareError ? (
              <View
                style={[
                  styles.shareError,
                  {
                    backgroundColor: `${colors.warning}18`,
                    borderColor: `${colors.warning}55`,
                  },
                ]}
              >
                <Ionicons name="warning-outline" size={18} color={colors.warning} />
                <Text style={[styles.shareErrorText, { color: colors.text }]}>{shareError}</Text>
                <TouchableOpacity
                  onPress={() => setShareError('')}
                  accessibilityRole="button"
                  accessibilityLabel="Dismiss share message"
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons name="close" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>
            ) : null}

            {list.items.length === 0 ? (
              <View style={styles.emptyBox}>
                <View
                  style={[
                    styles.emptyIcon,
                    {
                      backgroundColor: `${colors.primary}18`,
                      borderColor: `${colors.primary}45`,
                    },
                  ]}
                >
                  <Ionicons name="basket-outline" size={38} color={colors.primary} />
                </View>
                <Text style={[styles.emptyTitle, { color: colors.text }]}>
                  Nothing in this list yet
                </Text>
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  Add your first item with a category, quantity and price. Your totals will update
                  as you go.
                </Text>
                <GlowButton
                  label="Add your first item"
                  icon="add"
                  onPress={openAddItem}
                  style={styles.emptyButton}
                />
              </View>
            ) : (
              <>
                <View style={styles.itemsHeading}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>Items</Text>
                  <Text style={[styles.sectionCount, { color: colors.textMuted }]}>
                    {totals.count - totals.purchasedCount} left
                  </Text>
                </View>
                {groups.map((group) => (
                  <CategorySection
                    key={group.category.key}
                    category={group.category}
                    items={group.items}
                    collapsed={!!collapsed[group.category.key]}
                    onToggleCollapsed={() =>
                      setCollapsed((prev) => ({
                        ...prev,
                        [group.category.key]: !prev[group.category.key],
                      }))
                    }
                    onToggleItem={(item) => togglePurchased(list.id, item.id)}
                    onEditItem={openEditItem}
                    onChangeQuantity={(item, delta) =>
                      changeQuantity(list.id, item.id, delta)
                    }
                  />
                ))}
                <Text style={[styles.tip, { color: colors.textMuted }]}>
                  Tap an item to edit it. Tick the circle when it lands in your cart.
                </Text>
              </>
            )}
          </View>
        </ScrollView>

        {list.items.length > 0 ? (
          <View
            style={[
              styles.bottomBar,
              { paddingHorizontal: horizontalPadding, paddingBottom: insets.bottom + 12 },
            ]}
          >
            <View style={styles.bottomBarInner}>
              <GlowButton label="Add item" icon="add" onPress={openAddItem} />
            </View>
          </View>
        ) : null}
      </SafeAreaView>

      <NeonSheet
        visible={itemFormOpen}
        onClose={closeItemForm}
        title={editingItem ? 'Edit item' : 'Add item'}
        subtitle={
          editingItem
            ? 'Update the details or remove this item from the list.'
            : 'Add a name, category, quantity and price.'
        }
      >
        <Field
          label="Item name"
          value={itemName}
          onChangeText={(text) => {
            setItemName(text);
            if (itemError) setItemError('');
          }}
          placeholder="e.g. Oat milk"
          autoFocus
          maxLength={80}
        />

        <View style={styles.categoryField}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Category</Text>
          <View style={styles.chipWrap}>
            {CATEGORIES.map((category) => {
              const selected = itemCategory === category.key;
              return (
                <TouchableOpacity
                  key={category.key}
                  onPress={() => setItemCategory(category.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: selected ? `${category.color}26` : colors.surface,
                      borderColor: selected ? category.color : colors.border,
                    },
                  ]}
                >
                  <Ionicons
                    name={category.icon}
                    size={15}
                    color={selected ? category.color : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.chipLabel,
                      { color: selected ? colors.text : colors.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    {category.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.twoCols}>
          <View style={styles.twoCol}>
            <Field
              label="Quantity"
              value={itemQty}
              onChangeText={(text) => {
                setItemQty(text);
                if (itemError) setItemError('');
              }}
              placeholder="1"
              keyboardType="number-pad"
              maxLength={3}
            />
          </View>
          <View style={styles.twoCol}>
            <Field
              label="Price each"
              value={itemPrice}
              onChangeText={(text) => {
                setItemPrice(text);
                if (itemError) setItemError('');
              }}
              placeholder="0.00"
              keyboardType="decimal-pad"
              prefix="$"
              maxLength={10}
            />
          </View>
        </View>

        {itemError ? (
          <Text style={[styles.formError, { color: colors.error }]}>{itemError}</Text>
        ) : null}

        <GlowButton
          label={editingItem ? 'Save changes' : 'Add to list'}
          icon="checkmark"
          onPress={submitItem}
        />

        {editingItem ? (
          <GlowButton
            label="Delete item"
            icon="trash-outline"
            variant="danger"
            onPress={askDeleteItem}
          />
        ) : null}
      </NeonSheet>

      <NeonSheet
        visible={budgetOpen}
        onClose={() => setBudgetOpen(false)}
        title="Spending limit"
        subtitle="Set how much you want to spend on this list. Leave it blank for no limit."
      >
        <Field
          label="Budget"
          value={budgetDraft}
          onChangeText={(text) => {
            setBudgetDraft(text);
            if (budgetError) setBudgetError('');
          }}
          placeholder="No limit"
          keyboardType="decimal-pad"
          prefix="$"
          maxLength={10}
          autoFocus
        />
        {budgetError ? (
          <Text style={[styles.formError, { color: colors.error }]}>{budgetError}</Text>
        ) : null}
        <GlowButton label="Save budget" icon="checkmark" onPress={saveBudget} />
        {list.budget !== null ? (
          <GlowButton
            label="Remove budget"
            icon="close-circle-outline"
            variant="secondary"
            onPress={() => {
              updateListMeta(list.id, { budget: null });
              setBudgetOpen(false);
            }}
          />
        ) : null}
      </NeonSheet>

      <NeonSheet
        visible={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete this item?"
        subtitle={
          editingItem ? `"${editingItem.name}" will be removed from this list.` : ''
        }
      >
        <GlowButton
          label="Delete item"
          icon="trash-outline"
          variant="danger"
          onPress={performDeleteItem}
        />
        <GlowButton
          label="Keep item"
          variant="secondary"
          onPress={() => setDeleteOpen(false)}
        />
      </NeonSheet>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    paddingTop: Theme.spacing.sm,
  },
  headerInner: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitleBlock: {
    flex: 1,
    gap: 2,
    paddingHorizontal: 2,
  },
  headerTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 22,
    lineHeight: 27,
  },
  headerMeta: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
  },
  budgetWrap: {
    paddingTop: Theme.spacing.md,
  },
  budgetCard: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    borderRadius: Theme.borderRadius.xl,
    borderWidth: 1,
    padding: Theme.spacing.md,
    overflow: 'hidden',
    gap: 10,
    shadowOpacity: 0.24,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 7,
  },
  budgetTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  budgetLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  overline: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: 10,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  editBudget: {
    minWidth: 44,
    minHeight: 28,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  editBudgetText: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.md,
  },
  budgetStats: {
    flexDirection: 'row',
    gap: 8,
  },
  budgetStat: {
    flex: 1,
    gap: 1,
  },
  budgetStatMid: {
    alignItems: 'center',
  },
  budgetStatRight: {
    alignItems: 'flex-end',
  },
  budgetStatLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  budgetStatValue: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 19,
    width: '100%',
  },
  budgetBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  budgetHint: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
    flex: 1,
    lineHeight: 17,
  },
  budgetPercent: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.md,
  },
  overBudgetNote: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.sm,
  },
  scroll: {
    flex: 1,
    marginTop: Theme.spacing.sm,
  },
  scrollContent: {
    paddingTop: Theme.spacing.sm,
  },
  container: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  itemsHeading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: Theme.spacing.sm,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: Theme.typography.fontSize.heading,
  },
  sectionCount: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
  },
  categoryCard: {
    borderRadius: Theme.borderRadius.lg,
    borderWidth: 1,
    marginBottom: Theme.spacing.md,
    overflow: 'hidden',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    minHeight: 56,
  },
  categoryIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryHeading: {
    flex: 1,
    gap: 1,
  },
  categoryTitle: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.lg,
  },
  categoryMeta: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
  },
  categorySubtotal: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
    marginRight: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    minHeight: 66,
  },
  checkTouch: {
    width: 48,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBox: {
    width: 25,
    height: 25,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemMain: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 8,
    gap: 2,
  },
  itemName: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.lg,
    lineHeight: 22,
    flexShrink: 1,
  },
  itemMeta: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
  },
  itemRight: {
    alignItems: 'flex-end',
    gap: 3,
  },
  itemSubtotal: {
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.md,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    minWidth: 24,
    textAlign: 'center',
    fontFamily: Theme.typography.fontFamily.bodyBold,
    fontSize: Theme.typography.fontSize.md,
  },
  tip: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.sm,
    textAlign: 'center',
    marginTop: Theme.spacing.sm,
    lineHeight: 18,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: Theme.spacing.sm,
    gap: 12,
  },
  emptyIcon: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 23,
    textAlign: 'center',
  },
  emptyText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    lineHeight: 21,
    textAlign: 'center',
    maxWidth: 380,
  },
  emptyButton: {
    marginTop: 10,
    minWidth: 230,
  },
  bottomBar: {
    paddingTop: 10,
    paddingBottom: 12,
  },
  bottomBarInner: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  categoryField: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
  },
  chipLabel: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
    flexShrink: 1,
  },
  twoCols: {
    flexDirection: 'row',
    gap: 12,
  },
  twoCol: {
    flex: 1,
  },
  formError: {
    fontFamily: Theme.typography.fontFamily.bodyMedium,
    fontSize: Theme.typography.fontSize.md,
    lineHeight: 20,
  },
  shareError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  shareErrorText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.md,
    flex: 1,
    lineHeight: 20,
  },
  missingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Theme.spacing.xl,
    gap: 12,
  },
  missingTitle: {
    fontFamily: Theme.typography.fontFamily.heading,
    fontSize: 24,
    textAlign: 'center',
  },
  missingText: {
    fontFamily: Theme.typography.fontFamily.body,
    fontSize: Theme.typography.fontSize.lg,
    lineHeight: 23,
    textAlign: 'center',
    maxWidth: 380,
  },
  missingButton: {
    marginTop: 8,
    minWidth: 220,
  },
});
