import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MenuCard from '../components/MenuCard';

export default function BidsScreen() {
  const menuItems = [
    {
      title: 'Bid History',
      subtitle: 'Your bid history',
      icon: 'clock' as const,
      route: '/bid-history',
    },
    // {
    //   title: 'Game Results',
    //   subtitle: 'You can view your market result history',
    //   icon: 'award' as const,
    //   route: '/game-results',
    // },
    // {
    //   title: 'King Starline Bid History',
    //   subtitle: 'You can view starline History',
    //   icon: 'star' as const,
    //   route: '/starline-bids',
    // },
    // {
    //   title: 'King Starline Result History',
    //   subtitle: 'You can view starline result',
    //   icon: 'clipboard' as const,
    //   route: '/starline-results',
    // },
    // {
    //   title: 'King Jackpot Bid History',
    //   subtitle: 'You can view Jackpot history',
    //   icon: 'dollar-sign' as const,
    //   route: '/jackpot-bids',
    // },
    // {
    //   title: 'King Jackpot Result History',
    //   subtitle: 'You can view Jackpot result',
    //   icon: 'file-text' as const,
    //   route: '/jackpot-results',
    // },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>My Bids</Text>
      </View>

      <View style={styles.content}>
        <ScrollView style={styles.scrollView}>
          {menuItems.map((item) => (
            <MenuCard
              key={item.title}
              title={item.title}
              subtitle={item.subtitle}
              icon={item.icon}
              onPress={() => router.push(item.route)}
            />
          ))}
        </ScrollView>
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
  },
  scrollView: {
    padding: 20,
  },
});
