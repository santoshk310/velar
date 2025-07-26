import { Feather, FontAwesome } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Linking, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import LoadingOverlay from '../components/LoadingOverlay';
import WithdrawTermsDialog from '../components/WithdrawTermsDialog';
import { API_DOMAIN } from '../config/api';
import { CURRENCY_SYMBOL } from '../config/app';
import { useAuth } from '../contexts/AuthContext';
import { createTransaction } from '../services/transactions';

export default function FundScreen() {
  const { authData } = useAuth();
  const params = useLocalSearchParams();
  const isWithdraw = params.type === 'withdraw';
  const [amount, setAmount] = useState('');
  const [showTerms, setShowTerms] = useState(isWithdraw);
  const [balance, setBalance] = useState('0');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBalance();
  }, []);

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
      }
    } catch (error) {
      console.error('Failed to fetch balance:', error);
    }
  };

  useEffect(() => {
    if (isWithdraw) {
      setShowTerms(true);
    }
  }, [isWithdraw]);

  const handleCall = () => {
    Linking.openURL('tel:+9122565985');
  };

  const handleWhatsApp = (message?: string) => {
    const defaultMessage = isWithdraw 
      ? `Hi, I want to withdraw ${amount} from my account. My user name is ${authData.user?.username} and phone number is ${authData.user?.phone}`
      : `Hi, I want to add ${amount} to my account. My user name is ${authData.user?.username} and phone number is ${authData.user?.phone}`;
    
    Linking.openURL(`whatsapp://send?phone=9122565985&text=${encodeURIComponent(message || defaultMessage)}`);
  };

  const handleAction = async () => {
    if (!amount) {
      alert('Please enter amount');
      return;
    }

    const amountNum = Number(amount);
    const balanceNum = Number(balance);
    
    if (isWithdraw) {
      if (amountNum < 500) {
        alert('Minimum withdrawal amount is 500');
        return;
      }
      if (amountNum > balanceNum) {
        alert('Amount exceeds available balance');
        return;
      }
    }

    setLoading(true);
    try {
      // Create transaction in DB
      await createTransaction(
        amount,
        isWithdraw ? 'WITHDRAWAL' : 'DEPOSIT',
        isWithdraw ? 'Withdrawal to bank account' : 'Asked on WhatsApp',
        authData.accessToken
      );

      // Send WhatsApp message
      handleWhatsApp();

      // Refresh balance
      fetchBalance();

      // Show success message
      alert(isWithdraw ? 'Withdrawal request submitted' : 'Deposit request submitted');
    } catch (error) {
      console.error('Transaction failed:', error);
      alert('Failed to process request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTermsAccept = () => {
    setShowTerms(false);
  };

  const handleTermsClose = () => {
    setShowTerms(false);
    if (isWithdraw) {
      router.back();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>
          {isWithdraw ? 'Withdraw Fund' : 'Add Fund'}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.balanceCard}>
          <View style={styles.userInfo}>
            <Text style={styles.userInfoText}>{authData.user?.username}</Text>
            <Text style={styles.userInfoText}>{authData.user?.phone}</Text>
          </View>
          <View style={styles.balanceInfo}>
            <Text style={styles.walletText}>Wallet</Text>
            <Text style={styles.balanceAmount}>{CURRENCY_SYMBOL} {balance}</Text>
            <Text style={styles.currentBalance}>Current Balance</Text>
          </View>
        </View>

        <View style={styles.divider} />
        
        <Text style={styles.queryText}>For fund Query's please Call or Whatsapp</Text>
        
        <View style={styles.contactButtons}>
          <TouchableOpacity style={styles.contactButton} onPress={handleCall}>
            <FontAwesome name="phone" size={20} color="#E31E24" />
            <Text style={styles.buttonText}>Call Us</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactButton} onPress={() => handleWhatsApp()}>
            <FontAwesome name="whatsapp" size={20} color="#E31E24" />
            <Text style={styles.buttonText}>WhatsApp</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        <View style={styles.inputContainer}>
          <Feather name="dollar-sign" size={24} color="#666" />
          <TextInput
            style={styles.input}
            placeholder="Enter Amount"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        <TouchableOpacity 
          style={styles.addButton} 
          onPress={handleAction}
        >
          <Text style={styles.addButtonText}>
            {isWithdraw ? 'Withdraw Fund' : 'Add Fund'}
          </Text>
        </TouchableOpacity>

        <WithdrawTermsDialog
          visible={showTerms}
          onAccept={handleTermsAccept}
          onClose={handleTermsClose}
        />

        {loading && <LoadingOverlay />}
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
    padding: 25,
  },
  balanceCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
  },
  userInfo: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  userInfoText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },
  balanceInfo: {
    alignItems: 'center',
  },
  walletText: {
    fontSize: 16,
    color: '#666',
  },
  balanceAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginVertical: 5,
  },
  currentBalance: {
    fontSize: 14,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 20,
  },
  queryText: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 15,
  },
  contactButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 10,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 25,
    width: '45%',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  buttonText: {
    marginLeft: 8,
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    backgroundColor: '#F7F7F7',
    padding: 15,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#E31E24',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
