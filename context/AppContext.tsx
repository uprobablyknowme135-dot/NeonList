import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getColors, AppColors, ThemeMode } from '../theme/themes';
import { SEED_LISTS, ShoppingItem, ShoppingList } from '../data/seed';

export type { ShoppingItem, ShoppingList, ThemeMode };

const LISTS_KEY = '@neonlist/lists/v1';
const SETTINGS_KEY = '@neonlist/settings/v1';
export const DEFAULT_APP_NAME = 'NeonList';

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export interface ItemInput {
  name: string;
  category: string;
  quantity: number;
  price: number;
}

interface AppContextValue {
  loaded: boolean;
  storageError: string | null;
  lists: ShoppingList[];
  appName: string;
  themeMode: ThemeMode;
  colors: AppColors;
  createList: (name: string, budget: number | null) => string;
  updateListMeta: (id: string, patch: { name?: string; budget?: number | null }) => void;
  duplicateList: (id: string) => void;
  deleteList: (id: string) => void;
  addItem: (listId: string, input: ItemInput) => void;
  updateItem: (listId: string, itemId: string, input: ItemInput) => void;
  deleteItem: (listId: string, itemId: string) => void;
  togglePurchased: (listId: string, itemId: string) => void;
  changeQuantity: (listId: string, itemId: string, delta: number) => void;
  setAppName: (name: string) => void;
  setThemeMode: (mode: ThemeMode) => void;
  clearAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [appName, setAppNameState] = useState(DEFAULT_APP_NAME);
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [listsRaw, settingsRaw] = await Promise.all([
          AsyncStorage.getItem(LISTS_KEY),
          AsyncStorage.getItem(SETTINGS_KEY),
        ]);
        if (!active) return;
        if (listsRaw) {
          try {
            const parsed = JSON.parse(listsRaw);
            setLists(Array.isArray(parsed) ? parsed : SEED_LISTS);
          } catch {
            setLists(SEED_LISTS);
          }
        } else {
          setLists(SEED_LISTS);
        }
        if (settingsRaw) {
          try {
            const settings = JSON.parse(settingsRaw);
            if (typeof settings?.appName === 'string' && settings.appName.trim()) {
              setAppNameState(settings.appName);
            }
            if (settings?.themeMode === 'light' || settings?.themeMode === 'dark') {
              setThemeModeState(settings.themeMode);
            }
          } catch {
            // Corrupt settings fall back to the defaults below.
          }
        }
      } catch {
        if (active) {
          setLists(SEED_LISTS);
          setStorageError('Your saved lists could not be loaded on this device. New changes may not be kept.');
        }
      } finally {
        if (active) setLoaded(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(LISTS_KEY, JSON.stringify(lists)).catch(() => {
      setStorageError('We could not save your changes on this device. Free up some space and try again.');
    });
  }, [lists, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify({ appName, themeMode })).catch(() => {
      setStorageError('We could not save your preferences on this device.');
    });
  }, [appName, themeMode, loaded]);

  const touch = (list: ShoppingList): ShoppingList => ({ ...list, updatedAt: Date.now() });

  const createList = (name: string, budget: number | null): string => {
    const id = makeId();
    const list: ShoppingList = {
      id,
      name: name.trim(),
      budget,
      items: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setLists((prev) => [list, ...prev]);
    return id;
  };

  const updateListMeta = (id: string, patch: { name?: string; budget?: number | null }) => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === id
          ? touch({
              ...list,
              ...(typeof patch.name === 'string' ? { name: patch.name.trim() } : {}),
              ...(patch.budget !== undefined ? { budget: patch.budget } : {}),
            })
          : list
      )
    );
  };

  const duplicateList = (id: string) => {
    setLists((prev) => {
      const source = prev.find((list) => list.id === id);
      if (!source) return prev;
      const copy: ShoppingList = {
        ...source,
        id: makeId(),
        name: `${source.name} copy`,
        items: source.items.map((item) => ({ ...item, id: makeId() })),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const index = prev.findIndex((list) => list.id === id);
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });
  };

  const deleteList = (id: string) => {
    setLists((prev) => prev.filter((list) => list.id !== id));
  };

  const addItem = (listId: string, input: ItemInput) => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? touch({ ...list, items: [...list.items, { ...input, id: makeId(), purchased: false }] })
          : list
      )
    );
  };

  const updateItem = (listId: string, itemId: string, input: ItemInput) => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? touch({
              ...list,
              items: list.items.map((item) => (item.id === itemId ? { ...item, ...input } : item)),
            })
          : list
      )
    );
  };

  const deleteItem = (listId: string, itemId: string) => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? touch({ ...list, items: list.items.filter((item) => item.id !== itemId) })
          : list
      )
    );
  };

  const togglePurchased = (listId: string, itemId: string) => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? touch({
              ...list,
              items: list.items.map((item) =>
                item.id === itemId ? { ...item, purchased: !item.purchased } : item
              ),
            })
          : list
      )
    );
  };

  const changeQuantity = (listId: string, itemId: string, delta: number) => {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? touch({
              ...list,
              items: list.items.map((item) =>
                item.id === itemId
                  ? { ...item, quantity: Math.max(1, Math.min(999, item.quantity + delta)) }
                  : item
              ),
            })
          : list
      )
    );
  };

  const setAppName = (name: string) => setAppNameState(name);
  const setThemeMode = (mode: ThemeMode) => setThemeModeState(mode);

  const clearAllData = async () => {
    setLists([]);
    setAppNameState(DEFAULT_APP_NAME);
    setThemeModeState('dark');
    try {
      await AsyncStorage.multiSet([
        [LISTS_KEY, '[]'],
        [SETTINGS_KEY, JSON.stringify({ appName: DEFAULT_APP_NAME, themeMode: 'dark' })],
      ]);
    } catch {
      setStorageError('We could not remove the saved data on this device.');
    }
  };

  const value: AppContextValue = {
    loaded,
    storageError,
    lists,
    appName,
    themeMode,
    colors: getColors(themeMode),
    createList,
    updateListMeta,
    duplicateList,
    deleteList,
    addItem,
    updateItem,
    deleteItem,
    togglePurchased,
    changeQuantity,
    setAppName,
    setThemeMode,
    clearAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function formatMoney(value: number): string {
  return `$${(Math.round(value * 100) / 100).toFixed(2)}`;
}

export function listTotals(list: ShoppingList) {
  const total = list.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const spent = list.items
    .filter((item) => item.purchased)
    .reduce((sum, item) => sum + item.quantity * item.price, 0);
  const purchasedCount = list.items.filter((item) => item.purchased).length;
  const count = list.items.length;
  const remaining = list.budget === null ? null : list.budget - total;
  const progress = count === 0 ? 0 : purchasedCount / count;
  return { total, spent, purchasedCount, count, remaining, progress };
}
