import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TransactionCard from '../components/TransactionCard';
import { useAuth } from '../contexts/AuthContext';
import { getTransactions } from '../services/transactions';

interface Transaction {
  id: number;
  amount: string;
  transaction_type: string;
  status: string;
  created_at: string;
  reference_id: string;
  notes: string;
}

export default function WithdrawHistoryScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const { authData } = useAuth();

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const data = await getTransactions('WITHDRAWAL', authData.accessToken);
      setTransactions(data.map((transaction: Transaction) => ({
        ...transaction,
        // Format transaction for display
        amount: transaction.amount.replace('-', ''),
        isDebit: true,
        type: transaction.transaction_type,
        date: transaction.created_at
      })));
    } catch (error) {
      console.error('Failed to load transactions:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Withdraw History</Text>
      </View>

      <ScrollView style={styles.content}>
        {transactions.map(transaction => (
          <TransactionCard
            key={transaction.id}
            amount={transaction.amount}
            type={transaction.type}
            date={transaction.date}
            referenceId={transaction.reference_id}
            notes={transaction.notes}
            isDebit={true}
            previousBalance=""
            currentBalance=""
            transactionId={transaction.reference_id}
            status={transaction.status}
          />
        ))}
      </ScrollView>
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
});
