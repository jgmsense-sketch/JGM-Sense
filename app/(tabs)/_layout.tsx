import { HapticTab } from '@/components/haptic-tab';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Inter_400Regular, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen'; // Fix: Import as *
import { useEffect } from 'react';
import { ThemeProvider } from '../../context/ThemeContext';

// Keep splash screen visible while loading fonts
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded, error] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Bold': Inter_700Bold,
  });

  useEffect(() => {
    if (error) throw error;
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded, error]);

  if (!fontsLoaded) return null;

  return (
    <ThemeProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#F7A8B8', 
          tabBarInactiveTintColor: '#C4A4A4', 
          tabBarStyle: {
            backgroundColor: '#FFFFFF', 
            position: 'absolute', 
            height: 60,
            borderTopWidth: 0,
            elevation: 0, 
            shadowOpacity: 0, 
          },
          headerShown: false,
          tabBarButton: (props) => <HapticTab {...props} />, // Ensure this is a function returning a component
        }}>
        <Tabs.Screen
          name="LiveFeed"
          options={{
            title: 'Live',
            tabBarIcon: ({ color }) => <Ionicons size={28} name="tv" color={color} />,
          }}
        />
        <Tabs.Screen
          name="GestationManagement"
          options={{
            title: 'Gestation',
            tabBarIcon: ({ color }) => <Ionicons size={28} name="heart" color={color} />,
          }}
        />
        <Tabs.Screen
          name="dashboard"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Ionicons size={28} name="home" color={color} />,
          }}
        />
        <Tabs.Screen
          name="Temperature"
          options={{
            title: 'Temp',
            tabBarIcon: ({ color }) => <Ionicons size={28} name="thermometer" color={color} />,
          }}
        />
        <Tabs.Screen
          name="Account"
          options={{
            title: 'Account',
            tabBarIcon: ({ color }) => <Ionicons size={28} name="person" color={color} />,
          }}
        />
        {/* Hidden Screens */}
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="Registration" options={{ href: null }} />
        <Tabs.Screen name="ProfileScreen" options={{ href: null }} />
        <Tabs.Screen name="recovery-email" options={{ href: null }} />
        <Tabs.Screen name="ChangePassword" options={{ href: null }} />
        <Tabs.Screen name="ThemedContext" options={{ href: null }} />
        <Tabs.Screen name="about" options={{ href: null }} />
        <Tabs.Screen name="contact-us" options={{ href: null }} />
        <Tabs.Screen name="faq" options={{ href: null }} />
        <Tabs.Screen name="feedback" options={{ href: null }} />
        <Tabs.Screen name="privacy-policy" options={{ href: null }} />
        <Tabs.Screen name="profile" options={{ href: null }} />
        <Tabs.Screen name="settings" options={{ href: null }} />
        <Tabs.Screen name="terms-and-conditions" options={{ href: null }} />
        <Tabs.Screen name="Report" options={{ href: null }} />
        <Tabs.Screen name="Notification" options={{ href: null }} />
      </Tabs>
    </ThemeProvider>
  );
}