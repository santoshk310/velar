import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AppSettings {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  systemNotifications: boolean;
  gameNotifications: boolean;
  pushNotifications: boolean;
}

const SETTINGS_KEY = '@app_settings';

const defaultSettings: AppSettings = {
  soundEnabled: true,
  vibrationEnabled: true,
  systemNotifications: true,
  gameNotifications: true,
  pushNotifications: true,
};

export async function getSettings(): Promise<AppSettings> {
  try {
    const settings = await AsyncStorage.getItem(SETTINGS_KEY);
    return settings ? { ...defaultSettings, ...JSON.parse(settings) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export async function saveSetting(key: keyof AppSettings, value: boolean) {
  try {
    const currentSettings = await getSettings();
    const newSettings = { ...currentSettings, [key]: value };
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
  } catch (error) {
    console.error('Failed to save setting:', error);
  }
}
