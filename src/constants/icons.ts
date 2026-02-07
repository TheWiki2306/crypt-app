import {ImageSourcePropType} from 'react-native';

const icons = {
  notification: require('../../assets/icons/notif.png'),
  settings: require('../../assets/icons/settings.png'),
  user: require('../../assets/icons/profile.png'),
  home: require('../../assets/icons/home.png'),
  back: require('../../assets/icons/back.png'),
  coins: require('../../assets/icons/coins.png'),
  robot: require('../../assets/icons/AI bot.png'),
  send: require('../../assets/icons/send.png'),
  receive: require('../../assets/icons/receive.png'),
  swap: require('../../assets/icons/swap.png'),
  buy: require('../../assets/icons/wallet.png'),
} as const;

export type IconsType = keyof typeof icons;

export const Icons: Record<IconsType, ImageSourcePropType> = icons;

export default Icons;
