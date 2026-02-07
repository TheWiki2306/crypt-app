import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image, ImageSourcePropType} from 'react-native';
import {colors} from '../../../constants/colors';
import Icons from '@/constants/icons';

type QuickActionType = 'send' | 'receive' | 'swap' | 'buy';

interface QuickAction {
  id: QuickActionType;
  label: string;
  icon: ImageSourcePropType;
  onPress: () => void;
}

interface QuickActionsProps {
  onSend?: () => void;
  onReceive?: () => void;
  onSwap?: () => void;
  onBuy?: () => void;
}

export function QuickActions({
  onSend,
  onReceive,
  onSwap,
  onBuy,
}: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      id: 'send',
      label: 'Send',
      icon: Icons.send,
      onPress: () => {
        console.log('Navigate to Send screen');
        onSend?.();
      },
    },
    {
      id: 'receive',
      label: 'Receive',
      icon: Icons.receive,
      onPress: () => {
        console.log('Navigate to Receive screen');
        onReceive?.();
      },
    },
    {
      id: 'swap',
      label: 'Swap',
      icon: Icons.swap,
      onPress: () => {
        console.log('Navigate to Swap screen');
        onSwap?.();
      },
    },
    {
      id: 'buy',
      label: 'Buy',
      icon: Icons.buy,
      onPress: () => {
        console.log('Navigate to Buy screen');
        onBuy?.();
      },
    },
  ];

  return (
    <View style={styles.container}>
      {actions.map(action => (
        <TouchableOpacity
          key={action.id}
          style={styles.button}
          onPress={action.onPress}
          activeOpacity={0.7}>
          <Image source={action.icon} style={styles.icon} />
          <Text style={styles.label}>{action.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 30,
    paddingHorizontal: 16,
  },
  button: {
    flex: 1,
    width: 72,
    height: 72,
    backgroundColor: colors.background,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  icon: {
    height: 24,
    width: 24,
    tintColor: colors.secondary
  },
  label: {
    fontSize: 10,
    color: colors.white,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 6
  },
});
