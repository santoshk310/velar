import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TransactionCard from '../components/TransactionCard';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';

interface Transaction {
  id: number;
  amount: string;
  transaction_type: string;
  status: string;
  created_at: string;
  reference_id: string;
  notes: string;
  bet_number: number | null;
  game_name: string | null;
  market_name: string | null;
  bet_type: string | null;
  bet_number_value: string | null;
  bet_points: number | null;
  bet_win_amount: number | null;
}

export default function TransactionsScreen() {
  const { authData } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTransactions = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/transactions/?type=GAME`, {
        headers: {
          'Authorization': `Bearer ${authData.accessToken}`,
        },
      });
      const data = await response.json();
      setTransactions(data);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Transactions</Text>
      </View>

      <View style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#E31E24']}
            />
          }
        >
          {transactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
              amount={transaction.amount.replace('-', '')}
              type={transaction.transaction_type}
              date={transaction.created_at}
              referenceId={transaction.reference_id}  // Use reference_id directly
              notes={transaction.notes}
              isDebit={transaction.amount.startsWith('-')}
              transactionId={transaction.reference_id}  // Use reference_id for transactionId
              status={transaction.status}
              gameDetails={transaction.game_name ? {
                number: transaction.bet_number_value || '',
                gameName: transaction.game_name,
                marketName: transaction.market_name || '',
                betType: transaction.bet_type || '',
              } : undefined}
              previousBalance=""
              currentBalance=""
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
