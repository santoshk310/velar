import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

type AuthData = {
  accessToken: string | null;
  refreshToken: string | null;
  user: {
    phone: string;
    username: string;
  } | null;
};

type AuthContextData = {
  authData: AuthData;
  signIn: (data: AuthData) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authData, setAuthData] = useState<AuthData>({
    accessToken: null,
    refreshToken: null,
    user: null,
  });

  useEffect(() => {
    loadStorageData();
  }, []);

  async function loadStorageData(): Promise<void> {
    try {
      const authDataSerialized = await AsyncStorage.getItem('@AuthData');
      if (authDataSerialized) {
        const data = JSON.parse(authDataSerialized);
        setAuthData(data);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function signIn(data: AuthData) {
    setAuthData(data);
    await AsyncStorage.setItem('@AuthData', JSON.stringify(data));
  }

  async function signOut() {
    setAuthData({ accessToken: null, refreshToken: null, user: null });
    await AsyncStorage.removeItem('@AuthData');
  }

  return (
    <AuthContext.Provider value={{ authData, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
