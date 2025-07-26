import { Tabs } from 'expo-router';
import { useEffect } from 'react';
import { fetchDays } from '../../services/days';
import { useAuth } from '../../contexts/AuthContext';

export default function TabsLayout() {
  const { authData } = useAuth();

  useEffect(() => {
    fetchDays(authData.accessToken);
  }, [authData.accessToken]);

  return (
    <Tabs screenOptions={{ 
      headerShown: false,
      tabBarStyle: { display: 'none' }
    }}>
      <Tabs.Screen name="index" />
    </Tabs>
  );
}
