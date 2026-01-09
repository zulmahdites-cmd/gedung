
export interface Venue {
  id: string;
  name: string;
  description: string;
  capacity: number;
  priceInternal: number; // Harga untuk civitas UIN
  priceExternal: number; // Harga untuk umum
  imageUrl: string;
  mapUrl: string; // Embed URL for iframe
  googleMapsLink: string; // Direct link
}

export interface Booking {
  id: string;
  venueId: string;
  tenantName: string;
  phoneNumber: string;
  bookingType: 'internal' | 'external';
  totalPrice: number;
  date: string; // YYYY-MM-DD
  rehearsalDate: string; // YYYY-MM-DD for Gladi
  rehearsalTime: string; // HH:mm for Gladi
  status: 'confirmed' | 'pending';
}

export interface EventAgenda {
  id: string;
  venueId: string;
  title: string;
  organizer: string;
  date: string;
  startTime: string;
  endTime: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type PaymentMethodType = 'bank_aceh' | 'bsi' | 'ovo' | 'dana' | 'gopay' | 'qris' | 'cod';

export interface Transaction {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethodType;
  customerName: string;
  shippingAddress?: string; // For COD
  contactNumber?: string; // For COD
  status: 'success';
}
