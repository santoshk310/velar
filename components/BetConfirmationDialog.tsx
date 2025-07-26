import { format } from 'date-fns';
import { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_DOMAIN } from '../config/api';
import ErrorDialog from './ErrorDialog';

interface Bet {
  digit: string;
  points: string;
  type: 'open' | 'close';
}

interface BetConfirmationDialogProps {
  visible: boolean;
  dayName: string;
  bets: Bet[];
  currentBalance: number;
  onCancel: () => void;
  onConfirm: () => void;
  gameId: number;
  dayId: number;
  accessToken: string;
  onSuccess: () => void;
  onError: (error: string) => void;
}

export default function BetConfirmationDialog({
  visible,
  dayName,
  bets,
  currentBalance,
  onCancel,
  onConfirm,
  gameId,
  dayId,
  accessToken,
  onSuccess,
  onError,
}: BetConfirmationDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const totalBids = bets.length;
  const totalAmount = bets.reduce((sum, bet) => sum + Number(bet.points), 0);
  const balanceAfterDeduction = currentBalance - totalAmount;

  const handleConfirm = async () => {
    try {
      setIsSubmitting(true);
      
      const betRequest = {
        game: gameId,
        day: dayId,
        bet_type: bets[0].type.toUpperCase(),
        numbers: bets.map(bet => ({
          number: bet.digit,
          points: Number(bet.points)
        }))
      };

      console.log('Submitting bet with data:', JSON.stringify(betRequest, null, 2));

      const response = await fetch(`${API_DOMAIN}/api/bets/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(betRequest)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Bet submission response:', data);
      
      onSuccess();
      onConfirm();
    } catch (error) {
      console.error('Error submitting bet:', error);
      onError(error instanceof Error ? error.message : 'Failed to submit bet');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onCancel}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <View style={styles.header}>
              <Text style={styles.headerText}>
                {dayName} - {format(new Date(), 'dd/MM/yyyy')}
              </Text>
            </View>

            <View style={styles.content}>
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text style={styles.tableHeaderText}>Digit</Text>
                  <Text style={styles.tableHeaderText}>Points</Text>
                  <Text style={styles.tableHeaderText}>Type</Text>
                </View>
                {bets.map((bet, index) => (
                  <View key={index} style={styles.tableRow}>
                    <Text style={styles.tableCell}>{bet.digit}</Text>
                    <Text style={styles.tableCell}>{bet.points}</Text>
                    <Text style={[
                      styles.tableCell,
                      { color: bet.type === 'close' ? '#E31E24' : '#4CAF50' }
                    ]}>
                      {bet.type}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>Total Bids: {totalBids}</Text>
                <Text style={styles.summaryText}>Total Bid Amount: Rs {totalAmount}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.balanceRow}>
                <Text style={styles.balanceText}>
                  Wallet Balance before deduction: Rs {currentBalance}
                </Text>
                <Text style={styles.balanceText}>
                  Wallet Balance after deduction: Rs {balanceAfterDeduction}
                </Text>
              </View>

              <Text style={styles.noteText}>
                *Note: Bid once played cannot be cancelled*
              </Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity 
                  style={[styles.button, styles.cancelButton]} 
                  onPress={onCancel}
                  disabled={isSubmitting}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.button, styles.submitButton]} 
                  onPress={handleConfirm}
                  disabled={isSubmitting}
                >
                  <Text style={styles.submitButtonText}>
                    {isSubmitting ? 'Submitting...' : 'Submit Bet'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      <ErrorDialog
        visible={showError}
        message={errorMessage}
        onClose={() => setShowError(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialog: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#E31E24',
    padding: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  content: {
    padding: 15,
  },
  table: {
    marginBottom: 15,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: '600',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    padding: 10,
  },
  tableCell: {
    flex: 1,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#000',
    marginBottom: 15,
  },
  balanceRow: {
    marginBottom: 15,
  },
  balanceText: {
    fontSize: 14,
    marginBottom: 5,
  },
  noteText: {
    color: '#E31E24',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#333',
    marginRight: 10,
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    marginLeft: 10,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
