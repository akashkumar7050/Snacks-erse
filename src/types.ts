export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  role?: 'admin' | 'user';
}

export interface Snack {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Snack {
  quantity: number;
}

export interface Order {
  id?: string;
  userId: string;
  items: {
    snackId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  paymentMode: 'upi' | 'card' | 'bank' | 'paylater';
  status: 'pending' | 'confirmed' | 'delivered';
  createdAt: any;
}

export interface Review {
  id?: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: any;
}
