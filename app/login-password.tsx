import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_DOMAIN } from '../config/api';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPasswordScreen() {
  const { signIn } = useAuth();
  const { phone } = useLocalSearchParams();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!phone) {
      router.replace('/login');
      return;
    }

    try {
      const response = await fetch(`${API_DOMAIN}/api/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, password }),
      });

      const data = await response.json();

      if (response.status === 200) {
        await signIn({
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
          user: data.user
        });
        router.replace('/(tabs)');
      } else {
        alert('Invalid credentials!');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong!');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <Text style={styles.welcomeText}>Welcome Back!</Text>
        <Text style={styles.headerText}>Enter your password to continue</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Sign in your account</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { color: '#666' }]}
            value={phone?.toString()}
            editable={false}
          />
          <Feather name="smartphone" size={24} color="#666" style={styles.inputIcon} />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity 
            onPress={() => setShowPassword(!showPassword)}
            style={styles.inputIcon}>
            <Feather 
              name={showPassword ? "eye-off" : "eye"} 
              size={24} 
              color="#666" 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.loginButton}
          onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
          <Feather name="arrow-right" size={24} color="white" />
        </TouchableOpacity>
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
  titleContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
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
});
