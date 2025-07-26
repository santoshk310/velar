import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';
import { openSupport } from '../utils/share';

export default function BottomNavBar() {
  const insets = useSafeAreaInsets();
  const { authData } = useAuth();

  const navItems = [
    { name: 'Transactions', icon: 'list', route: '/transactions' },
    { name: 'My Bids', icon: 'bookmark', route: '/bids' },
    { name: 'Home', icon: 'home', route: '/(tabs)' },
    { name: 'Funds', icon: 'dollar-sign', route: '/funds' },
    { 
      name: 'Support', 
      icon: 'headphones', 
      action: () => openSupport(authData.user?.username, authData.user?.phone) 
    },
  ];

  return (
    <>
      <View style={[
        styles.container, 
        { paddingBottom: Platform.OS === 'ios' ? insets.bottom : 10 }
      ]}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.navItem}
            onPress={() => {
              if (item.action) {
                item.action();
              } else {
                router.push(item.route);
              }
            }}
          >
            <Feather 
              name={item.icon as any} 
              size={24} 
              color={item.name === 'Home' ? '#E31E24' : '#666'}
            />
            <Text style={[
              styles.navText,
              item.name === 'Home' && styles.activeNavText
            ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Add spacer for system navigation */}
      <View style={styles.systemNavSpacer} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    justifyContent: 'space-around',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  systemNavSpacer: {
    height: Platform.OS === 'android' ? 48 : 0,
    backgroundColor: '#000',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  activeNavText: {
    color: '#E31E24',
  },
});
