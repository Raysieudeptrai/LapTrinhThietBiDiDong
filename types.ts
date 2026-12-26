import type { NavigatorScreenParams } from '@react-navigation/native';

// Shared types used across the app
export interface Cafe {

  id: string;
  name: string;
  address: string;
  rating: number;
  price: string;
  tags: string[];
  lat: number;
  lng: number;
  desc: string;
  // How many 1-star ... 5-star ratings the cafe received
  ratingCounts: number[];
}
export interface Booking {
  id: string;
  cafe: Cafe;
  name: string;
  phone: string;
  guests: number;
  when: string;
  note: string;
  remind: boolean;
}
  export interface CafeWithDistance extends Cafe {
  km?: number | null;
}

// Screens inside the stack of the first tab
export type RootStackParamList = {
  Home: undefined;
  Detail: { cafe: Cafe };
  Booking: { cafe: Cafe };
};

// Bottom tabs; the Explore tab holds the stack above
export type TabParamList = {
  Explore: NavigatorScreenParams<RootStackParamList>;
  Map: undefined;
  Favorites: undefined;
  Profile: undefined;
};