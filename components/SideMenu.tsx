import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { shareViaWhatsApp } from '../utils/share';

type SideMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  username?: string;
  phone?: string;
  onLogout: () => void;
};

export default function SideMenu({ isOpen, onClose, username, phone, onLogout }: SideMenuProps) {
  const menuStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withTiming(isOpen ? 0 : -300, {
            duration: 300,
          }),
        },
      ],
    };
  });

  const menuItems = [
    { icon: 'plus-circle', label: 'Add Fund', route: '/add-fund' },
    { icon: 'minus-circle', label: 'Withdraw Fund', route: { pathname: '/add-fund', params: { type: 'withdraw' }} },
    { icon: 'bookmark', label: 'My Bids', route: '/bids' },
    { icon: 'book', label: 'Pass Book', route: '/transactions' },
    { icon: 'dollar-sign', label: 'Funds', route: '/funds' },
    { icon: 'bell', label: 'Notifications', route: '/notifications' },
    { icon: 'bar-chart-2', label: 'Chart', route: '/chart' },
    { icon: 'percent', label: 'Game Rate', route: '/game-ratios' },
    { icon: 'clock', label: 'Time Table', route: '/time-table' },
    { icon: 'file-text', label: 'Notice Board / Rules', route: '/notice-board' },
    { icon: 'settings', label: 'Settings', route: '/settings' },
    { icon: 'key', label: 'Change Password', route: '/change-password' },
    { icon: 'share-2', label: 'Share App', action: shareViaWhatsApp },
  ];

  const renderMenuItem = ({ item, index }: { item: any; index: number }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={() => {
        onClose();
        if (item.action) {
          item.action();
        } else {
          router.push(item.route);
        }
      }}
      activeOpacity={0.7}
      hitSlop={{ top: 10, bottom: 10 }}
    >
      <Feather name={item.icon as any} size={24} color="#666" />
      <Text style={styles.menuItemText}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <>
      {isOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={onClose}
        />
      )}
      <Animated.View style={[styles.menu, menuStyle]}>
        <View style={styles.userInfo}>
          <View style={styles.userAvatar}>
            <Feather name="user" size={40} color="#666" />
          </View>
          <Text style={styles.username}>{username}</Text>
          <Text style={styles.phone}>{phone}</Text>
        </View>
        
        <FlatList
          data={menuItems}
          renderItem={renderMenuItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListFooterComponent={() => (
            <TouchableOpacity
              style={[styles.menuItem, styles.logoutItem]}
              onPress={onLogout}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10 }}
            >
              <Feather name="log-out" size={24} color="#E31E24" />
              <Text style={[styles.menuItemText, styles.logoutText]}>Logout</Text>
            </TouchableOpacity>
          )}
        />
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  menu: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 300,
    backgroundColor: 'white',
    paddingTop: 20, // Reduced further from 30
    paddingHorizontal: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: 10, // Reduced from 15
  },
  userAvatar: {
    width: 45, // Reduced from 50
    height: 45, // Reduced from 50
    borderRadius: 23,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5, // Reduced from 8
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  phone: {
    fontSize: 14,
    color: '#666',
  },
  menuItemsContainer: {
    zIndex: 2,
  },
  listContent: {
    paddingBottom: 20, // Reduced from 150 since we don't want scrolling
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10, // Reduced from 12
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    zIndex: 3,
  },
  menuItemText: {
    marginLeft: 15,
    fontSize: 16,
    color: '#666',
  },
  logoutText: {
    color: '#E31E24',
  },
  logoutItem: {
    marginTop: 10, // Reduced from 20
    marginBottom: 10, // Reduced from 30
  },
});
