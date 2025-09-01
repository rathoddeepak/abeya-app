import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Producer, Parcel } from '../types';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Main: undefined;
  ProducerProfile: { producerId: string };
  ParcelMapping: { producerId: string; parcelId?: string };
  AddProducer: undefined;
  Settings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Activities: undefined;
  Sync: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  Dashboard: undefined;
  ProducerProfile: { producerId: string };
  ParcelMapping: { producerId: string; parcelId?: string };
  AddProducer: undefined;
};

// Navigation props
export type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;
export type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;
export type DashboardScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'Dashboard'>;
export type ProducerProfileScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'ProducerProfile'>;
export type ParcelMappingScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'ParcelMapping'>;

// Route props
export type ProducerProfileRouteProp = RouteProp<HomeStackParamList, 'ProducerProfile'>;
export type ParcelMappingRouteProp = RouteProp<HomeStackParamList, 'ParcelMapping'>;