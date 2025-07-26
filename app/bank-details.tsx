import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import LoadingOverlay from '../components/LoadingOverlay';
import { useAuth } from '../contexts/AuthContext';
import { BankDetails, getBankDetails, saveBankDetails } from '../services/bankDetails';

export default function BankDetailsScreen() {
  const { authData } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BankDetails>({
    account_holder_name: '',
    account_number: '',
    ifsc_code: '',
  });

  useEffect(() => {
    loadBankDetails();
  }, []);

  const loadBankDetails = async () => {
    setLoading(true);
    try {
      const data = await getBankDetails(authData.accessToken);
      if (data) {
        setFormData(data);
      }
    } catch (error) {
      console.error('Failed to load bank details:', error);
      alert('Failed to load bank details');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await saveBankDetails(formData, authData.accessToken);
      alert('Bank details saved successfully');
    } catch (error) {
      console.error('Failed to save bank details:', error);
      alert('Failed to save bank details');
    } finally {
      setLoading(false);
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
        <Text style={styles.headerText}>Bank Details</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.inputContainer}>
          <Feather name="user" size={24} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Account Holder Name"
            value={formData.account_holder_name}
            onChangeText={(text) => setFormData({ ...formData, account_holder_name: text })}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="credit-card" size={24} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Account Number"
            keyboardType="numeric"
            value={formData.account_number}
            onChangeText={(text) => setFormData({ ...formData, account_number: text })}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="briefcase" size={24} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Bank Name"
            value={formData.ifsc_code}
            onChangeText={(text) => setFormData({ ...formData, ifsc_code: text })}
          />
        </View>

        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Details</Text>
        </TouchableOpacity>
      </View>

      {loading && <LoadingOverlay />}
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    backgroundColor: '#F7F7F7',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },
  inputIcon: {
    paddingLeft: 15,
  },
  saveButton: {
    backgroundColor: '#E31E24',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
