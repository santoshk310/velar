import { FontAwesome } from '@expo/vector-icons';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type ContactButtonsProps = {
  phone: string;
  whatsapp: string;
}

export default function ContactButtons({ phone, whatsapp }: ContactButtonsProps) {
  const handleCall = () => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleWhatsApp = () => {
    Linking.openURL(`whatsapp://send?phone=${whatsapp}`);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleCall}>
        <FontAwesome name="phone" size={20} color="#E31E24" />
        <Text style={styles.buttonText}>Call Us</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleWhatsApp}>
        <FontAwesome name="whatsapp" size={20} color="#E31E24" />
        <Text style={styles.buttonText}>WhatsApp</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'white',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 25,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#eee',
  },
  buttonText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
