import React from 'react';
import {Image, ImageSourcePropType, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from './types';
import { colors } from '../constants/colors';

import HomeScreen from '../screens/HomeScreen';
import CoinScreen from '../screens/CoinScreen';
import AIScreen from '../screens/AIScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Icons, { IconsType } from '@/constants/icons';

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.greenVariant_1, 
        tabBarInactiveTintColor: colors.gray, 
        tabBarStyle: {
          backgroundColor: colors.background, 
          borderTopColor: colors.grayVariant_3,
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 80,
        
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <TabIcon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Coin"
        component={CoinScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <TabIcon name="coins" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="AI"
        component={AIScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <TabIcon name="robot" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <TabIcon name="user" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

type TabIconName = 'home' | 'coins' | 'robot' | 'user';

function TabIcon({
  name,
  color,
  size,
}: {
  name: TabIconName;
  color: string;
  size: number;
}) {
  const iconMap: Record<TabIconName, ImageSourcePropType> = {
    home: Icons.home,
    coins: Icons.coins,
    robot: Icons.robot,
    user: Icons.user,
  };

  const iconSource = iconMap[name];
  
  if (!iconSource) {
    return null;
  }

  return (
    <Image
      source={iconSource}
      style={{width: size, height: size, tintColor: color}}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
})