import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ToggleItem from '../components/ToggleItem';
import { AppSettings, getSettings, saveSetting } from '../services/settings';

export default function NotificationsScreen() {
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const savedSettings = await getSettings();
    setSettings(savedSettings);
  };

  const handleToggle = async (key: keyof AppSettings, value: boolean) => {
    await saveSetting(key, value);
    setSettings(prev => prev ? { ...prev, [key]: value } : null);
  };

  if (!settings) return null;

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Notifications</Text>
      </View>

      <View style={styles.content}>
        <ToggleItem
          label="System Notifications"
          value={settings.systemNotifications}
          onValueChange={(value) => handleToggle('systemNotifications', value)}
        />
        <ToggleItem
          label="Game Notifications"
          value={settings.gameNotifications}
          onValueChange={(value) => handleToggle('gameNotifications', value)}
        />
        <ToggleItem
          label="Push Notifications"
          value={settings.pushNotifications}
          onValueChange={(value) => handleToggle('pushNotifications', value)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E31E24',
  },
  headerContainer: {
    padding: 25,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
  },
});
