import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {useNavigation} from '@react-navigation/native'
import {Icons} from '../constants/icons'
import { colors } from '../constants/colors'
import {RootStackParamList} from './types'
import {useNotificationStore} from '../features/notifications/store/useNotificationStore'
import {NotificationBadge} from '../features/notifications/components/NotificationBadge'

type NavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
  goBack: () => void;
}

export function TopTabNavigator() {
  const navigation = useNavigation<NavigationProp>();
  const unreadCount = useNotificationStore(state => state.getUnreadCount());

  const handleNotificationPress = () => {
    navigation.navigate('Notifications');
  };

  const handleSettingsPress = () => {
    console.log('Navigate to Settings');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
            <View style={styles.avatar}>
            <Text style={styles.avatarText}>D</Text>
            </View>
        </TouchableOpacity>
        <Text style={styles.greeting}> <Text style={styles.greetingText}>Hi,</Text> David</Text>
      </View>

    <View style={styles.iconContainer}>
        <TouchableOpacity onPress={handleNotificationPress} activeOpacity={0.7} style={styles.notificationButton}>
          <Image source={Icons.notification} style={styles.notificationIcon}/>
          <NotificationBadge count={unreadCount} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSettingsPress} activeOpacity={0.7}>
          <Image source={Icons.settings} style={styles.settingsIcon}/>
        </TouchableOpacity>
    </View>  
    </View> 
  )
}

export default TopTabNavigator

const styles = StyleSheet.create({
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.label,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
      },
      avatarText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: 'bold',
      },
    container: {
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,    
    paddingTop: 56,
  },
  
  greeting: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "600",
  },
  greetingText: {
    fontSize: 18,
    fontWeight: "400",
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
        alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationIcon: {
    width: 24,
    height: 24,
    tintColor: colors.gray,
  },
  settingsIcon: {
    width: 30,
    height: 30,
    tintColor: colors.gray,
  },
})