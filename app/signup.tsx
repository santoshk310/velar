import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_DOMAIN } from '../config/api';

export default function SignupScreen() {
  const { phone } = useLocalSearchParams();
  const [formData, setFormData] = useState({
    phone: phone?.toString() || '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const handleSignup = async () => {
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await fetch(`${API_DOMAIN}/api/signup/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: formData.phone,
          username: formData.username,
          password: formData.password,
          confirm_password: formData.confirmPassword
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.status === 201) {
        alert('Registration successful! Please login.');
        router.replace('/login');
      } else {
        alert(data?.message || 'Signup failed!');
      }
    } catch (error) {
      alert('Something went wrong during signup!');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/images/signup-image.png')}
          style={styles.signupImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={formData.phone}
          onChangeText={(text) => setFormData({...formData, phone: text})}
        />
        <Feather name="smartphone" size={24} color="#666" style={styles.inputIcon} />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={formData.username}
          onChangeText={(text) => setFormData({...formData, username: text})}
        />
        <Feather name="user" size={24} color="#666" style={styles.inputIcon} />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={formData.password}
          onChangeText={(text) => setFormData({...formData, password: text})}
        />
        <Feather name="lock" size={24} color="#666" style={styles.inputIcon} />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          secureTextEntry
          value={formData.confirmPassword}
          onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
        />
        <Feather name="lock" size={24} color="#666" style={styles.inputIcon} />
      </View>

      <TouchableOpacity 
        style={styles.signupButton}
        onPress={handleSignup}>
        <Text style={styles.signupButtonText}>Sign Up</Text>
        <Feather name="arrow-right" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 25,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 40,
    height: 200,
  },
  signupImage: {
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
  signupButton: {
    backgroundColor: '#E31E24',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  signupButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
});
