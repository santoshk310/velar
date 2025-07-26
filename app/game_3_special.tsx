import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { format } from 'date-fns';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import BetConfirmationDialog from '../components/BetConfirmationDialog';
import SuccessDialog from '../components/SuccessDialog';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';

interface RouteParams {
  dayId: string;
  dayName: string;
}

export default function Game3SpecialScreen() {
  const params = useLocalSearchParams<RouteParams>();
  const dayId = Number(params.dayId);
  const { authData } = useAuth();
  
  const [selectedType, setSelectedType] = useState<'open' | 'close'>('open');
  const [points, setPoints] = useState<{ [key: string]: string }>({});
  const [balance, setBalance] = useState<string>('0');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const currentDate = format(new Date(), 'dd MMM yyyy');
  const digits = Array.from({ length: 100 }, (_, i) => i.toString().padStart(2, '0'));

  const fetchBalance = async () => {
    try {
      const response = await fetch(`${API_DOMAIN}/api/balance/`, {
        headers: {
          'Authorization': `Bearer ${authData.accessToken}`,
        },
      });
      const data = await response.json();
      setBalance(data.balance);
    } catch (error) {
      console.error('Failed to fetch balance:', error);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  const handleSubmit = () => {
    const betsToSubmit = Object.entries(points)
      .filter(([_, value]) => value && value.trim() !== '')
      .map(([digit, points]) => ({
        id: Date.now(),
        digit,
        points,
        type: selectedType,
      }));

    const totalPoints = betsToSubmit.reduce((sum, bet) => sum + Number(bet.points), 0);

    if (totalPoints > Number(balance)) {
      alert('Insufficient balance');
      return;
    }

    if (betsToSubmit.length > 0) {
      setShowConfirmation(true);
    }
  };

  const handleBetSuccess = () => {
    setShowConfirmation(false);
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    router.back();
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <View style={styles.headerLeft}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}>
              <Feather name="arrow-left" size={28} color="white" />
            </TouchableOpacity>
            <Text numberOfLines={1} style={styles.headerText}>{params.dayName} - Jodi Special</Text>
          </View>
          <View style={styles.balanceContainer}>
            <MaterialCommunityIcons name="wallet" size={20} color="white" style={styles.walletIcon} />
            <Text style={styles.balanceAmount}>{balance}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.modeSelector}>
            <TouchableOpacity 
              style={styles.modeButton}
              onPress={() => router.back()}
            >
              <Text style={styles.modeButtonText}>EASY MODE</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.modeButton, styles.modeButtonActive]}
            >
              <Text style={[styles.modeButtonText, styles.modeButtonTextActive]}>SPECIAL MODE</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dateTypeRow}>
            <View style={styles.dateContainer}>
              <Feather name="calendar" size={20} color="#666" />
              <Text style={styles.dateText}>{currentDate}</Text>
            </View>
            <View style={styles.typeContainer}>
              <Picker
                selectedValue={selectedType}
                onValueChange={setSelectedType}
                style={styles.picker}
                dropdownIconColor="#666"
              >
                <Picker.Item label="Open" value="open" color="#333" />
                <Picker.Item label="Close" value="close" color="#333" />
              </Picker>
            </View>
          </View>

          <ScrollView style={styles.digitContainer}>
            {chunks(digits, 2).map((chunk, index) => (
              <View key={index} style={styles.digitRow}>
                {chunk.map((digit) => (
                  <View key={digit} style={styles.digitPair}>
                    <View style={styles.digitDisplay}>
                      <Text style={styles.digitText}>{digit}</Text>
                    </View>
                    <TextInput
                      style={styles.pointsInput}
                      value={points[digit] || ''}
                      onChangeText={(value) => setPoints(prev => ({ ...prev, [digit]: value }))}
                      placeholder="Points"
                      placeholderTextColor="#999"
                      keyboardType="number-pad"
                    />
                  </View>
                ))}
              </View>
            ))}
          </ScrollView>
          
          <View style={styles.footer}>
            <TouchableOpacity 
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <BetConfirmationDialog
        visible={showConfirmation}
        dayName={params.dayName}
        bets={Object.entries(points)
          .filter(([_, value]) => value && value.trim() !== '')
          .map(([digit, points]) => ({
            id: Date.now(),
            digit,
            points,
            type: selectedType,
          }))}
        currentBalance={Number(balance)}
        gameId={3}
        dayId={dayId}
        accessToken={authData.accessToken}
        onCancel={() => setShowConfirmation(false)}
        onConfirm={() => setShowConfirmation(false)}
        onSuccess={handleBetSuccess}
        onError={(error) => {
          console.error(error);
        }}
      />

      <SuccessDialog 
        visible={showSuccess}
        onClose={handleSuccessClose}
      />
    </>
  );
}

const chunks = (arr: string[], size: number) => {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E31E24',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  backButton: {
    marginRight: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  walletIcon: {
    marginRight: 5,
  },
  balanceAmount: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 15,
  },
  modeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 5,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  modeButtonActive: {
    backgroundColor: '#E31E24',
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  modeButtonTextActive: {
    color: 'white',
  },
  dateTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  dateText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333', // Changed from white to dark
  },
  typeContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  picker: {
    height: 45,
    color: '#333',
  },
  digitContainer: {
    flex: 1,
  },
  digitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  digitPair: {
    flexDirection: 'row',
    width: '48%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  digitDisplay: {
    backgroundColor: '#E31E24',
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  digitText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  pointsInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  footer: {
    paddingTop: 10,
    paddingBottom: 20,
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: '#E31E24', // Changed to red
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
