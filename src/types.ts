export interface Movie {
  id: number;
  title: string;
  poster: string;
  banner?: string;
  trailer: string;
  desc: string;
  price: number;
  category: string;
  rating: number;
  duration: string;
  director?: string;
  actors?: string[];
  releaseDate?: string;
  showtimes?: string[];
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  author: string;
  image: string;
  desc: string;
  content: string;
}

export interface PromotionItem {
  id: number;
  title: string;
  date: string;
  image: string;
  desc: string;
  content: string;
}

export type RoomType = 'standard' | 'gold';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  description: string;
  basePrice: number;
  features: string[];
}

export interface Booking {
  movieId: number;
  roomId: string;
  roomType: RoomType;
  seats: { index: number; type: string; price: number }[];
  combos?: { comboId: number; quantity: number }[];
  total: number;
  seatTotal: number;
  comboTotal: number;
  discount: number;
  finalTotal: number;
  promoCode?: string;
  timestamp: number;
}

export interface Combo {
  id: number;
  name: string;
  desc: string;
  price: number;
  image: string;
}
