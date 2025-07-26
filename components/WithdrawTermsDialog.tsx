import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type WithdrawTermsDialogProps = {
  visible: boolean;
  onAccept: () => void;
  onClose: () => void;
};

export default function WithdrawTermsDialog({ visible, onAccept, onClose }: WithdrawTermsDialogProps) {
  const terms = [
    "Minimum Withdraw is 500/- Rs. Maximum withdraw unlimited Per Day",
    "Above 5 Lakh You Should Request Us Manually.",
    "Process Time Minimum 1 Hour Maximum 72 Hours. Depending On Bank Server.",
    "Withdraw Request Timing Is Morning 10:00 AM To Night 11:00 PM",
    "Withdraw Is Available On All Days Of Week",
    "Please Confirm That Bank Details You Have Entered Are Correct, If You Entered Wrong Bank Details Is Not Our Responsibility.",
    "After submitting the withdraw request, if there is no valid balance in your wallet, then the request will be automatically declined."
  ];

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>Withdrawal Terms</Text>
          <ScrollView style={styles.scrollView}>
            {terms.map((term, index) => (
              <View key={index} style={styles.bulletPoint}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.termText}>{term}</Text>
              </View>
            ))}
          </ScrollView>
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.button} onPress={onClose}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.acceptButton]} onPress={onAccept}>
              <Text style={[styles.buttonText, styles.acceptText]}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    backgroundColor: 'white',
    borderRadius: 15,
    width: '100%',
    maxHeight: '80%',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  scrollView: {
    maxHeight: '70%',
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 10,
    paddingRight: 10,
  },
  bullet: {
    marginRight: 10,
    fontSize: 16,
  },
  termText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  acceptButton: {
    backgroundColor: '#E31E24',
  },
  buttonText: {
    fontSize: 16,
    color: '#333',
  },
  acceptText: {
    color: 'white',
  },
});
