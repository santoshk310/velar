import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const menuItems = [
  {
    icon: 'plus-circle',
    title: 'Add Fund',
    description: 'You can add fund to your wallet',
    route: '/add-fund'
  },
  {
    icon: 'minus-circle',
    title: 'Withdraw Fund',
    description: 'You can withdraw winnings',
    route: { pathname: '/add-fund', params: { type: 'withdraw' } }
  },
  {
    icon: 'credit-card',
    title: 'Bank Details',
    description: 'Add your bank detail for withdrawals',
    route: '/bank-details'
  },
  {
    icon: 'folder',
    title: 'Add Fund History',
    description: 'You can check your add point history',
    route: '/add-fund-history'
  },
  {
    icon: 'folder',
    title: 'Withdraw Fund History',
    description: 'You can check your Withdraw point history',
    route: '/withdraw-history'
  }
];

export default function FundsScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Funds</Text>
      </View>

      <View style={styles.content}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => router.push(item.route)}
          >
            <View style={styles.menuLeft}>
              <View style={styles.redLine} />
              <Feather name={item.icon as any} size={24} color="#666" style={styles.icon} />
              <View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={24} color="#666" />
          </TouchableOpacity>
        ))}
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
    padding: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8',
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  redLine: {
    width: 3,
    height: '100%',
    backgroundColor: '#E31E24',
    marginRight: 15,
    position: 'absolute',
    left: 0,
  },
  icon: {
    marginRight: 15,
    marginLeft: 25,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#666',
  },
});
