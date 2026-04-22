export interface Restaurant {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  address: string;
  phone: string;
  imageUrl: string;
  rating: number;
  menu: string[];
  hours: string;
  parking: boolean;
  room: boolean;
  description: string;
}

export interface Reservation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  date: string;
  time: string;
  partySize: number;
  name: string;
  phone: string;
  status: 'pending' | 'approved' | 'auto-approved';
}

export interface Category {
  id: string;
  name: string;
  subCategories: string[];
}

export const categories: Category[] = [
  {
    id: 'korean',
    name: '한식',
    subCategories: ['찌개/전골', '삼겹살', '치킨', '해장', '한정식', '냉면', '비빔밥', '갈비', '삼겹살'],
  },
  {
    id: 'chinese',
    name: '중식',
    subCategories: ['짜장면', '마라', '양꼬치', '딤섬', '훠궈', '짬뽕', '탕수육', '팔보채'],
  },
  {
    id: 'western',
    name: '양식',
    subCategories: ['스테이크', '파스타', '피자', '브런치', '버거', '샐러드'],
  },
];