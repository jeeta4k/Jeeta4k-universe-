import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import HomeFeedScreen from './src/screens/HomeFeedScreen';
import LiveFeedScreen from './src/screens/LiveFeedScreen';
import MarketplaceScreen from './src/screens/MarketplaceScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SearchScreen from './src/screens/SearchScreen';

SplashScreen.preventAutoHideAsync();

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeFeedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeFeed" component={HomeFeedScreen} />
    </Stack.Navigator>
  );
}

function LiveFeedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="LiveFeedMain" component={LiveFeedScreen} />
    </Stack.Navigator>
  );
}

function MarketplaceStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MarketplaceMain" component={MarketplaceScreen} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

function SearchStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="SearchMain" component={SearchScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    'SpaceMonoBold': require('./assets/fonts/SpaceMono-Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <StatusBar barStyle="light-content" />
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#c41e3a',
            tabBarInactiveTintColor: '#71717a',
            tabBarStyle: {
              backgroundColor: '#050712',
              borderTopColor: '#27272a',
              borderTopWidth: 1,
              height: 60,
              paddingTop: 8,
            },
            headerShown: false,
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeFeedStack}
            options={{
              tabBarLabel: 'Home',
              tabBarIcon: ({ color }) => <TabIcon name="house" color={color} />,
            }}
          />
          <Tab.Screen
            name="LiveFeed"
            component={LiveFeedStack}
            options={{
              tabBarLabel: 'Live',
              tabBarIcon: ({ color }) => <TabIcon name="live" color={color} />,
            }}
          />
          <Tab.Screen
            name="Search"
            component={SearchStack}
            options={{
              tabBarLabel: 'Search',
              tabBarIcon: ({ color }) => <TabIcon name="search" color={color} />,
            }}
          />
          <Tab.Screen
            name="Marketplace"
            component={MarketplaceStack}
            options={{
              tabBarLabel: 'Shop',
              tabBarIcon: ({ color }) => <TabIcon name="shop" color={color} />,
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileStack}
            options={{
              tabBarLabel: 'Profile',
              tabBarIcon: ({ color }) => <TabIcon name="user" color={color} />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

function TabIcon({ name, color }: { name: string; color: string }) {
  const icons: { [key: string]: string } = {
    house: '🏠',
    live: '🔴',
    search: '🔍',
    shop: '🛍️',
    user: '👤',
  };
  return <Text style={{ fontSize: 24 }}>{icons[name] || '•'}</Text>;
}

import { Text } from 'react-native';
