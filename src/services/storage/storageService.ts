import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StorageKey } from './storageKeys';

export const storageService = {
  async getString(key: StorageKey): Promise<string | null> {
    return AsyncStorage.getItem(key);
  },

  async setString(key: StorageKey, value: string): Promise<void> {
    await AsyncStorage.setItem(key, value);
  },

  async getJSON<T>(key: StorageKey): Promise<T | null> {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) {
      return null;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  async setJSON<T>(key: StorageKey, value: T): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },

  async remove(key: StorageKey): Promise<void> {
    await AsyncStorage.removeItem(key);
  },

  async clearAll(keys: readonly StorageKey[]): Promise<void> {
    await AsyncStorage.removeMany([...keys]);
  },
};
