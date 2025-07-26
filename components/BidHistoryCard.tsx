import { format } from 'date-fns';
import { StyleSheet, Text, View } from 'react-native';

interface BidHistoryCardProps {
  marketName: string;
  betType: string;
  gameName: string;
  number: {
    number: string;
    points: number;
    status: string;
    win_amount: string;
    result_number: string | null;
  };
  createdAt: string;
}

export default function BidHistoryCard({
  marketName,
  betType,
  gameName,
  number,
  createdAt,
}: BidHistoryCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return '#FF9800';
      case 'LOST':
        return '#E31E24';
      case 'WON':
        return '#4CAF50';
      default:
        return '#666';
    }
  };

  const getStatusMessage = (status: string, winAmount: string) => {
    switch (status) {
      case 'PENDING':
        return 'Your bet is placed all the best';
      case 'LOST':
        return 'Better luck next time';
      case 'WON':
        return `Congratulations, You Won Rs ${winAmount}`;
      default:
        return '';
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          {marketName} - {betType}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.tableHeader}>
          <Text style={styles.columnHeader}>Game Type</Text>
          <Text style={styles.columnHeader}>Digit</Text>
          <Text style={styles.columnHeader}>Points</Text>
        </View>

        <View style={styles.tableRow}>
          <Text style={styles.cellText}>{gameName}</Text>
          <Text style={styles.cellText}>{number.number}</Text>
          <Text style={styles.cellText}>{number.points}</Text>
        </View>

        {number.result_number && (
          <Text style={styles.resultText}>
            Result: {number.result_number}
          </Text>
        )}

        <View style={styles.divider} />
        
        <Text style={styles.transactionTime}>
          Transaction: {format(new Date(createdAt), 'dd/MM/yyyy HH:mm:ss')}
        </Text>
        
        <View style={styles.divider} />

        <Text style={[styles.status, { color: getStatusColor(number.status) }]}>
          {getStatusMessage(number.status, number.win_amount)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    backgroundColor: '#E31E24',
    padding: 12,
  },
  headerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    padding: 15,
  },
  tableHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  columnHeader: {
    flex: 1,
    fontWeight: '600',
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  cellText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#000',
    marginVertical: 10,
  },
  transactionTime: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 5,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
  },
});
