import { Feather, FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, Linking, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_DOMAIN } from '../config/api';

export default function LoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = async () => {
    // Validate phone number length
    if (phoneNumber.length < 10 || phoneNumber.length > 11) {
      alert('Phone number must be 10 or 11 digits');
      return;
    }

    try {
      const response = await fetch(`${API_DOMAIN}/api/verify-phone/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `phone=${phoneNumber}`,
      });

      const data = await response.json().catch(() => null);

      if (response.status === 200) {
        router.push({
          pathname: '/login-password',
          params: { phone: phoneNumber }
        });
      } else if (response.status === 400 || response.status === 404) {
        router.push({
          pathname: '/signup',
          params: { phone: phoneNumber }
        });
      } else {
        alert(data?.message || 'Something went wrong!');
      }
    } catch (error) {
      alert('Something went wrong!');
    }
  };

  const handlePhoneCall = () => {
    Linking.openURL('tel:+9122565985');
  };

  const handleWhatsAppHelp = (message: string) => {
    const whatsappUrl = `whatsapp://send?phone=9122565985&text=${encodeURIComponent(message)}`;
    Linking.openURL(whatsappUrl).catch(() => {
      alert('Make sure WhatsApp is installed on your device');
    });
  };

  const handleForgotPassword = () => {
    const message = `Hello, I forgot my password. Please help me reset it. My phone number is ${phoneNumber}`;
    handleWhatsAppHelp(message);
  };

  const handleWhatsApp = () => {
    const message = `Hello i forget my password please help me change it my phone number is ${phoneNumber}`;
    handleWhatsAppHelp(message);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <Text style={styles.welcomeText}>Welcome Back!</Text>
        <Text style={styles.headerText}>Login to your account</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images/login-image.png')}
            style={styles.loginImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
          <Feather name="smartphone" size={24} color="#666" style={styles.inputIcon} />
        </View>
        
        <TouchableOpacity 
          style={styles.forgotButton}
          onPress={handleForgotPassword}>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.loginButton}
          onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
          <Feather name="arrow-right" size={24} color="white" />
        </TouchableOpacity>

        <View style={styles.helpButtonsContainer}>
          <TouchableOpacity 
            style={styles.helpButton}
            onPress={handlePhoneCall}>
            <FontAwesome name="phone" size={22} color="#E31E24" />
            <Text style={styles.helpButtonText}>Call Us</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.helpButton}
            onPress={handleWhatsApp}>
            <FontAwesome name="whatsapp" size={22} color="#E31E24" />
            <Text style={styles.helpButtonText}>WhatsApp</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.signupContainer, { marginTop: 15 }]}>
          <Text style={styles.signupLabel}>Don't have an Account? </Text>
          <TouchableOpacity onPress={() => router.push('/signup')}>
            <Text style={styles.signupText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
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
  },
  welcomeText: {
    color: 'white',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    opacity: 0.8,
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    paddingTop: 40,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
    height: 200,
  },
  loginImage: {
    width: '80%',
    height: '100%',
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
    paddingRight: 15,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotPassword: {
    color: '#E31E24',
    fontSize: 15,
  },
  loginButton: {
    backgroundColor: '#E31E24',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    alignItems: 'center',
  },
  signupLabel: {
    fontSize: 16,
    color: '#666',
  },
  signupText: {
    color: '#E31E24',
    fontSize: 16,
    fontWeight: '600',
  },
  helpButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 25,
    paddingHorizontal: 20,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  helpButtonText: {
    marginLeft: 8,
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
});