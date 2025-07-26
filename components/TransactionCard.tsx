import { format } from 'date-fns';
import { StyleSheet, Text, View } from 'react-native';

interface Transaction {
  id: number;
  amount: string;
  transaction_type: string;
  status: string;
  created_at: string; // Now expects pre-formatted string
  reference_id: string;
  notes?: string;
}

interface TransactionCardProps {
  amount: string;
  type: string;
  date: string;
  referenceId: string;
  notes: string;
  isDebit: boolean;
  previousBalance: string;
  currentBalance: string;
  transactionId: string;
  status: string;
  gameDetails?: {
    number?: string;
    gameName?: string;
    dayName?: string;
    marketName?: string;
    betType?: string;
  };
}

export default function TransactionCard({
  amount,
  type,
  date,
  referenceId,
  notes,
  isDebit,
  transactionId,
  status,
  gameDetails
}: TransactionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={[
          styles.transactionType,
          { color: isDebit ? '#E31E24' : '#4CAF50' }
        ]}>
          {isDebit ? 'Debit' : 'Credit'} Rs {amount}
        </Text>
        <Text style={styles.date}>
          {format(new Date(date), 'dd/MM/yyyy HH:mm:ss')}
        </Text>
      </View>

      <View style={styles.detailsContainer}>
        <Text style={styles.detailText}>Ref: {transactionId}</Text>
        <Text style={[
          styles.statusText, 
          { color: status === 'COMPLETED' ? '#4CAF50' : '#FFC107' }
        ]}>
          {status}
        </Text>
      </View>

      {gameDetails && (
        <View style={styles.gameDetails}>
          <View style={styles.row}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Bid Play</Text>
              <Text style={styles.labelValue}>{gameDetails.number}</Text>
            </View>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Game</Text>
              <Text style={styles.labelValue}>{gameDetails.marketName}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Type</Text>
              <Text style={styles.labelValue}>{gameDetails.gameName}</Text>
            </View>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Market</Text>
              <Text style={styles.labelValue}>{gameDetails.betType}</Text>
            </View>
          </View>
        </View>
      )}

      <View style={styles.divider} />
      <Text style={styles.noteText}>{notes}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderBottomWidth: 4,
    borderBottomColor: '#E31E24',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  transactionType: {
    fontSize: 16,
    fontWeight: '600',
  },
  date: {
    color: '#666',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  gameDetails: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  labelContainer: {
    flex: 1,
    alignItems: 'center', // Center align the content
  },
  label: {
    color: '#666',
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'center', // Center align the text
  },
  labelValue: {
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center', // Center align the text
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginBottom: 10,
  },
  noteText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 14,
  },
});
