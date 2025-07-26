import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BettingCard from '../../components/BettingCard';
import BottomNavBar from '../../components/BottomNavBar';
import ContactButtons from '../../components/ContactButtons';
import MarqueeText from '../../components/MarqueeText';
import SideMenu from '../../components/SideMenu';
import { API_DOMAIN } from '../../config/api';
import { APP_NAME } from '../../config/app';
import { useAuth } from '../../contexts/AuthContext';
import { useDayStore } from '../../stores/dayStore';
import { Day } from '../../types/api';

const Index = () => {
  const { authData, signOut } = useAuth();
  const setDays = useDayStore(state => state.setDays);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [days, setDaysState] = useState<Day[]>([]);
  const [sortedDays, setSortedDays] = useState<Day[]>([]);
  const [balance, setBalance] = useState('0');
  const [refreshing, setRefreshing] = useState(false);

  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/logout/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh_token: authData.refreshToken
        }),
      });

      if (response.status === 200) {
        await signOut();
        router.replace('/login');
      } else {
        alert('Logout failed!');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong during logout!');
    }
  };

  const fetchDays = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/days/`);
      const data = await response.json();
      setDaysState(data);
      setDays(data); // Store days in Zustand store
    } catch (error) {
      console.error('Failed to fetch days:', error);
    }
  };

  const fetchBalance = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/balance/`, {
        headers: {
          'Authorization': `Bearer ${authData.accessToken}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setBalance(data.balance);
      } else {
        console.error('Failed to fetch balance:', data);
      }
    } catch (error) {
      console.error('Failed to fetch balance:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchDays(), fetchBalance()]);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchDays();
    fetchBalance();
  }, []);

  const isGameActive = (openTime: string, closeTime: string) => {
    const now = new Date();
    const open = new Date();
    const [openHours, openMinutes] = openTime.split(':').map(Number);
    open.setHours(openHours, openMinutes, 0, 0);

    const close = new Date();
    const [closeHours, closeMinutes] = closeTime.split(':').map(Number);
    close.setHours(closeHours, closeMinutes, 0, 0);

    return now >= open && now <= close;
  };

  const sortedDaysData = [...days].sort((a, b) => {
    const timeA = a.open_time.split(':').map(Number);
    const timeB = b.open_time.split(':').map(Number);
    return (timeA[0] * 60 + timeA[1]) - (timeB[0] * 60 + timeB[1]);
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => setIsMenuOpen(true)}>
            <Feather name="menu" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerText}>{APP_NAME}</Text>
        </View>
        <View style={styles.walletContainer}>
          
          <Text style={styles.balanceText}>₹ {balance}</Text>
        </View>
      </View>
      

      <View  style={styles.content}>
         <MarqueeText 
          text={`Welcome to ${APP_NAME} - The Best Online Matka Play App`}
        />
        <View style={styles.staticContent}>
          {/* <View style={styles.gameTypesContainer}>
            <GameTypeCard 
              title="King Starline" 
              onPress={() => console.log('Starline pressed')} 
            />
            <GameTypeCard 
              title="King Jackpot" 
              onPress={() => console.log('Jackpot pressed')} 
            />
          </View> */}
         
          <ContactButtons 
            phone="9122565985"
            whatsapp="9122565985"
          />
        </View>

        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#351ee3ff']}
            />
          }
        >
          <View style={styles.cardsContainer}>
            {sortedDaysData.map((day) => (
              <BettingCard
                key={day.id}
                name={day.name}
                openTime={day.open_time}
                closeTime={day.close_time}
                winNumber={day.win_number}
                games={day.games}
                status={{ isActive: true }}
              />
            ))}
          </View>
        </ScrollView>
      </View>

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        username={authData.user?.username}
        phone={authData.user?.phone}
        onLogout={handleLogout}
      />

      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351ee3ff',
  },
  
  headerContainer: {
    padding: 25,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#351ee3ff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 10, // Creates overlap with content
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    marginRight: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 25,
    fontWeight: '800',
  },
  walletContainer: {
    flexDirection: 'row',
    alignItems: 'center',
     backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  walletIcon: {
    marginRight: 8,
  },
  balanceText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
  },
  gameTypesContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    justifyContent: 'space-between',
  },
  cardsContainer: {
    padding: 20,
  },
  logoutButton: {
    backgroundColor: '#351ee3ff',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  logoutText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  staticContent: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default Index;
